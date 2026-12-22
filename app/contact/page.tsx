import Link from "next/link";
import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import CtaCard from "@/components/CtaCard";
import { Icon, iconPaths } from "@/components/Icons";

export const metadata: Metadata = { title: "Get in touch | HyClinics" };

const ways: { icon: keyof typeof iconPaths; title: string; text: string; cta: string; href: string; ext?: boolean }[] = [
  { icon: "seo", title: "Book a discovery call", text: "A 30-minute conversation about your practice and where HyClinics can help.", cta: "Book my call ↗", href: "/book-a-call" },
  { icon: "mail", title: "Email us", text: "Ask about our services, working together, or getting started.", cta: "hello@hyclinics.example", href: "mailto:hello@hyclinics.example" },
  { icon: "insta", title: "Instagram", text: "See dental marketing examples and get to know the team.", cta: "Instagram profile ↗", href: "https://www.instagram.com/hyclinics/", ext: true },
  { icon: "fb", title: "Facebook", text: "Follow HyClinics for updates and dental marketing tips.", cta: "Facebook page ↗", href: "http://facebook.com/people/HyClinics/61595463295738/", ext: true },
];

export default function Page() {
  return (
    <div className="w-full bg-white">
      <header className="hy-hero w-full">
        <div className="mx-auto w-full max-w-[1441px] pb-[60px]">
          <SiteNav />
          <div className="mt-[56px] flex flex-col items-center text-center text-white">
            <p className="font-manrope text-[13px] font-bold uppercase tracking-[0.15em] text-[#d5eadf]">Get in touch</p>
            <h1 className="mt-[10px] font-manrope text-[56px] font-medium leading-[56px] tracking-[-0.04em]">Talk to the team<br />behind HyClinics.</h1>
            <p className="mt-[22px] font-inter text-[17px]">Tell us about your practice and what you’d like to improve.</p>
          </div>
        </div>
      </header>
      <section className="mx-auto w-full max-w-[1249px] pt-[56px]">
        <h2 className="text-center font-manrope text-[32px] font-medium tracking-[-0.03em] text-[#0f1a16]">Ways to reach us</h2>
        <div className="mt-[36px] grid grid-cols-4 gap-[16px]">
          {ways.map((w) => (
            <div key={w.title} className="flex min-h-[210px] flex-col rounded-[14px] border border-[#dbe7e1] bg-gradient-to-br from-[#e6f0ec] to-white p-[22px]">
              <span className="flex h-[34px] w-[34px] items-center justify-center rounded-[8px] border border-[#cfe0d8] bg-white text-[#2f6e59]"><Icon name={w.icon} className="h-[16px] w-[16px]" /></span>
              <h3 className="mt-[16px] font-manrope text-[19px] font-semibold text-[#0f1a16]">{w.title}</h3>
              <p className="mt-[8px] font-inter text-[14px] leading-[21px] text-[#4c5f56]">{w.text}</p>
              {w.ext ? (
                <a href={w.href} target="_blank" rel="noreferrer" className="mt-auto pt-[14px] font-inter text-[14px] font-semibold text-[#2f6e59]">{w.cta}</a>
              ) : (
                <Link href={w.href} className="mt-auto pt-[14px] font-inter text-[14px] font-semibold text-[#2f6e59]">{w.cta}</Link>
              )}
            </div>
          ))}
        </div>
      </section>
      <div className="pt-[40px]"><CtaCard /></div>
      <SiteFooter />
    </div>
  );
}
