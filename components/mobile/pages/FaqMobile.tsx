"use client";
import { useMemo, useState } from "react";
import MobileNav from "@/components/mobile/MobileNav";
import { HEAD, MPage, MobileAuditCta, MobileFooter } from "@/components/mobile/ui";
import data from "@/lib/faq-data.json";

const CHIPS = ["All topics", "Why it matters", "What HyClinics does", "Getting started", "Ongoing work", "Website and approvals"];

export default function FaqMobile() {
  const [q, setQ] = useState("");
  const [topic, setTopic] = useState(0); // 0 = all
  const [open, setOpen] = useState<string | null>("0-0");
  const needle = q.trim().toLowerCase();
  const groups = useMemo(
    () =>
      data
        .map((g, gi) => ({
          ...g,
          gi,
          items: g.items
            .map((it, ii) => ({ ...it, key: `${gi}-${ii}` }))
            .filter((it) => !needle || (it.q + " " + it.a).toLowerCase().includes(needle)),
        }))
        .filter((g) => (topic === 0 || g.gi === topic - 1) && g.items.length > 0),
    [needle, topic],
  );
  const total = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <MPage>
      <section className="relative flex flex-col gap-[18px] bg-[linear-gradient(180deg,#c6dcd1_0%,#7db39b_20%,#3d7c62_62%,#4f9a7b_100%)] px-5 pb-11 pt-[104px] text-white">
        <MobileNav />
        <div className="self-start rounded-[14px] bg-[#0f1a16]/50 px-[14px] py-2 text-[11px] font-semibold uppercase tracking-[.12em]">Help center</div>
        <h1 className={`m-0 ${HEAD} text-[38px] leading-[1.06] text-white`}>Frequently asked questions</h1>
        <p className="m-0 text-[17px] leading-[1.5]">Find answers about HyClinics, our work, and what you get with a free audit.</p>
      </section>

      <section className="bg-[#f3f8f5] px-5 pb-6 pt-7">
        <label className="flex h-[54px] items-center gap-3 rounded-[27px] border border-[#bad2c3] bg-white px-[18px]">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#255948" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="9" cy="9" r="6" /><path d="M14 14l4 4" /></svg>
          <input value={q} onChange={(e) => setQ(e.target.value)} type="search" placeholder="Search questions" aria-label="Search questions" className="w-full bg-transparent text-[16px] text-[#0f1a16] outline-none placeholder:text-[#6a7f74]" />
        </label>
        <div className="-mx-5 mt-[18px] flex gap-2 overflow-x-auto px-5 pb-1">
          {CHIPS.map((c, i) => (
            <button key={c} type="button" onClick={() => setTopic(i)} className={`flex-none whitespace-nowrap rounded-[22px] px-4 py-[11px] text-[14px] font-semibold ${topic === i ? "bg-[#255948] text-white" : "border border-[#bad2c3] bg-white text-[#0f1a16]"}`}>{c}</button>
          ))}
        </div>
      </section>

      <section className="px-5 pb-12 pt-7">
        {groups.length === 0 && <p className="m-0 text-[16px] text-[#4a6358]">No questions match “{q}”. Try a different word.</p>}
        {groups.map((g, i) => (
          <div key={g.gi} className={i ? "mt-10" : ""}>
            <div className="flex items-baseline justify-between gap-3">
              <h2 className={`m-0 max-w-[260px] ${HEAD} text-[22px] leading-[1.2]`}>{g.topic}</h2>
              <span className="flex-none text-[13px] text-[#4a6358]">{g.items.length} questions</span>
            </div>
            {g.items.map((it) => {
              const isOpen = open === it.key || (!!needle && total <= 3);
              return (
                <div key={it.key} className={`mt-[10px] rounded-[18px] border border-[#d5e5db] ${isOpen ? "bg-[#f3f8f5]" : "bg-white"}`}>
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpen(open === it.key ? null : it.key)} className="flex min-h-[44px] w-full items-start justify-between gap-3 p-[18px] text-left">
                    <span className="font-manrope text-[17px] font-bold leading-[1.3]">{it.q}</span>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#255948" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-[1px] flex-none">{isOpen ? <path d="M5 12l5-5 5 5" /> : <path d="M5 8l5 5 5-5" />}</svg>
                  </button>
                  {isOpen && <p className="m-0 px-[18px] pb-5 text-[15px] leading-[1.55] text-[#4a6358]">{it.a}</p>}
                </div>
              );
            })}
          </div>
        ))}
      </section>

      <MobileAuditCta />
      <MobileFooter />
    </MPage>
  );
}
