import { NextResponse } from "next/server";
import { bookInvitee, earliestBookable, CalendlyError } from "@/lib/calendly";


// POST /api/calendly/book  { start, first, last, email, timezone, notes }
export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  const ok = (s: unknown, max = 200) => typeof s === "string" && s.length > 0 && s.length <= max;
  if (!b || !ok(b.start, 40) || !ok(b.first, 100) || !ok(b.email, 200) || !/^\S+@\S+\.\S+$/.test(b.email) || !ok(b.timezone, 64) || Number.isNaN(Date.parse(b.start))) {
    return NextResponse.json({ error: "Please check your details and try again." }, { status: 400 });
  }
  if (new Date(b.start) < earliestBookable()) {
    return NextResponse.json({ error: "That time is no longer available. Please pick another slot." }, { status: 409 });
  }
  try {
    const inv = await bookInvitee({
      start: new Date(b.start).toISOString(),
      first: b.first.trim(),
      last: typeof b.last === "string" ? b.last.trim().slice(0, 100) : "",
      email: b.email.trim(),
      timezone: b.timezone,
      notes: typeof b.notes === "string" ? b.notes.slice(0, 1000) : "",
    });
    return NextResponse.json({ ok: true, rescheduleUrl: inv?.reschedule_url, cancelUrl: inv?.cancel_url });
  } catch (e) {
    const err = e as CalendlyError;
    const status = err.status || 500;
    const msg = status === 503 ? "Booking is temporarily unavailable. Please email amy@hygaar.com." : status === 409 ? "That time is no longer available. Please pick another slot." : "We couldn't book that time. Please try again or email amy@hygaar.com.";
    console.error("calendly book failed", status, err.message);
    return NextResponse.json({ error: msg, ...(process.env.NODE_ENV !== "production" ? { detail: `${status}: ${err.message}` } : {}) }, { status: status >= 500 ? 502 : status });
  }
}
