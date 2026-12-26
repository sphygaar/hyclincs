import { NextResponse } from "next/server";
import { availableTimes, earliestBookable, CalendlyError } from "@/lib/calendly";


// GET /api/calendly/availability?month=YYYY-MM  ->  { slots: ["2026-12-28T14:00:00Z", ...] }
export async function GET(req: Request) {
  const month = new URL(req.url).searchParams.get("month") || "";
  const m = /^(\d{4})-(\d{2})$/.exec(month);
  if (!m) return NextResponse.json({ error: "month=YYYY-MM required" }, { status: 400 });
  const y = Number(m[1]);
  const mo = Number(m[2]) - 1;
  // Pad a day each side so every local calendar day is covered whatever the visitor's timezone.
  const from = new Date(Date.UTC(y, mo, 1) - 86400000);
  const to = new Date(Date.UTC(y, mo + 1, 1) + 86400000);
  const earliest = earliestBookable();
  const start = from > earliest ? from : earliest;
  if (to <= start) return NextResponse.json({ slots: [] });
  try {
    const slots = await availableTimes(start.toISOString(), to.toISOString());
    return NextResponse.json({ slots });
  } catch (e) {
    const err = e as CalendlyError;
    return NextResponse.json({ error: err.message }, { status: err.status || 500 });
  }
}
