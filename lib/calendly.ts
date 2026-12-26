// Server-only Calendly helpers. The token is read from process.env and never sent to the browser.
const BASE = process.env.CALENDLY_API_BASE || "https://api.calendly.com";

export class CalendlyError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

function token() {
  const t = process.env.CALENDLY_TOKEN;
  if (!t) throw new CalendlyError("Calendly is not configured (CALENDLY_TOKEN missing).", 503);
  return t;
}

async function cal(path: string, init?: RequestInit) {
  const res = await fetch(BASE + path, {
    ...init,
    cache: "no-store",
    headers: { Authorization: `Bearer ${token()}`, "Content-Type": "application/json", ...(init?.headers || {}) },
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = (body && (body.message || body.title)) || `Calendly error ${res.status}`;
    throw new CalendlyError(msg, res.status);
  }
  return body;
}

let cachedEventType: string | null = null;

/** CALENDLY_EVENT_TYPE_URI if set, otherwise the event type named CALENDLY_EVENT_NAME (default "30 Minute Meeting") of the token's owner. */
export async function eventTypeUri(): Promise<string> {
  if (process.env.CALENDLY_EVENT_TYPE_URI) return process.env.CALENDLY_EVENT_TYPE_URI;
  if (cachedEventType) return cachedEventType;
  // Prefer the user id inside the token itself, so the token doesn't need the "users:read" scope.
  let user = "";
  try {
    const payload = JSON.parse(Buffer.from(token().split(".")[1], "base64url").toString());
    if (payload.user_uuid) user = `https://api.calendly.com/users/${payload.user_uuid}`;
  } catch {}
  if (!user) user = (await cal("/users/me")).resource?.uri as string;
  const list = await cal(`/event_types?user=${encodeURIComponent(user)}&active=true`);
  const types = (list.collection || []) as { uri: string; duration: number; name: string }[];
  const want = (process.env.CALENDLY_EVENT_NAME || "30 Minute Meeting").toLowerCase();
  const pick = types.find((t) => t.name.toLowerCase() === want) || types.find((t) => t.duration === 30) || types[0];
  if (!pick) throw new CalendlyError("No active Calendly event type found.", 404);
  cachedEventType = pick.uri;
  return cachedEventType;
}

/** Available start times (ISO, UTC) between two instants. Calendly allows at most 31 days per call. */
export async function availableTimes(startISO: string, endISO: string): Promise<string[]> {
  const et = await eventTypeUri();
  const q = new URLSearchParams({ event_type: et, start_time: startISO, end_time: endISO });
  const data = await cal(`/event_type_available_times?${q}`);
  return ((data.collection || []) as { status: string; start_time: string }[])
    .filter((s) => s.status === "available")
    .map((s) => s.start_time);
}

export async function bookInvitee(p: {
  start: string; first: string; last: string; email: string; timezone: string; notes?: string;
}) {
  const et = await eventTypeUri();
  const body: Record<string, unknown> = {
    event_type: et,
    start_time: p.start,
    invitee: { first_name: p.first, last_name: p.last || undefined, email: p.email, timezone: p.timezone },
  };
  // The event type's meeting location (Google Meet for "30 Minute Meeting"); Calendly rejects bookings without it.
  const kind = process.env.CALENDLY_LOCATION_KIND || "google_conference";
  if (kind !== "none") body.location = { kind };
  // Optional: pass the "notes" text if the event type has a matching custom question.
  const noteQ = process.env.CALENDLY_NOTES_QUESTION;
  if (noteQ && p.notes) body.questions_and_answers = [{ question: noteQ, answer: p.notes, position: 0 }];
  const out = await cal("/invitees", { method: "POST", body: JSON.stringify(body) });
  return out.resource;
}

/** Earliest bookable instant: 00:00 US Eastern tomorrow (so nobody can book "today"). Change MIN_DAYS_AHEAD to adjust. */
const MIN_DAYS_AHEAD = Number(process.env.CALENDLY_MIN_DAYS_AHEAD ?? 1);
export function earliestBookable(now = new Date()): Date {
  const fmt = (d: Date) =>
    Object.fromEntries(
      new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", hourCycle: "h23" })
        .formatToParts(d).map((p) => [p.type, Number(p.value)])
    ) as Record<string, number>;
  const t = fmt(now);
  // midnight ET of the target day, found by trying the two possible UTC offsets (EST 5h / EDT 4h)
  for (const off of [5, 4]) {
    const g = new Date(Date.UTC(t.year, t.month - 1, t.day + MIN_DAYS_AHEAD, off, 0, 0));
    const f2 = fmt(g);
    if (f2.hour === 0) return g;
  }
  return new Date(Date.UTC(t.year, t.month - 1, t.day + MIN_DAYS_AHEAD, 5, 0, 0));
}
