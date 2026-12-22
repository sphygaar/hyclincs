"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import Modal from "@/components/Modal";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
// December 2026 starts on a Tuesday. Sample availability for the booking preview.
const AVAILABLE = new Set([21, 22, 23, 24, 28, 29, 30, 31]);
const SLOTS = ["6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM"];
const weekday = (d: number) => ["Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Mon"][(d - 1) % 7];
const weekdayFull: Record<string, string> = { Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday", Sat: "Saturday", Sun: "Sunday" };
const endOf = (t: string) => { const i = SLOTS.indexOf(t); return i + 1 < SLOTS.length ? SLOTS[i + 1] : "9:30 PM"; };

const inputCls = "h-[38px] w-full rounded-[6px] border border-[#d6e2dc] bg-white px-[12px] font-inter text-[13px] text-[#0f1a16] placeholder:text-[#8fa399] focus:border-[#3d7a5e] focus:outline-none";

export default function BookACall() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [day, setDay] = useState(21);
  const [slot, setSlot] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const wd = weekday(day);
  const when = `${wd}, December ${day}`;
  const range = slot ? `${slot.replace(" PM", "")}–${endOf(slot)} IST` : "";

  const cells: (number | null)[] = [...Array(1).fill(null), ...Array.from({ length: 31 }, (_, i) => i + 1)];

  return (
    <div className="w-full bg-white">
      <div className="w-full bg-gradient-to-b from-[#8dbdaa] via-[#c4d9d4] to-white pb-[10px]">
        <div className="mx-auto max-w-[1441px]"><SiteNav /></div>
      </div>
      <main className="mx-auto w-full max-w-[1249px] pb-[80px]">
        <Link href="/contact" className="mb-[10px] block font-inter text-[12px] text-[#2f6e59]">← Get in touch</Link>
        <div className="flex overflow-hidden rounded-[18px] border border-[#dbe7e1] bg-white shadow-[0_12px_40px_rgba(15,26,22,0.08)]">
          <aside className="w-[300px] shrink-0 bg-gradient-to-b from-[#dcebe4] to-[#f2f7f4] p-[28px]">
            <div className="flex h-[48px] w-[130px] items-center gap-[8px] rounded-[8px] bg-gradient-to-r from-[#6fae98] to-[#4f8d6b] px-[12px] font-manrope text-[15px] font-bold text-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/54a05553b49a26cd.svg" alt="" className="h-[18px] w-[22px]" />HyClinics
            </div>
            <h2 className="mt-[56px] font-manrope text-[26px] font-semibold tracking-[-0.02em] text-[#0f1a16]">Discovery call</h2>
            <p className="mt-[6px] font-inter text-[13px] text-[#4c5f56]">30 minutes · Video call</p>
            <p className="mt-[14px] font-inter text-[13px] leading-[20px] text-[#4c5f56]">Tell us about your dental practice, your goals, and where you’d like support.</p>
            {step > 1 && slot && (
              <div className="mt-[22px] font-inter text-[13px] font-semibold text-[#0f1a16]">
                <p>{when}, 2026</p><p className="mt-[2px] font-normal text-[#4c5f56]">{range}</p>
              </div>
            )}
            {step < 3 && (<div className="mt-[56px] font-inter text-[12px]"><p className="font-semibold text-[#0f1a16]">Time zone</p><p className="text-[#4c5f56]">India Standard Time (UTC+05:30)</p></div>)}
          </aside>

          <section className="min-h-[560px] flex-1 p-[32px]">
            {step < 3 ? (
              <>
                <p className="font-inter text-[10px] font-bold uppercase tracking-[0.15em] text-[#2f6e59]">0{step} / 03</p>
                <h1 className="mt-[4px] font-manrope text-[30px] font-semibold tracking-[-0.03em] text-[#0f1a16]">{step === 1 ? "Select a date and time" : "Review your selected time"}</h1>
                <p className="mt-[4px] font-inter text-[13px] text-[#4c5f56]">{step === 1 ? "Sample availability for the booking preview." : "Continue with the selected 30-minute slot."}</p>
                <div className="mt-[22px] flex gap-[36px]">
                  <div className="w-[440px]">
                    <div className="flex items-center justify-between font-inter text-[13px] font-semibold text-[#0f1a16]">
                      <span className="flex h-[24px] w-[24px] items-center justify-center rounded-full border border-[#d6e2dc] text-[#9fb2a8]">‹</span>
                      December 2026
                      <span className="flex h-[24px] w-[24px] items-center justify-center rounded-full border border-[#d6e2dc] text-[#4c5f56]">›</span>
                    </div>
                    <div className="mt-[14px] grid grid-cols-7 gap-y-[8px] text-center font-inter text-[12px] text-[#6a7d73]">
                      {days.map((d) => (<span key={d}>{d}</span>))}
                      {cells.map((c, i) => c === null ? <span key={i} /> : (
                        <button key={i} type="button" disabled={!AVAILABLE.has(c)} onClick={() => { setDay(c); setSlot(null); setStep(1); }}
                          className={`mx-auto flex h-[34px] w-[48px] items-center justify-center rounded-[6px] ${c === day ? "bg-[#4f9a77] font-semibold text-white" : AVAILABLE.has(c) ? "bg-[#e3f0e9] text-[#2f6e59] hover:bg-[#cfe6da]" : "text-[#9fb2a8]"}`}>{c}</button>
                      ))}
                    </div>
                  </div>
                  <div className="w-[170px]">
                    <p className="font-inter text-[13px] font-semibold text-[#0f1a16]">{when}</p>
                    <div className="mt-[10px] flex flex-col gap-[8px]">
                      {SLOTS.map((t) => (
                        <div key={t}>
                          <button type="button" onClick={() => { setSlot(t); setStep(2); }}
                            className={`h-[34px] w-full rounded-[6px] border font-inter text-[13px] font-semibold ${slot === t ? "border-[#4f9a77] bg-[#4f9a77] text-white" : "border-[#cfe0d8] text-[#2f6e59] hover:bg-[#e3f0e9]"}`}>{t}</button>
                          {step === 2 && slot === t && (
                            <button type="button" onClick={() => setStep(3)} className="mt-[8px] h-[34px] w-full rounded-[6px] bg-[#0f1a16] font-inter text-[13px] font-semibold text-white">Continue →</button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
                <p className="font-inter text-[10px] font-bold uppercase tracking-[0.15em] text-[#2f6e59]">03 / 03</p>
                <h1 className="mt-[4px] font-manrope text-[30px] font-semibold tracking-[-0.03em] text-[#0f1a16]">Enter your details</h1>
                <p className="mt-[4px] font-inter text-[13px] text-[#4c5f56]">Tell us who will be joining the call.</p>
                <div className="mt-[22px] grid grid-cols-2 gap-[16px]">
                  <label><span className="mb-[4px] block font-inter text-[12px] font-semibold text-[#2f4a3e]">First name *</span><input required className={inputCls} placeholder="First name" /></label>
                  <label><span className="mb-[4px] block font-inter text-[12px] font-semibold text-[#2f4a3e]">Last name *</span><input required className={inputCls} placeholder="Last name" /></label>
                  <label><span className="mb-[4px] block font-inter text-[12px] font-semibold text-[#2f4a3e]">Work email *</span><input required type="email" className={inputCls} placeholder="you@yourpractice.co.us" /></label>
                  <label><span className="mb-[4px] block font-inter text-[12px] font-semibold text-[#2f4a3e]">Phone</span><input type="tel" className={inputCls} placeholder="Phone number" /></label>
                  <label className="col-span-2"><span className="mb-[4px] block font-inter text-[12px] font-semibold text-[#2f4a3e]">Additional information</span><textarea rows={4} className={`${inputCls} h-[96px] py-[10px]`} placeholder="Anything you’d like us to know before the call?" /></label>
                </div>
                <div className="mt-[18px] flex items-center justify-between">
                  <button type="button" onClick={() => setStep(1)} className="h-[36px] rounded-full border border-[#cfe0d8] px-[16px] font-inter text-[12px] font-semibold text-[#2f4a3e]">← Change time</button>
                  <div className="flex items-center gap-[14px]">
                    <span className="font-inter text-[11px] text-[#6a7d73]">Booking preview · sample availability</span>
                    <button type="submit" className="h-[36px] rounded-full bg-[#0f1a16] px-[18px] font-inter text-[12px] font-semibold text-white">Schedule meeting</button>
                  </div>
                </div>
              </form>
            )}
          </section>
        </div>
      </main>
      <SiteFooter />
      {done && (
        <Modal variant="booking" title="Congratulations!" subtitle="Your meeting is scheduled."
          detail={{ title: `Discovery call · ${weekdayFull[wd]}, December ${day}, 2026`, sub: `${range} · Video call` }}
          note="Check your email for the meeting link and any updates before your call." onClose={() => { setDone(false); router.push("/"); }} />
      )}
    </div>
  );
}
