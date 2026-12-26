"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import MobileNav from "@/components/mobile/MobileNav";
import ConfirmSheet from "@/components/mobile/ConfirmSheet";
import { HEAD, MPage } from "@/components/mobile/ui";

const WD = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WD_FULL = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const TZ = "America/New_York"; // all times are shown in US Eastern time
const fmtTime = (d: Date) => d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: TZ });
const tzShort = (d: Date) => new Intl.DateTimeFormat("en-US", { timeZoneName: "short", timeZone: TZ }).formatToParts(d).find((p) => p.type === "timeZoneName")?.value ?? "ET";
const etParts = (d: Date) => {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: TZ, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(d).map((x) => [x.type, x.value]));
  return { y: Number(p.year), m: Number(p.month) - 1, d: Number(p.day) };
};
const rangeOf = (d: Date) => `${fmtTime(d)}–${fmtTime(new Date(d.getTime() + 30 * 60000))} ${tzShort(d)}`;
const eyebrow = "text-[12px] font-bold tracking-[.14em] text-[#2f7a5c]";
const inp = "mt-2 min-h-[52px] w-full rounded-[14px] border border-[#bad2c3] bg-white px-4 text-[16px] text-[#0f1a16] outline-none placeholder:text-[#6a7f74] focus:border-[#5eaf8e]";

