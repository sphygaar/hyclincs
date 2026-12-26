import SpecialtyMobile from "@/components/mobile/pages/SpecialtyMobile";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import ServiceFaq from "@/components/ServiceFaq";
import type faqData from "@/lib/service-faqs.json";
import { Icon } from "@/components/Icons";
import { specialties } from "@/lib/specialties";
import HyClinicsButton from "@/components/hyclinics-button/HyClinicsButton";
export function generateStaticParams() {
  return specialties.map(s => ({
    slug: s.slug
  }));
}
export async function generateMetadata({
  params
}: {
  params: Promise<{
    slug: string;
  }>;
}): Promise<Metadata> {
  const {
    slug
  } = await params;
  const s = specialties.find(x => x.slug === slug);
  return {
    title: s ? `${s.eyebrow} | HyClinics` : "HyClinics"
  };
}
async function SpecialtyDesktop({
  params
}: {
  params: Promise<{
    slug: string;
  }>;
}) {
  const {
    slug
  } = await params;
  const s = specialties.find(x => x.slug === slug);
  if (!s) notFound();
  return <div className="w-full bg-white">
      <header className="hy-hero w-full">
        <div className="mx-auto w-full max-w-[1441px] pb-[70px]">
          <SiteNav />
          <div className="mt-[45px] flex items-start gap-[46px] px-[96px]">
            <div className="w-[660px] shrink-0 text-white">
              <p className="pl-[12px] font-manrope text-[22px] font-bold uppercase text-[#e5f1ec]">{s.eyebrow}</p>
              <h1 className="mt-[16px] font-manrope text-[56px] font-bold leading-[58px]">
                {s.title.map(t => <span key={t} className="block">{t}</span>)}
              </h1>
              <div className="mt-[26px] flex flex-col gap-[10px] font-inter text-[17px] leading-[28px]">
                {s.lead.map(p => <p key={p}>{p}</p>)}
              </div>
              <div className="mt-[34px]"><HyClinicsButton href="/free-audit">Free Audit</HyClinicsButton></div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.img} alt={s.alt} className="mt-[44px] ml-[0px] h-[334px] w-[559px] shrink-0 rounded-[24px] border border-white/70 object-cover" />
          </div>
        </div>
      </header>

      <section className="mx-auto flex w-full max-w-[1249px] gap-[100px] py-[70px]">
        <h2 className="w-[330px] shrink-0 font-manrope text-[30px] font-semibold leading-[34px] text-[#0f1a16]">{s.introTitle}</h2>
        <div className="flex flex-col gap-[14px] pt-[4px] font-inter text-[16px] leading-[26px] text-[#4c5f56]">
          {s.intro.map(p => <p key={p}>{p}</p>)}
        </div>
      </section>

      <section className="w-full bg-gradient-to-b from-white via-[#f0f6f3] to-white">
        <div className="mx-auto w-full max-w-[1249px] py-[56px]">
          <p className="font-manrope text-[13px] font-semibold uppercase tracking-[0.2em] text-[#3d7a5e]">Services</p>
          <h2 className="mt-[10px] font-manrope text-[34px] font-semibold tracking-[-0.02em] text-[#0f1a16]">Our digital marketing services for {s.plural}</h2>
          <div className="mt-[28px] grid grid-cols-2 gap-[20px]">
            {s.services.map(v => <div key={v.title} className="rounded-[12px] border border-[#dbe7e1] bg-white px-[24px] py-[20px] shadow-[0_1px_2px_rgba(15,26,22,0.04)]">
                <div className="flex items-center gap-[14px]">
                  <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[7px] bg-[#e6f0ec] text-[#2f6e59]"><Icon name={v.key} className="h-[15px] w-[15px]" /></span>
                  <h3 className="font-manrope text-[19px] font-semibold text-[#0f1a16]">{v.title}</h3>
                </div>
                <p className="mt-[8px] pl-[40px] font-inter text-[14.5px] leading-[22px] text-[#4c5f56]">{v.text}</p>
              </div>)}
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-[1249px] grid-cols-[1fr_1fr] gap-[20px] py-[52px]">
        <div className="rounded-[14px] border border-[#dbe7e1] bg-white p-[32px]">
          <p className="font-manrope text-[13px] font-semibold uppercase tracking-[0.2em] text-[#3d7a5e]">Your expertise</p>
          <h3 className="mt-[10px] font-manrope text-[26px] font-semibold leading-[32px] text-[#0f1a16]">{s.expertiseTitle}</h3>
          <p className="mt-[12px] font-inter text-[15px] text-[#4c5f56]">{s.expertiseIntro}</p>
          <ul className="mt-[16px] grid grid-cols-2 gap-[10px]">
            {s.chips.map(c => <li key={c} className="rounded-[6px] bg-[#eef5f1] px-[14px] py-[10px] font-inter text-[14px] leading-[18px] text-[#2f4a3e]">{c}</li>)}
          </ul>
          {s.expertiseNote && <p className="mt-[18px] font-inter text-[14px] text-[#4c5f56]">{s.expertiseNote}</p>}
        </div>
        <div className="rounded-[14px] bg-gradient-to-br from-[#78b5a5] via-[#4f8d6b] to-[#2f6e59] p-[32px] text-white">
          <p className="font-manrope text-[13px] font-semibold uppercase tracking-[0.2em] text-[#d5eadf]">Visibility and progress</p>
          <h3 className="mt-[10px] font-manrope text-[26px] font-semibold leading-[32px]">{s.progressTitle}</h3>
          <div className="mt-[14px] flex flex-col gap-[10px] font-inter text-[15px] leading-[23px] text-[#eaf4ef]">
            {s.progress.map(p => <p key={p}>{p}</p>)}
          </div>
        </div>
      </section>

      <ServiceFaq slug={s.slug as keyof typeof faqData} />

      <section className="mx-auto w-full max-w-[1249px] pb-[60px]">
        <div className="flex items-center justify-between rounded-[14px] bg-gradient-to-r from-[#5fa08a] to-[#3d7a5e] px-[32px] py-[30px] text-white">
          <p className="max-w-[700px] font-manrope text-[28px] font-semibold leading-[32px]">{s.cta}</p>
          <HyClinicsButton href="/free-audit" variant="black">Get your free visibility report <Icon name="arrowRight" className="inline-block h-[1em] w-[1em] align-[-0.14em]" /></HyClinicsButton>
        </div>
      </section>
      <SiteFooter />
    </div>;
}
export default async function SpecialtyRoute(props: {
  params: Promise<{
    slug: string;
  }>;
}) {
  const { slug } = await props.params;
  const s = specialties.find(x => x.slug === slug);
  if (!s) notFound();
  return <>
      <div className="hidden lg:block">{await SpecialtyDesktop(props)}</div>
      <SpecialtyMobile s={s} />
    </>;
}
