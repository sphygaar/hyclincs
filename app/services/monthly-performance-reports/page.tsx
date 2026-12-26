import ServiceMobile from "@/components/mobile/pages/ServiceMobile";
import ServiceFaq from "@/components/ServiceFaq";
import { Icon } from "@/components/Icons";
import Link from "next/link";
import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import CtaCard from "@/components/CtaCard";
import HyClinicsButton from "@/components/hyclinics-button/HyClinicsButton";
export const metadata: Metadata = {
  title: "Monthly Performance Reports | HyClinics"
};
const included = [["Google Search and Maps rankings", "Review your practice’s visibility for key local searches and compare movement with the starting point."], ["AI visibility and competitor insights", "Track selected mentions and review how your practice compares with nearby competitors across priority searches."], ["Website and social media performance", "Bring website activity and social figures into a single view with context on what to pay attention to."]];
const steps = [["Create your starting report", "Record current rankings and the other indicators that matter to your practice."], ["Review movement monthly", "Summarize Search, Maps, AI and social performance using the same measures where possible."], ["Prioritize the next steps", "Use the report to agree where to focus and what to check next month."]];
function PageDesktop() {
  return <div className="w-full bg-white">
      <header className="hy-hero w-full">
        <div className="mx-auto w-full max-w-[1441px] pb-[67px]">
          <SiteNav />
          <div className="px-[96px] pt-[28px]"><div className="pt-[22px]"><HyClinicsButton href="/services" variant="secondary"><Icon name="arrowLeft" className="inline-block h-[1em] w-[1em]" />All services</HyClinicsButton></div></div>
          <div className="mt-[34px] flex items-start justify-between px-[96px]">
            <div className="w-[640px] pt-[36px] text-white">
              <h1 className="font-manrope text-[56px] font-medium leading-[60px] tracking-[-0.04em]">Monthly Performance Reports</h1>
              <p className="mt-[26px] font-inter text-[20px] leading-[30px]">See how your practice is performing online, what’s improving and where there’s room to grow.</p>
              <div className="mt-[26px]"><HyClinicsButton href="/free-audit">Free Audit</HyClinicsButton></div>
            </div>
            <div className="w-[612px] overflow-hidden rounded-[18px] border border-white/60 bg-white shadow-lg">
              <div className="flex items-center justify-between bg-[#e5eee9] px-[14px] py-[8px]">
                <span className="rounded-[6px] bg-white/70 px-[10px] py-[3px] font-inter text-[13px] text-[#2f4a3e]">Your practice</span>
                <span className="font-inter text-[12px] text-[#2f4a3e]">–  <Icon name="square" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />  <Icon name="x" className="inline-block h-[1em] w-[1em] align-[-0.14em]" /></span>
              </div>
              <div className="flex items-center gap-[10px] bg-[#e5eee9] px-[14px] pb-[8px] font-inter text-[13px] text-[#2f4a3e]">
                <span><Icon name="arrowLeft" className="inline-block h-[1em] w-[1em] align-[-0.14em]" /></span><span><Icon name="refresh" className="inline-block h-[1em] w-[1em] align-[-0.14em]" /></span>
                <span className="flex-1 rounded-[6px] bg-white px-[10px] py-[4px]">yourpractice.co.us</span>
              </div>
              <div className="px-[28px] pb-[28px] pt-[26px]">
                <p className="font-inter text-[12px] font-bold uppercase tracking-[0.12em] text-[#2f6e59]">Monthly visibility report</p>
                <h2 className="mt-[8px] font-manrope text-[28px] font-medium tracking-[-0.03em] text-[#0f1a16]">What’s changing?</h2>
                <div className="mt-[16px] rounded-[10px] border border-[#dbe7e1] bg-[#f0f6f3] px-[14px] pb-[6px] pt-[10px]">
                  <p className="font-inter text-[14px] font-bold text-[#0f1a16]">Reporting overview</p>
                  {["Search & Maps", "AI visibility", "Social engagement"].map(t => <p key={t} className="mt-[6px] flex items-center gap-[8px] border-t border-[#dbe7e1] py-[7px] font-inter text-[14px] text-[#2f4a3e]"><span className="h-[5px] w-[5px] rounded-full bg-[#3d7a5e]" />{t}</p>)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="mx-auto w-full max-w-[1249px] pb-[56px] pt-[56px]">
        <h2 className="font-manrope text-[40px] font-medium tracking-[-0.04em] text-[#0f1a16]">What’s included</h2>
        <div className="mt-[28px] grid grid-cols-3 gap-[34px]">
          {included.map(([t, d]) => <div key={t} className="border-t border-[#c9d9d1] pt-[22px]">
              <h3 className="font-manrope text-[23px] font-medium leading-[28px] tracking-[-0.03em] text-[#0f1a16]">{t}</h3>
              <p className="mt-[10px] font-inter text-[16px] leading-[26px] text-[#4c5f56]">{d}</p>
            </div>)}
        </div>
      </section>

      <section className="w-full bg-gradient-to-b from-[#f7faf8] to-[#e3eee8]">
        <div className="mx-auto w-full max-w-[1249px] pb-[44px] pt-[56px]">
          <h2 className="font-manrope text-[40px] font-medium tracking-[-0.04em] text-[#0f1a16]">How it works</h2>
          <div className="mt-[28px] grid grid-cols-3 gap-[34px]">
            {steps.map(([t, d], i) => <div key={t} className="border-t border-[#c9d9d1] pt-[16px]">
                <p className="font-inter text-[12px] font-bold tracking-[0.1em] text-[#2f6e59]">0{i + 1}</p>
                <h3 className="mt-[4px] font-manrope text-[23px] font-medium tracking-[-0.03em] text-[#0f1a16]">{t}</h3>
                <p className="mt-[8px] font-inter text-[16px] leading-[26px] text-[#4c5f56]">{d}</p>
              </div>)}
          </div>
          <p className="mt-[40px] rounded-[8px] bg-[#edf3ef] px-[16px] py-[14px] font-inter text-[16px] text-[#4c5f56]"><b className="mr-[10px] text-[#2f4a3e]">What we track</b>Rankings, practice mentions, website activity and Instagram engagement.</p>
        </div>
      </section>
      <ServiceFaq slug="monthly-performance-reports" />
      <CtaCard />
      <SiteFooter />
    </div>;
}
export default function Page() {
  return (
    <>
      <div className="hidden lg:block"><PageDesktop /></div>
      <ServiceMobile slug="monthly-performance-reports" />
    </>
  );
}
