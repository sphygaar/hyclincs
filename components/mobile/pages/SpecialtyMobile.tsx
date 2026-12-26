import Image from "next/image";
import MobileNav from "@/components/mobile/MobileNav";
import MFaq from "@/components/mobile/MFaq";
import { HEAD, MBtn, MPage, MobileAuditCta, MobileFooter } from "@/components/mobile/ui";
import type { Specialty } from "@/lib/specialties";
import faqs from "@/lib/service-faqs.json";

export default function SpecialtyMobile({ s }: { s: Specialty }) {
  const eyebrow = "text-[12px] font-bold uppercase tracking-[.14em] text-[#2f7a5c]";
  const items = (faqs as Record<string, { q: string; a: string | null }[]>)[s.slug] ?? [];
  return (
    <MPage>
      <section className="relative flex flex-col gap-[18px] bg-[linear-gradient(180deg,#c6dcd1_0%,#7db39b_20%,#3d7c62_62%,#4f9a7b_100%)] px-5 pb-11 pt-[104px] text-white">
        <MobileNav />
        <div className="self-start rounded-[14px] bg-[#0f1a16]/50 px-[14px] py-2 text-[11px] font-semibold uppercase tracking-[.12em] text-white">{s.eyebrow}</div>
        <h1 className={`m-0 ${HEAD} text-[38px] leading-[1.06] text-white`}>{s.title.join(" ")}</h1>
        {s.lead.map((p) => <p key={p} className="m-0 text-[17px] leading-[1.5] text-white">{p}</p>)}
        <div><MBtn href="/free-audit" kind="light">Free Audit</MBtn></div>
        <div className="relative mt-1 h-[240px] w-full overflow-hidden rounded-[24px] border border-white/70">
          <Image src={s.img} alt={s.alt} fill sizes="(min-width: 680px) 640px, 100vw" className="object-cover" priority />
        </div>
      </section>

      <section className="px-5 py-14">
        <h2 className={`m-0 ${HEAD} text-[28px] leading-[1.12]`}>{s.introTitle}</h2>
        {s.intro.map((p) => <p key={p} className="m-0 mt-[14px] text-[16px] leading-[1.55] text-[#4a6358]">{p}</p>)}
      </section>

      <section className="bg-[#f3f8f5] px-5 py-14">
        <div className={eyebrow}>Services</div>
        <h2 className={`m-0 mt-3 ${HEAD} text-[28px] leading-[1.12]`}>Our digital marketing services for {s.plural}</h2>
        {s.services.map((v) => (
          <div key={v.title} className="mt-3 rounded-[20px] border border-[#d5e5db] bg-white p-5">
            <div className="font-manrope text-[20px] font-bold leading-[1.2] tracking-[-0.02em]">{v.title}</div>
            <p className="m-0 mt-2 text-[15px] leading-[1.55] text-[#4a6358]">{v.text}</p>
          </div>
        ))}
      </section>

      <section className="px-5 py-14">
        <div className={eyebrow}>Your expertise</div>
        <h2 className={`m-0 mt-3 ${HEAD} text-[28px] leading-[1.12]`}>{s.expertiseTitle}</h2>
        <p className="m-0 mt-[14px] text-[16px] leading-[1.55] text-[#4a6358]">{s.expertiseIntro}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {s.chips.map((c) => <span key={c} className="rounded-[20px] bg-[#eaf3ec] px-[14px] py-[10px] text-[14px] font-semibold text-[#255948]">{c}</span>)}
        </div>
        {s.expertiseNote && <p className="m-0 mt-4 text-[14px] text-[#4a6358]">{s.expertiseNote}</p>}
      </section>

      <section className="bg-[linear-gradient(180deg,#2f6a52,#173529)] px-5 py-14 text-white">
        <div className="text-[12px] font-bold uppercase tracking-[.14em] text-[#cfe8da]">Visibility and progress</div>
        <h2 className={`m-0 mt-3 ${HEAD} text-[28px] leading-[1.12] text-white`}>{s.progressTitle}</h2>
        {s.progress.map((p) => <p key={p} className="m-0 mt-[14px] text-[16px] leading-[1.55] text-[#e6f1ea]">{p}</p>)}
      </section>

      {items.length > 0 && (
        <section className="px-5 py-14">
          <div className={eyebrow}>Help center</div>
          <h2 className={`m-0 mt-3 ${HEAD} text-[28px] leading-[1.12]`}>Frequently asked questions</h2>
          <div className="mt-[14px]"><MFaq items={items} open={0} /></div>
        </section>
      )}

      <section className="flex flex-col items-center gap-4 bg-[linear-gradient(180deg,#4f9a7b,#255948)] px-5 py-14 text-center text-white">
        <h2 className={`m-0 ${HEAD} text-[28px] leading-[1.12] text-white`}>{s.cta}</h2>
        <div className="mt-[6px] w-full max-w-[420px]"><MBtn href="/free-audit" kind="light" full>Get your free visibility report</MBtn></div>
      </section>
      <MobileFooter />
    </MPage>
  );
}
