"use client";
import BookMobile from "@/components/mobile/pages/BookMobile";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { NavPill } from "@/components/SiteNav";
import Modal from "@/components/Modal";
import HyClinicsButton from "@/components/hyclinics-button/HyClinicsButton";

const imgHyClinicsHome = "/assets/54a05553b49a26cd.svg";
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

function Grid({ year, month, day, setDay, avail }: { year: number; month: number; day: number; setDay: (d: number) => void; avail: Set<number> }) {
  const offset = (new Date(year, month, 1).getDay() + 6) % 7; // Monday-first
  const count = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [...Array(offset).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)];
  return (
    <div className="grid w-full grid-cols-7 gap-x-[6px] gap-y-[6px]">
      {WD.map((w) => (
        <div key={w} className="flex flex-col items-center pb-[4px]">
          <p className="font-inter text-[13px] font-bold leading-[19.5px] text-[#4a6358]">{w}</p>
        </div>
      ))}
      {cells.map((d, i) => {
        if (d === null) return <div key={`e${i}`} />;
        const a = avail.has(d);
        const sel = d === day;
        return (
          <button
            key={d}
            type="button"
            disabled={!a}
            onClick={() => setDay(d)}
            className={`grid h-[41px] place-items-center rounded-[8px] font-inter text-[15px] leading-[22.5px] ${sel ? "bg-[#5eaf8e] font-bold text-white" : a ? "cursor-pointer bg-[#e5f0e8] font-bold text-[#5eaf8e]" : "cursor-default font-normal text-[#82958a]"}`}
          >
            {d}
          </button>
        );
      })}
    </div>
  );
}

function Slots({ label, times, loading, slot, onPick, onContinue }: { label: string; times: string[]; loading: boolean; slot: number | null; onPick: (i: number) => void; onContinue?: () => void }) {
  return (
    <div className="relative flex h-full w-[240px] shrink-0 flex-col items-start gap-[8px] border-l border-solid border-[#e4ede6] pl-[16px]">
      <div className="flex h-[35px] w-[223px] flex-col items-start pb-[5px] pt-[9px]">
        <p className="whitespace-nowrap font-manrope text-[18px] font-bold leading-[20.7px] tracking-[-0.72px] text-[#142b22]">{label}</p>
      </div>
      {loading && <p className="font-inter text-[14px] text-[#4a6358]">Loading times…</p>}
      {!loading && times.length === 0 && <p className="font-inter text-[14px] text-[#4a6358]">No times available.</p>}
      {times.map((t, i) => (
        <button
          key={t}
          type="button"
          onClick={() => onPick(i)}
          className={`flex min-h-[42px] w-[223px] cursor-pointer items-center justify-center rounded-[9px] border border-solid px-[16px] py-[9px] ${slot === i ? "border-transparent bg-[#5eaf8e]" : "border-[#bcd4c7] bg-white"}`}
        >
          <span className={`whitespace-nowrap font-inter text-[14px] font-bold leading-[16.8px] ${slot === i ? "text-white" : "text-[#5eaf8e]"}`}>{t}</span>
        </button>
      ))}
      {onContinue && slot !== null && (
        <button type="button" onClick={onContinue} className="flex min-h-[42px] w-[223px] cursor-pointer items-center justify-center rounded-[9px] border border-solid border-[#23342c] bg-[#0f1a16] px-[16px] py-[9px]">
          <span className="whitespace-nowrap font-inter text-[14px] font-medium leading-[16.8px] text-white">Continue<svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="ml-[6px] inline-block align-[-2px]"><path d="M2 6.5h9M7 2.5l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
        </button>
      )}
    </div>
  );
}

