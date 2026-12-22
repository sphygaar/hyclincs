"use client";
import { useState } from "react";
import Link from "next/link";
import faqs from "@/lib/service-faqs.json";

type Item = { q: string; a: string | null };

/** "Help center" FAQ block shown on each service page (content from Figma). */
export default function ServiceFaq({ slug, actions = false }: { slug: keyof typeof faqs; actions?: boolean }) {
  const items = faqs[slug] as Item[];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="w-full bg-white">
      <div className="mx-auto flex w-full max-w-[1249px] flex-col gap-[26px] pb-[72px] pt-[62px]">
        <div className="flex flex-col gap-[26px]">
          <p className="font-inter text-[24px] font-bold uppercase leading-[16px] tracking-[1.54px] text-[#5eaf8e]">Help center</p>
          <h2 className="font-manrope text-[42px] font-medium leading-[52px] tracking-[-0.044em] text-[#0f1a16]">Frequently asked questions</h2>
          <p className="font-inter text-[19px] leading-[27px] text-[#455a50]">Find answers about HyClinics, our work, what you get with a free audit and more.</p>
        </div>
        <div className="flex w-[1249px] max-w-full flex-col gap-[16px] pt-[32px]">
          {items.map((it, i) => {
            const isOpen = open === i && !!it.a;
            const canToggle = !!it.a;
            return (
              <div key={it.q} className={`rounded-[19px] border px-[28px] py-[20px] transition-[background-color,border-color] duration-[350ms] ease-in-out ${isOpen ? "border-[#bed6c9] bg-[#edf4ee]" : "border-[#dee7e0] bg-[#f7f9f7]"}`}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => canToggle && setOpen(isOpen ? null : i)}
                  className={`flex min-h-[30px] w-full items-center justify-between gap-[18px] text-left ${canToggle ? "cursor-pointer" : "cursor-default"}`}
                >
                  <span className="font-manrope text-[23px] font-medium leading-[29.9px] text-[#172820]">{it.q}</span>
                  <span className="flex size-[27px] shrink-0 items-center justify-center rounded-full border border-[#cbded1] bg-[#fcfdfc] text-[#366e55] transition-transform duration-[350ms]" style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}>
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      {isOpen ? <path d="M5 12h14" /> : <path d="M12 5v14M5 12h14" />}
                    </svg>
                  </span>
                </button>
                <div
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-[350ms] ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[1142px] pr-[49px] pt-[13px] font-inter text-[18px] leading-[29px] text-[#43594e]">{it.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {actions && (
          <div className="flex flex-wrap items-center gap-[16px] pt-[16px]">
            <Link href="/faq" className="flex h-[48px] items-center rounded-full border border-[#bed6c9] px-[24px] font-inter text-[15px] font-medium text-[#0f1a16] transition-colors hover:bg-[#edf4ee]">
              See all FAQs <svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="ml-[8px]"><path d="M2 6.5h9M7 2.5l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
            <Link href="/free-audit" className="flex h-[48px] items-center rounded-full bg-[#0f1a16] px-[24px] font-inter text-[15px] font-medium text-white">Free Audit</Link>
          </div>
        )}
      </div>
    </section>
  );
}
