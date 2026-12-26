import Image from "next/image";
import Link from "next/link";
import MobileNav from "@/components/mobile/MobileNav";
import MFaq from "@/components/mobile/MFaq";
import { HEAD, MBtn, MPage, MobileAuditCta, MobileFooter } from "@/components/mobile/ui";
import pages from "@/lib/service-pages.json";
import faqs from "@/lib/service-faqs.json";

const PHOTO: Record<string, string> = {
  "google-business-profile-management": "/assets/a3d7a809f3d4427b.png",
  "website-design-development": "/assets/f6c1b5d4463c0fd6.png",
  "ai-search-visibility": "/assets/a92462301e62f976.png",
  "local-listings-visibility": "/assets/1119ce6946416e39.png",
  "social-media-management": "/assets/11920c6148107820.png",
  "monthly-performance-reports": "/assets/b6a5660efbe3b81b.png",
};

function SearchPreview() {
  return (
    <div className="mt-2 overflow-hidden rounded-[20px] bg-white text-[#0f1a16] shadow-[0_16px_40px_rgba(0,0,0,.18)]">
      <div className="flex items-center gap-2 bg-[#f1f6f3] px-[14px] py-[10px] text-[13px] text-[#4a6358]"><span className="rounded-lg bg-white px-[10px] py-1">Your practice</span></div>
      <div className="px-[14px] pb-1 pt-[14px]"><div className="rounded-[10px] border border-[#bad2c3] px-3 py-[10px] text-[14px] text-[#4a6358]">yourpractice.co.us</div></div>
      <div className="p-[14px]">
        <div className="text-[11px] font-bold tracking-[.12em] text-[#2f7a5c]">LOCAL SEARCH PREVIEW</div>
        <div className={`mt-[6px] ${HEAD} text-[26px]`}>dentist near me</div>
        <div className="mt-3 rounded-[14px] bg-[#eaf3ec] p-[14px]">
          <div className="text-[15px] font-bold">Your Dental Clinic</div>
          {["Treatment pages", "Local search terms", "Technical checks"].map((x) => (
            <div key={x} className="mt-2 border-t border-[#cfe2d6] pt-2 text-[14px] text-[#4a6358]">{x}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ServiceMobile({ slug }: { slug: keyof typeof pages }) {
  const p = pages[slug];
  const items = (faqs as Record<string, { q: string; a: string | null }[]>)[slug] ?? [];
  const eyebrow = "text-[12px] font-bold uppercase tracking-[.14em] text-[#2f7a5c]";
  return (
    <MPage>
      <section className="relative flex flex-col gap-4 bg-[linear-gradient(180deg,#c6dcd1_0%,#7db39b_18%,#3d7c62_62%,#4f9a7b_100%)] px-5 pb-11 pt-24 text-white">
        <MobileNav />
        <div className="mt-[10px]">
          <Link href="/services" className="inline-flex min-h-[44px] items-center rounded-[22px] border border-white/55 px-[18px] text-[15px] text-white">← All services</Link>
        </div>
        <h1 className={`m-0 ${HEAD} text-[42px] leading-[1.04] text-white`}>{p.title}</h1>
        <p className="m-0 text-[17px] leading-[1.5]">{p.sub}</p>
        <div><MBtn href="/free-audit" kind="light">Free Audit</MBtn></div>
        {slug === "dental-seo" ? (
          <SearchPreview />
        ) : (
          <div className="relative mt-2 h-[220px] w-full overflow-hidden rounded-[20px]">
            <Image src={PHOTO[slug]} alt="" fill sizes="(min-width: 680px) 640px, 100vw" className="object-cover" />
          </div>
        )}
      </section>

      <section className="px-5 py-14">
        <div className={eyebrow}>What’s included</div>
        <h2 className={`m-0 mt-3 ${HEAD} text-[30px] leading-[1.12]`}>Everything this service covers.</h2>
        <div className="mt-[14px]">
          {p.included.map(([t, d]) => (
            <div key={t} className="border-t border-[#d5e5db] py-[18px]">
              <div className="font-manrope text-[20px] font-bold tracking-[-0.02em]">{t}</div>
              <p className="m-0 mt-[6px] text-[15px] leading-[1.55] text-[#4a6358]">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#f3f8f5] px-5 py-14">
        <div className={eyebrow}>How it works</div>
        <h2 className={`m-0 mt-3 ${HEAD} text-[30px] leading-[1.12]`}>Three steps, tracked over time.</h2>
        <div className="mt-4">
          {p.steps.map(([t, d], i) => (
            <div key={t} className="flex gap-4 border-t border-[#d5e5db] py-[18px]">
              <div className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-[#eaf3ec] text-[14px] font-bold text-[#255948]">{String(i + 1).padStart(2, "0")}</div>
              <div>
                <div className="font-manrope text-[19px] font-bold">{t}</div>
                <p className="m-0 mt-1 text-[15px] leading-[1.5] text-[#4a6358]">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 py-10">
        <div className={eyebrow}>What we track</div>
        <p className="m-0 mt-3 text-[20px] leading-[1.55] text-[#0f1a16]">{p.track}</p>
      </section>

      <section className="px-5 pb-14 pt-4">
        <div className={eyebrow}>Help center</div>
        <h2 className={`m-0 mt-3 ${HEAD} text-[30px] leading-[1.12]`}>Frequently asked questions</h2>
        <div className="mt-[14px]"><MFaq items={items} open={0} /></div>
      </section>

      <MobileAuditCta />
      <MobileFooter />
    </MPage>
  );
}