function BookACallDesktop() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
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
  const times = dayIsos.map((iso) => fmtTime(new Date(iso)));
  const startIso = dayIsos[slot ?? 0];
  const startD = startIso ? new Date(startIso) : new Date(ym.y || 2000, ym.m, day || 1);
  const monthLabel = ym.y ? `${MONTHS[ym.m]} ${ym.y}` : "";
  const dateLabel = day ? `${WD_FULL[new Date(ym.y, ym.m, day).getDay()].slice(0, 3)}, ${MONTHS[ym.m]} ${day}` : "Select a date";
  const fullDate = startIso ? startD.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: TZ }) : "";
  const range = startIso ? rangeOf(startD) : "";
  const nowEt = now ? etParts(now) : null;
  const isCurrent = !nowEt || (ym.y === nowEt.y && ym.m === nowEt.m);
  const canNext = !!nowEt && new Date(ym.y, ym.m + 1, 1) < new Date(nowEt.y, nowEt.m + 3, 1);
  const go = (delta: number) => { const d = new Date(ym.y, ym.m + delta, 1); setYm({ y: d.getFullYear(), m: d.getMonth() }); setStep(1); };
  const submit = async () => {
    const names = ["first", "last", "email"];
    for (const n of names) {
      const el = document.querySelector<HTMLInputElement>(`input[name="${n}"]`);
      if (el && !el.checkValidity()) { el.reportValidity(); return; }
    }
    if (!startIso || busy) return;
    setBusy(true); setBookErr("");
    try {
      const r = await fetch("/api/calendly/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ start: startIso, first: f.first, last: f.last, email: f.email, notes: f.notes, timezone: TZ }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { setBookErr((j.error || "We couldn't book that time. Please try again.") + (j.detail ? ` (${j.detail})` : "")); if (r.status === 409) setStep(2); return; }
      window.scrollTo(0, 0);
      setDone(true);
    } catch {
      setBookErr("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  };
  return (
    <>
      {step === 1 && (
<div className="bg-white content-stretch flex flex-col items-start relative min-h-[902px] w-full">
      <div className="content-stretch flex flex-col items-start pt-[21px] px-[96px] relative shrink-0 w-full" style={{
    backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1441 140' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(6.5 -10.131 -104.27 -3.6792 656 101.31)'><stop stop-color='rgba(51,120,92,1)' offset='0.02'/><stop stop-color='rgba(87,147,111,1)' offset='0.43'/><stop stop-color='rgba(119,180,164,1)' offset='0.77'/><stop stop-color='rgba(158,199,188,1)' offset='0.88002'/><stop stop-color='rgba(196,217,212,1)' offset='0.99003'/></radialGradient></defs></svg>\")"
  }}>
        <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
          <NavPill />
        </div>
        <div className="content-stretch flex flex-col h-[57px] items-start pb-[19px] pt-[18px] relative shrink-0 w-[1249px] self-center">
          <Link href="/contact" className="[word-break:break-word] block cursor-pointer font-inter font-bold leading-[0] not-italic relative shrink-0 text-[13px] text-white whitespace-nowrap"><p className="leading-[20px]"><svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="mr-[6px] inline-block align-[-2px]"><path d="M11 6.5H2M6 2.5l-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>Get in touch</p></Link>
        </div>
      </div>
      <div className="bg-white content-stretch flex flex-col items-center pb-[55px] pt-[23px] relative shrink-0 w-full">
        <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#d8e7db] border-solid content-stretch flex h-[673px] items-start min-h-[673px] overflow-clip relative rounded-[var(--radius-card,20px)] shadow-[0px_13px_34px_0px_#18402e12] shrink-0 w-[1249px]">
          <div className="border-[#dce8df] border-r border-solid content-stretch flex flex-col h-full items-start p-[26px] relative shrink-0 w-[310px]" style={{
        backgroundImage: "linear-gradient(159.11001455668213deg, rgb(248, 251, 248) 6.1733%, rgb(225, 238, 229) 93.827%)"
      }}>
            <div className="content-stretch flex h-[94px] items-center px-[20px] py-[15px] relative rounded-[12px] shrink-0 w-full" style={{
          backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 257 94' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(19.046 6.0855 -19.251 11.265 66.544 33.145)'><stop stop-color='rgba(51,120,92,1)' offset='0'/><stop stop-color='rgba(77,138,112,1)' offset='0.18468'/><stop stop-color='rgba(103,155,133,1)' offset='0.36936'/><stop stop-color='rgba(154,190,173,1)' offset='0.73872'/><stop stop-color='rgba(114,164,136,1)' offset='1'/></radialGradient></defs></svg>\")"
        }}>
              <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-[160px]">
                <div className="h-[28.24px] mr-[-75px] relative shrink-0 w-[124px]">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHyClinicsHome} />
                </div>
                <p className="[word-break:break-word] font-manrope font-bold leading-[normal] relative shrink-0 text-[20px] text-[color:var(--hyclinics-white,white)] whitespace-nowrap">
                  HyClinics
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col h-[58px] items-start pt-[23px] relative shrink-0 w-[257px]">
              <p className="[word-break:break-word] font-manrope font-bold leading-[34.5px] relative shrink-0 text-[#142b22] text-[30px] tracking-[-1.2px] whitespace-nowrap">
                Discovery call
              </p>
            </div>
            <div className="content-stretch flex flex-col h-[31px] items-start pt-[var(--spacing-2,8px)] relative shrink-0 w-[257px]">
              <p className="[word-break:break-word] font-inter font-normal leading-[22.5px] not-italic relative shrink-0 text-[#4a6358] text-[15px] whitespace-nowrap">
                30 minutes · Video call
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[13px] relative shrink-0 w-full">
              <p className="[word-break:break-word] font-inter font-normal leading-[22.5px] not-italic relative shrink-0 text-[#4a6358] text-[15px] w-[257px]">
                Tell us about your dental practice, your goals, and where you’d like support.
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-[871_0_0] flex-col h-full items-start min-w-px px-[33px] py-[26px] relative">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
              <p className="[word-break:break-word] font-inter font-bold leading-[18px] not-italic relative shrink-0 text-[#22503e] text-[12px] tracking-[1.5px] uppercase whitespace-nowrap">
                01 / 03
              </p>
            </div>
            <div className="content-stretch flex flex-col h-[47px] items-start pt-[7px] relative shrink-0 w-[871px]">
              <p className="[word-break:break-word] font-manrope font-bold leading-[39.1px] relative shrink-0 text-[#142b22] text-[34px] tracking-[-1.36px] whitespace-nowrap">
                Select a date and time
              </p>
            </div>
            <div className="content-stretch flex flex-col h-[30px] items-start pt-[7px] relative shrink-0 w-[871px]">
              <p className="[word-break:break-word] font-inter font-normal leading-[22.5px] not-italic relative shrink-0 text-[#4a6358] text-[15px] whitespace-nowrap">
                {loadErr || "Pick a day and time that works for you."}
              </p>
            </div>
            <div className="content-stretch flex gap-[30px] h-[388.5px] items-start pt-[18px] relative shrink-0 w-full">
              <div className="content-stretch flex flex-[601_0_0] flex-col h-full items-start min-w-px relative">
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
                  <div onClick={() => !isCurrent && go(-1)} className={`bg-[#eaf3ec] grid grid-cols-[_37px] grid-rows-[_37px] relative rounded-[18.5px] shrink-0 size-[37px] ${isCurrent ? "opacity-40" : "cursor-pointer"}`}>
                    <p className="[word-break:break-word] col-1 font-inter font-normal justify-self-center leading-[33px] not-italic relative row-1 self-stretch shrink-0 text-[#255948] text-[22px] w-[8px]">
                      ‹
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0">
                    <p className="[word-break:break-word] font-inter font-bold leading-[24px] not-italic relative shrink-0 text-[#142b22] text-[16px] whitespace-nowrap">
                      {monthLabel}
                    </p>
                  </div>
                  <div onClick={() => !!canNext && go(1)} className={`bg-[#eaf3ec] grid grid-cols-[_37px] grid-rows-[_37px] relative rounded-[18.5px] shrink-0 size-[37px] ${!canNext ? "opacity-40" : "cursor-pointer"}`}>
                    <p className="[word-break:break-word] col-1 font-inter font-normal justify-self-center leading-[33px] not-italic relative row-1 self-stretch shrink-0 text-[22px] text-[color:var(--seafoam,#5eaf8e)] w-[8px]">
                      ›
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[13px] relative shrink-0 w-full">
                  <Grid year={ym.y} month={ym.m} day={day} setDay={setDay} avail={avail} />
                </div>
                <div className="content-stretch flex flex-col h-[62px] items-start pt-[20px] relative shrink-0 w-[601px]">
                  <div className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#4a6358] text-[0px] whitespace-nowrap">
                    <p className="leading-[21px] mb-0 text-[14px]">Time zone</p>
                    <p className="font-inter font-normal leading-[21px] text-[14px]">{tzLabel}</p>
                  </div>
                </div>
              </div>
              <Slots label={dateLabel} times={times} loading={loading} slot={null} onPick={(i) => { setSlot(i); setStep(2); }} />
            </div>
          </div>
        </div>
      </div>
    </div>
      )}
      {step === 2 && (
<div className="bg-white content-stretch flex flex-col items-start relative min-h-[902px] w-full">
      <div className="content-stretch flex flex-col items-start pt-[21px] px-[96px] relative shrink-0 w-full" style={{
    backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1441 140' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(6.5 -10.131 -104.27 -3.6792 656 101.31)'><stop stop-color='rgba(51,120,92,1)' offset='0.02'/><stop stop-color='rgba(87,147,111,1)' offset='0.43'/><stop stop-color='rgba(119,180,164,1)' offset='0.77'/><stop stop-color='rgba(158,199,188,1)' offset='0.88002'/><stop stop-color='rgba(196,217,212,1)' offset='0.99003'/></radialGradient></defs></svg>\")"
  }}>
        <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
          <NavPill />
        </div>
        <div className="content-stretch flex flex-col h-[57px] items-start pb-[19px] pt-[18px] relative shrink-0 w-[1249px] self-center">
          <Link href="/contact" className="[word-break:break-word] block cursor-pointer font-inter font-bold leading-[0] not-italic relative shrink-0 text-[13px] text-white whitespace-nowrap"><p className="leading-[20px]"><svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="mr-[6px] inline-block align-[-2px]"><path d="M11 6.5H2M6 2.5l-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>Get in touch</p></Link>
        </div>
      </div>
      <div className="bg-white content-stretch flex flex-col items-center pb-[55px] pt-[23px] relative shrink-0 w-full">
        <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#d8e7db] border-solid content-stretch flex h-[673px] items-start min-h-[673px] overflow-clip relative rounded-[var(--radius-card,20px)] shadow-[0px_13px_34px_0px_#18402e12] shrink-0 w-[1249px]">
          <div className="border-[#dce8df] border-r border-solid content-stretch flex flex-col h-full items-start p-[26px] relative shrink-0 w-[310px]" style={{
        backgroundImage: "linear-gradient(159.11001455668213deg, rgb(248, 251, 248) 6.1733%, rgb(225, 238, 229) 93.827%)"
      }}>
            <div className="content-stretch flex h-[94px] items-center px-[20px] py-[15px] relative rounded-[12px] shrink-0 w-full" style={{
          backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 257 94' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(19.046 6.0855 -19.251 11.265 66.544 33.145)'><stop stop-color='rgba(51,120,92,1)' offset='0'/><stop stop-color='rgba(77,138,112,1)' offset='0.18468'/><stop stop-color='rgba(103,155,133,1)' offset='0.36936'/><stop stop-color='rgba(154,190,173,1)' offset='0.73872'/><stop stop-color='rgba(114,164,136,1)' offset='1'/></radialGradient></defs></svg>\")"
        }}>
              <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-[160px]">
                <div className="h-[28.24px] mr-[-75px] relative shrink-0 w-[124px]">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHyClinicsHome} />
                </div>
                <p className="[word-break:break-word] font-manrope font-bold leading-[normal] relative shrink-0 text-[20px] text-[color:var(--hyclinics-white,white)] whitespace-nowrap">
                  HyClinics
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col h-[58px] items-start pt-[23px] relative shrink-0 w-[257px]">
              <p className="[word-break:break-word] font-manrope font-bold leading-[34.5px] relative shrink-0 text-[#142b22] text-[30px] tracking-[-1.2px] whitespace-nowrap">
                Discovery call
              </p>
            </div>
            <div className="content-stretch flex flex-col h-[31px] items-start pt-[var(--spacing-2,8px)] relative shrink-0 w-[257px]">
              <p className="[word-break:break-word] font-inter font-normal leading-[22.5px] not-italic relative shrink-0 text-[#4a6358] text-[15px] whitespace-nowrap">
                30 minutes · Video call
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[13px] relative shrink-0 w-full">
              <p className="[word-break:break-word] font-inter font-normal leading-[22.5px] not-italic relative shrink-0 text-[#4a6358] text-[15px] w-[257px]">
                Tell us about your dental practice, your goals, and where you’d like support.
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[18px] relative shrink-0 w-full">
              <div className="border-[#cddfd4] border-solid border-t content-stretch flex flex-col items-start pt-[13px] relative shrink-0 w-full">
                <div className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#4a6358] text-[0px] whitespace-nowrap">
                  <p className="leading-[22.5px] mb-0 text-[15px]">{fullDate}</p>
                  <p className="font-inter font-normal leading-[22.5px] text-[15px]">{range}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-[871_0_0] flex-col h-full items-start min-w-px px-[33px] py-[26px] relative">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
              <p className="[word-break:break-word] font-inter font-bold leading-[18px] not-italic relative shrink-0 text-[#22503e] text-[12px] tracking-[1.5px] uppercase whitespace-nowrap">
                02 / 03
              </p>
            </div>
            <div className="content-stretch flex flex-col h-[47px] items-start pt-[7px] relative shrink-0 w-[871px]">
              <p className="[word-break:break-word] font-manrope font-bold leading-[39.1px] relative shrink-0 text-[#142b22] text-[34px] tracking-[-1.36px] whitespace-nowrap">
                Review your selected time
              </p>
            </div>
            <div className="content-stretch flex flex-col h-[30px] items-start pt-[7px] relative shrink-0 w-[871px]">
              <p className="[word-break:break-word] font-inter font-normal leading-[22.5px] not-italic relative shrink-0 text-[#4a6358] text-[15px] whitespace-nowrap">
                Continue with the selected 30-minute slot.
              </p>
            </div>
            <div className="content-stretch flex gap-[30px] h-[402.688px] items-start pt-[18px] relative shrink-0 w-full">
              <div className="content-stretch flex flex-[601_0_0] flex-col h-full items-start min-w-px relative">
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
                  <div onClick={() => !isCurrent && go(-1)} className={`bg-[#eaf3ec] grid grid-cols-[_37px] grid-rows-[_37px] relative rounded-[18.5px] shrink-0 size-[37px] ${isCurrent ? "opacity-40" : "cursor-pointer"}`}>
                    <p className="[word-break:break-word] col-1 font-inter font-normal justify-self-center leading-[33px] not-italic relative row-1 self-stretch shrink-0 text-[22px] text-[color:var(--seafoam,#5eaf8e)] w-[8px]">
                      ‹
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0">
                    <p className="[word-break:break-word] font-inter font-bold leading-[24px] not-italic relative shrink-0 text-[#142b22] text-[16px] whitespace-nowrap">
                      {monthLabel}
                    </p>
                  </div>
                  <div onClick={() => !!canNext && go(1)} className={`bg-[#eaf3ec] grid grid-cols-[_37px] grid-rows-[_37px] relative rounded-[18.5px] shrink-0 size-[37px] ${!canNext ? "opacity-40" : "cursor-pointer"}`}>
                    <p className="[word-break:break-word] col-1 font-inter font-normal justify-self-center leading-[33px] not-italic relative row-1 self-stretch shrink-0 text-[22px] text-[color:var(--seafoam,#5eaf8e)] w-[8px]">
                      ›
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[13px] relative shrink-0 w-full">
                  <Grid year={ym.y} month={ym.m} day={day} setDay={(d) => { setDay(d); setSlot(null); setStep(1); }} avail={avail} />
                </div>
                <div className="content-stretch flex flex-col h-[62px] items-start pt-[20px] relative shrink-0 w-[601px]">
                  <div className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#4a6358] text-[0px] whitespace-nowrap">
                    <p className="leading-[21px] mb-0 text-[14px]">Time zone</p>
                    <p className="font-inter font-normal leading-[21px] text-[14px]">{tzLabel}</p>
                  </div>
                </div>
              </div>
              <Slots label={dateLabel} times={times} loading={loading} slot={slot} onPick={setSlot} onContinue={() => setStep(3)} />
            </div>
          </div>
        </div>
      </div>
    </div>
      )}
      {step === 3 && (
<div className="bg-[#fafcfa] content-stretch flex flex-col items-start relative size-full">
      <div className="content-stretch flex flex-col items-start pt-[21px] px-[96px] relative shrink-0 w-full" style={{
    backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1441 140' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(6.5 -10.131 -104.27 -3.6792 656 101.31)'><stop stop-color='rgba(51,120,92,1)' offset='0.02'/><stop stop-color='rgba(87,147,111,1)' offset='0.43'/><stop stop-color='rgba(119,180,164,1)' offset='0.77'/><stop stop-color='rgba(158,199,188,1)' offset='0.88002'/><stop stop-color='rgba(196,217,212,1)' offset='0.99003'/></radialGradient></defs></svg>\")"
  }}>
        <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
          <NavPill />
        </div>
        <div className="content-stretch flex flex-col h-[57px] items-start pb-[19px] pt-[18px] relative shrink-0 w-[1249px] self-center">
          <Link href="/contact" className="[word-break:break-word] block cursor-pointer font-inter font-bold leading-[0] not-italic relative shrink-0 text-[13px] text-white whitespace-nowrap"><p className="leading-[20px]"><svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="mr-[6px] inline-block align-[-2px]"><path d="M11 6.5H2M6 2.5l-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>Get in touch</p></Link>
        </div>
      </div>
      <div className="bg-white content-stretch flex flex-col items-center pb-[55px] pt-[23px] relative shrink-0 w-full">
        <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#d8e7db] border-solid content-stretch flex h-[673px] items-start min-h-[673px] overflow-clip relative rounded-[var(--radius-card,20px)] shadow-[0px_13px_34px_0px_#18402e12] shrink-0 w-[1249px]">
          <div className="border-[#dce8df] border-r border-solid content-stretch flex flex-col h-full items-start p-[26px] relative shrink-0 w-[310px]" style={{
        backgroundImage: "linear-gradient(159.11001455668213deg, rgb(248, 251, 248) 6.1733%, rgb(225, 238, 229) 93.827%)"
      }}>
            <div className="content-stretch flex h-[94px] items-center px-[20px] py-[15px] relative rounded-[12px] shrink-0 w-full" style={{
          backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 257 94' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(19.046 6.0855 -19.251 11.265 66.544 33.145)'><stop stop-color='rgba(51,120,92,1)' offset='0'/><stop stop-color='rgba(77,138,112,1)' offset='0.18468'/><stop stop-color='rgba(103,155,133,1)' offset='0.36936'/><stop stop-color='rgba(154,190,173,1)' offset='0.73872'/><stop stop-color='rgba(114,164,136,1)' offset='1'/></radialGradient></defs></svg>\")"
        }}>
              <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-[160px]">
                <div className="h-[28.24px] mr-[-75px] relative shrink-0 w-[124px]">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHyClinicsHome} />
                </div>
                <p className="[word-break:break-word] font-manrope font-bold leading-[normal] relative shrink-0 text-[20px] text-[color:var(--hyclinics-white,white)] whitespace-nowrap">
                  HyClinics
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col h-[58px] items-start pt-[23px] relative shrink-0 w-[257px]">
              <p className="[word-break:break-word] font-manrope font-bold leading-[34.5px] relative shrink-0 text-[#142b22] text-[30px] tracking-[-1.2px] whitespace-nowrap">
                Discovery call
              </p>
            </div>
            <div className="content-stretch flex flex-col h-[31px] items-start pt-[var(--spacing-2,8px)] relative shrink-0 w-[257px]">
              <p className="[word-break:break-word] font-inter font-normal leading-[22.5px] not-italic relative shrink-0 text-[#4a6358] text-[15px] whitespace-nowrap">
                30 minutes · Video call
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[13px] relative shrink-0 w-full">
              <p className="[word-break:break-word] font-inter font-normal leading-[22.5px] not-italic relative shrink-0 text-[#4a6358] text-[15px] w-[257px]">
                Tell us about your dental practice, your goals, and where you’d like support.
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[18px] relative shrink-0 w-full">
              <div className="border-[#cddfd4] border-solid border-t content-stretch flex flex-col items-start pt-[13px] relative shrink-0 w-full">
                <div className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#4a6358] text-[0px] whitespace-nowrap">
                  <p className="leading-[22.5px] mb-0 text-[15px]">{fullDate}</p>
                  <p className="font-inter font-normal leading-[22.5px] text-[15px]">{range}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-[871_0_0] flex-col h-full items-start min-w-px px-[33px] py-[26px] relative">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
              <p className="[word-break:break-word] font-inter font-bold leading-[18px] not-italic relative shrink-0 text-[#22503e] text-[12px] tracking-[1.5px] uppercase whitespace-nowrap">
                03 / 03
              </p>
            </div>
            <div className="content-stretch flex flex-col h-[47px] items-start pt-[7px] relative shrink-0 w-[871px]">
              <p className="[word-break:break-word] font-manrope font-bold leading-[39.1px] relative shrink-0 text-[#142b22] text-[34px] tracking-[-1.36px] whitespace-nowrap">
                Enter your details
              </p>
            </div>
            <div className="content-stretch flex flex-col h-[30px] items-start pt-[7px] relative shrink-0 w-[871px]">
              <p className="[word-break:break-word] font-inter font-normal leading-[22.5px] not-italic relative shrink-0 text-[#4a6358] text-[15px] whitespace-nowrap">
                Tell us who will be joining the call.
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[18px] relative shrink-0 w-full">
              <div className="gap-x-[17px] gap-y-[17px] grid grid-cols-[__427px_427px] grid-rows-[__74.50px_74.50px] relative shrink-0 w-full">
                <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <p className="[word-break:break-word] font-inter font-bold leading-[21px] not-italic relative shrink-0 text-[#142b22] text-[14px] whitespace-nowrap">
                      First name *
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[5px] relative shrink-0 w-full">
                    <input className="bg-[#f9fbf9] border border-[#c5d6cb] border-solid rounded-[9px] px-[13px] py-[12px] w-full font-inter text-[15px] leading-[22.5px] text-[#142b22] placeholder:text-[#63776d] outline-none focus:border-[#5eaf8e]" type="text" name="first" placeholder="First name" value={f.first} onChange={(e) => setF({ ...f, first: e.target.value })} required />
                  </div>
                </div>
                <div className="col-2 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <p className="[word-break:break-word] font-inter font-bold leading-[21px] not-italic relative shrink-0 text-[#142b22] text-[14px] whitespace-nowrap">
                      Last name *
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[5px] relative shrink-0 w-full">
                    <input className="bg-[#f9fbf9] border border-[#c5d6cb] border-solid rounded-[9px] px-[13px] py-[12px] w-full font-inter text-[15px] leading-[22.5px] text-[#142b22] placeholder:text-[#63776d] outline-none focus:border-[#5eaf8e]" type="text" name="last" placeholder="Last name" value={f.last} onChange={(e) => setF({ ...f, last: e.target.value })} required />
                  </div>
                </div>
                <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch relative row-2 self-stretch shrink-0">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <p className="[word-break:break-word] font-inter font-bold leading-[21px] not-italic relative shrink-0 text-[#142b22] text-[14px] whitespace-nowrap">
                      Work email *
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[5px] relative shrink-0 w-full">
                    <input className="bg-[#f9fbf9] border border-[#c5d6cb] border-solid rounded-[9px] px-[13px] py-[12px] w-full font-inter text-[15px] leading-[22.5px] text-[#142b22] placeholder:text-[#63776d] outline-none focus:border-[#5eaf8e]" type="email" name="email" placeholder="you@yourpractice.co.us" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} required />
                  </div>
                </div>
                <div className="col-2 content-stretch flex flex-col items-start justify-self-stretch relative row-2 self-stretch shrink-0">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <p className="[word-break:break-word] font-inter font-bold leading-[21px] not-italic relative shrink-0 text-[#142b22] text-[14px] whitespace-nowrap">
                      Phone
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[5px] relative shrink-0 w-full">
                    <input className="bg-[#f9fbf9] border border-[#c5d6cb] border-solid rounded-[9px] px-[13px] py-[12px] w-full font-inter text-[15px] leading-[22.5px] text-[#142b22] placeholder:text-[#63776d] outline-none focus:border-[#5eaf8e]" type="tel" name="phone" placeholder="Phone number" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col h-[146px] items-start pt-[17px] relative shrink-0 w-[871px]">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                <p className="[word-break:break-word] font-inter font-bold leading-[21px] not-italic relative shrink-0 text-[#142b22] text-[14px] whitespace-nowrap">
                  Additional information
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[5px] relative shrink-0 w-full">
                <textarea className="bg-[#f9fbf9] border border-[#c5d6cb] border-solid rounded-[9px] px-[13px] py-[12px] w-full h-[103px] resize-none font-inter text-[15px] leading-[22.5px] text-[#142b22] placeholder:text-[#63776d] outline-none focus:border-[#5eaf8e]" name="notes" placeholder="Anything you’d like us to know before the call?" value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} />
              </div>
            </div>
            <div className="content-stretch cursor-pointer flex h-[74px] items-start justify-between pt-[21px] relative shrink-0 w-[871px]">
              <button type="button" onClick={() => setStep(2)} className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#bad2c3] border-solid content-stretch flex h-full items-center justify-center min-h-[40px] px-[var(--spacing-4,16px)] py-[9px] relative rounded-[999px] shrink-0 w-[137.141px] transition-colors hover:bg-[#edf4ee] active:bg-[#dcebe1]">
                <p className="[word-break:break-word] font-inter font-medium leading-[16.8px] not-italic relative shrink-0 text-[14px] text-[color:var(--hyclinics-forest,#0f1a16)] text-left whitespace-nowrap">
                  ← Change time
                </p>
              </button>
              <HyClinicsButton variant="black" onClick={submit} disabled={busy}>{busy ? "Scheduling…" : "Schedule meeting"}</HyClinicsButton>
            </div>
            <div className="content-stretch flex flex-col h-[33px] items-start pt-[13px] relative shrink-0 w-[871px]">
              <p className="[word-break:break-word] font-inter font-normal leading-[19.5px] not-italic relative shrink-0 text-[#4a6358] text-[13px] whitespace-nowrap">
                {bookErr || "All times shown in US Eastern Time"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
      )}
      {done && (
        <Modal
          variant="booking"
          title="Congratulations!"
          subtitle="Your meeting is scheduled."
          detail={{ title: `Discovery call · ${fullDate}`, sub: `${range} · Video call` }}
          note="Check your email for the meeting link and any updates before your call."
          onClose={() => { setDone(false); router.push("/"); }}
        />
      )}
    </>
  );
}

export default function BookACall() {
  return (
    <>
      <div className="hidden lg:block"><BookACallDesktop /></div>
      <BookMobile />
    </>
  );
}
