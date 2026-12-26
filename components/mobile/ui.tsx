import Link from "next/link";
import type { ReactNode } from "react";
import { footerCols } from "@/components/SiteFooter";

export const HEAD = "font-manrope font-semibold tracking-[-0.03em]";

type Kind = "light" | "dark" | "green" | "ghost" | "outline";
const KINDS: Record<Kind, string> = {
  light: "bg-white text-[#0f1a16]",
  dark: "bg-[#0f1a16] text-white",
  green: "bg-[linear-gradient(135deg,#5eaf8e,#255948)] text-white",
  ghost: "bg-white/[.14] text-white border border-white/55",
  outline: "bg-white text-[#0f1a16] border border-[#bad2c3]",
};

/** Pill button used across the mobile layouts. */
export function MBtn({ href, kind = "light", full = false, children }: { href: string; kind?: Kind; full?: boolean; children: ReactNode }) {
  return (
    <Link href={href} className={`${full ? "w-full" : ""} inline-flex min-h-[52px] items-center justify-center rounded-[26px] px-[26px] text-[16px] font-semibold ${KINDS[kind]}`}>
      {children}
    </Link>
  );
}

/** Mobile page shell: visible below 1024px only. */
export function MPage({ children }: { children: ReactNode }) {
  return (
    <div className="bg-[#e4efe9] lg:hidden">
      <div className="mx-auto w-full max-w-[680px] overflow-x-clip bg-white font-inter text-[#0f1a16] shadow-[0_0_40px_rgba(15,26,22,.08)]">{children}</div>
    </div>
  );
}

export function MobileAuditCta() {
  return (
    <section className="flex flex-col items-center gap-4 bg-[linear-gradient(180deg,#4f9a7b,#255948)] px-5 py-14 text-center text-white">
      <h2 className={`m-0 ${HEAD} text-[30px] leading-[1.12] text-white`}>See where your practice stands.</h2>
      <p className="m-0 max-w-[420px] text-[16px] leading-[1.5] text-[#f1f7f3]">Start with a free audit of how your practice appears on Google Search, Maps and AI platforms.</p>
      <div className="mt-[6px] flex w-full max-w-[420px] flex-col gap-[10px]">
        <MBtn href="/free-audit" kind="light" full>Free Audit</MBtn>
        <MBtn href="/contact" kind="ghost" full>Get in touch</MBtn>
      </div>
    </section>
  );
}

export function MobileFooter() {
  return (
    <footer className="bg-[linear-gradient(180deg,#173529,#0f1a16)] px-5 pb-7 pt-12 text-white">
      <div className="mx-auto w-full max-w-[640px]">
        <Link href="/" aria-label="HyClinics home" className="flex items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/54a05553b49a26cd.svg" alt="" className="h-[28px] w-[124px] max-w-none" />
          <span className="-ml-[78px] font-manrope text-[20px] font-bold text-white">HyClinics</span>
        </Link>
        <p className="m-0 mt-4 font-manrope text-[24px] font-semibold leading-[1.2]">Good care deserves to be found.</p>
        <div className="mt-[22px] flex gap-[10px]">
          <MBtn href="/free-audit" kind="light">Free Audit</MBtn>
          <MBtn href="/contact" kind="ghost">Get in touch</MBtn>
        </div>
        <div className="mt-9 grid grid-cols-2 gap-6">
          {footerCols.slice(0, 2).map((c) => (
            <div key={c.title}>
              <div className="text-[12px] font-bold uppercase tracking-[.14em] text-[#9fc9b4]">{c.title}</div>
              <div className="mt-2">
                {c.links.map(([l, h]) => (
                  <Link key={h} href={h} className="block py-[9px] text-[15px] text-[#dcebe3]">{l}</Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <div className="text-[12px] font-bold uppercase tracking-[.14em] text-[#9fc9b4]">{footerCols[2].title}</div>
          <div className="mt-2">
            {footerCols[2].links.map(([l, h]) => (
              <Link key={h} href={h} className="block py-[9px] text-[15px] text-[#dcebe3]">{l}</Link>
            ))}
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-white/[.18] pt-5 text-[13px] text-[#b9d3c6]">
          <span>© 2026 HyClinics</span>
          <span className="flex gap-4">
            <a href="https://www.instagram.com/hyclinics/" target="_blank" rel="noreferrer">Instagram</a>
            <a href="http://facebook.com/people/HyClinics/61595463295738/" target="_blank" rel="noreferrer">Facebook</a>
          </span>
          <span className="flex gap-4"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></span>
        </div>
      </div>
    </footer>
  );
}