export default function BookMobile() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [now, setNow] = useState<Date | null>(null);
  const [ym, setYm] = useState({ y: 0, m: 0 });
  const [slotsIso, setSlotsIso] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadErr, setLoadErr] = useState("");
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [bookErr, setBookErr] = useState("");
  const [tzLabel, setTzLabel] = useState("");
  const [f, setF] = useState({ first: "", last: "", email: "", phone: "", notes: "" });

  useEffect(() => {
    const n = new Date();
    setNow(n);
    const e = etParts(n);
    setYm({ y: e.y, m: e.m });
    setTzLabel(`Eastern Time - US & Canada (${tzShort(n)})`);
  }, []);
  useEffect(() => {
    if (!ym.y) return;
    let live = true;
    setLoading(true); setLoadErr(""); setSlotsIso([]); setSlot(null); setDay(0);
    fetch(`/api/calendly/availability?month=${ym.y}-${String(ym.m + 1).padStart(2, "0")}`)
      .then(async (r) => { const j = await r.json(); if (!r.ok) throw new Error(j.error || "failed"); return j.slots as string[]; })
      .then((sl) => { if (live) setSlotsIso(sl); })
      .catch(() => { if (live) setLoadErr("Booking times couldn't be loaded right now. Please try again, or email amy@hygaar.com."); })
      .finally(() => { if (live) setLoading(false); });
    return () => { live = false; };
  }, [ym]);

  const byDay = useMemo(() => {
    const m: Record<number, string[]> = {};
    for (const iso of slotsIso) {
      const e = etParts(new Date(iso));
      if (e.y !== ym.y || e.m !== ym.m) continue;
      (m[e.d] ||= []).push(iso);
    }
    return m;
  }, [slotsIso, ym]);
  const avail = useMemo(() => new Set(Object.keys(byDay).map(Number)), [byDay]);
  useEffect(() => { if (!day && avail.size) setDay(Math.min(...avail)); }, [avail, day]);

  const dayIsos = byDay[day] || [];
  const startIso = dayIsos[slot ?? 0];
  const startD = startIso ? new Date(startIso) : null;
  const fullDate = startD ? startD.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: TZ }) : "";
  const range = startD ? rangeOf(startD) : "";
  const monthLabel = ym.y ? `${MONTHS[ym.m]} ${ym.y}` : "";
  const dateLabel = day ? `${WD_FULL[new Date(ym.y, ym.m, day).getDay()].slice(0, 3)}, ${MONTHS[ym.m]} ${day}` : "Select a date";
  const nowEt = now ? etParts(now) : null;
  const isCurrent = !nowEt || (ym.y === nowEt.y && ym.m === nowEt.m);
  const canNext = !!nowEt && new Date(ym.y, ym.m + 1, 1) < new Date(nowEt.y, nowEt.m + 3, 1);
  const go = (delta: number) => { const d = new Date(ym.y, ym.m + delta, 1); setYm({ y: d.getFullYear(), m: d.getMonth() }); setStep(1); };
  const offset = ym.y ? (new Date(ym.y, ym.m, 1).getDay() + 6) % 7 : 0;
  const count = ym.y ? new Date(ym.y, ym.m + 1, 0).getDate() : 0;
  const cells: (number | null)[] = [...Array(offset).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)];

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!startIso || busy) return;
    setBusy(true); setBookErr("");
    try {
      const r = await fetch("/api/calendly/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ start: startIso, first: f.first, last: f.last, email: f.email, notes: f.notes, timezone: TZ }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { setBookErr((j.error || "We couldn't book that time. Please try again.") + (j.detail ? ` (${j.detail})` : "")); if (r.status === 409) setStep(1); return; }
      window.scrollTo(0, 0);
      setDone(true);
    } catch {
      setBookErr("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <MPage>
      <div className="relative h-[150px] bg-[linear-gradient(180deg,#c6dcd1,#4f9a7b)]">
        <MobileNav />
        <Link href="/contact" className="absolute bottom-[18px] left-5 text-[14px] font-semibold text-white">← Get in touch</Link>
      </div>
      <section className="px-5 pb-10 pt-6">
        <div className="flex items-center gap-[14px] rounded-[20px] bg-[#f3f8f5] p-4">
          <div className="flex h-14 w-14 flex-none items-center justify-center rounded-[14px] bg-[linear-gradient(135deg,#5eaf8e,#255948)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/54a05553b49a26cd.svg" alt="HyClinics" className="w-10" />
          </div>
          <div>
            <div className="font-manrope text-[20px] font-bold tracking-[-0.02em]">Discovery call</div>
            <div className="text-[14px] text-[#4a6358]">30 minutes · Video call</div>
          </div>
        </div>
        <p className="m-0 mt-[14px] text-[14px] leading-[1.5] text-[#4a6358]">Tell us about your dental practice, your goals, and where you’d like support.</p>

        {step === 1 && (
          <div className="mt-[26px]">
            <div className={eyebrow}>01 / 03</div>
            <h1 className={`m-0 mt-2 ${HEAD} text-[30px] leading-[1.1]`}>Select a date and time</h1>
            <p className="m-0 mt-2 text-[15px] text-[#4a6358]">{loadErr || "Pick a day and time that works for you."}</p>
            <div className="mt-[22px] flex items-center justify-between">
              <button type="button" aria-label="Previous month" disabled={isCurrent} onClick={() => go(-1)} className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eaf3ec] text-[#255948] disabled:opacity-45">‹</button>
              <div className="text-[16px] font-bold">{monthLabel}</div>
              <button type="button" aria-label="Next month" disabled={!canNext} onClick={() => go(1)} className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eaf3ec] text-[#255948] disabled:opacity-45">›</button>
            </div>
            <div className="mt-[14px] grid grid-cols-7 gap-[6px]">
              {WD.map((w) => <div key={w} className="pb-[6px] text-center text-[12px] font-bold text-[#4a6358]">{w}</div>)}
              {cells.map((d, i) => {
                if (d === null) return <div key={`e${i}`} />;
                const a = avail.has(d);
                const sel = d === day;
                return (
                  <button key={d} type="button" disabled={!a} onClick={() => { setDay(d); setSlot(null); }} className={`flex h-11 items-center justify-center rounded-xl text-[15px] ${sel ? "bg-[#5eaf8e] font-bold text-white" : a ? "bg-[#eaf3ec] font-bold text-[#255948]" : "text-[#8aa095]"}`}>{d}</button>
                );
              })}
            </div>
            <div className="mt-[14px] text-[13px] text-[#4a6358]">Time zone: {tzLabel}</div>
            <div className="mt-[26px] font-manrope text-[20px] font-bold">{dateLabel}</div>
            {loading && <p className="m-0 mt-3 text-[14px] text-[#4a6358]">Loading times…</p>}
            {!loading && day > 0 && dayIsos.length === 0 && <p className="m-0 mt-3 text-[14px] text-[#4a6358]">No times available.</p>}
            <div className="mt-3 grid grid-cols-3 gap-[10px]">
              {dayIsos.map((iso, i) => (
                <button key={iso} type="button" onClick={() => setSlot(i)} className={`flex min-h-[48px] items-center justify-center rounded-[14px] border text-[15px] font-bold ${slot === i ? "border-[#5eaf8e] bg-[#5eaf8e] text-white" : "border-[#bad2c3] bg-white text-[#255948]"}`}>{fmtTime(new Date(iso))}</button>
              ))}
            </div>
            <button type="button" disabled={slot === null} onClick={() => setStep(2)} className="mt-5 flex min-h-[52px] w-full items-center justify-center rounded-[26px] bg-[#0f1a16] text-[16px] font-semibold text-white disabled:opacity-40">Continue →</button>
          </div>
        )}

        {step === 2 && (
          <form onSubmit={submit} className="mt-[26px]">
            <div className={eyebrow}>03 / 03</div>
            <h1 className={`m-0 mt-2 ${HEAD} text-[30px] leading-[1.1]`}>Enter your details</h1>
            <p className="m-0 mt-2 text-[15px] text-[#4a6358]">We’ll email the meeting link to you.</p>
            <div className="mt-[18px] flex items-center gap-3 rounded-[18px] bg-[#eaf3ec] p-4">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#255948" strokeWidth="2" strokeLinecap="round" className="flex-none"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
              <div><div className="text-[16px] font-bold">{fullDate}</div><div className="text-[14px] text-[#4a6358]">{range} · Video call</div></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className="mt-4 block"><span className="text-[14px] font-semibold">First name *</span><input className={inp} name="first" required value={f.first} onChange={(e) => setF({ ...f, first: e.target.value })} /></label>
              <label className="mt-4 block"><span className="text-[14px] font-semibold">Last name *</span><input className={inp} name="last" required value={f.last} onChange={(e) => setF({ ...f, last: e.target.value })} /></label>
            </div>
            <label className="mt-4 block"><span className="text-[14px] font-semibold">Email *</span><input className={inp} name="email" type="email" required placeholder="you@yourpractice.co.us" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></label>
            <label className="mt-4 block"><span className="text-[14px] font-semibold">Phone number</span><input className={inp} name="phone" type="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} /></label>
            <label className="mt-4 block"><span className="text-[14px] font-semibold">Anything you’d like us to know before the call?</span><textarea className={`${inp} min-h-[100px] py-3`} name="notes" value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} /></label>
            {bookErr && <p role="alert" className="m-0 mt-4 text-[14px] leading-[1.45] text-[#a23b2a]">{bookErr}</p>}
            <div className="mt-6 flex flex-col gap-[10px]">
              <button type="submit" disabled={busy} className="flex min-h-[52px] w-full items-center justify-center rounded-[26px] bg-[#0f1a16] text-[16px] font-semibold text-white disabled:opacity-60">{busy ? "Scheduling…" : "Schedule meeting"}</button>
              <button type="button" onClick={() => setStep(1)} className="flex min-h-[52px] w-full items-center justify-center rounded-[26px] border border-[#bad2c3] bg-white text-[16px] font-semibold text-[#0f1a16]">← Change time</button>
            </div>
          </form>
        )}
      </section>
      {done && (
        <ConfirmSheet
          title="Congratulations!"
          subtitle="Your meeting is scheduled."
          detailTitle={`Discovery call · ${fullDate}`}
          detailSub={`${range} · Video call`}
          note="Check your email for the meeting link and any updates before your call."
          onClose={() => { setDone(false); router.push("/"); }}
        />
      )}
    </MPage>
  );
}
