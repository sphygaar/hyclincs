import LeixirMobile from "@/components/mobile/pages/LeixirMobile";
import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/Icons";
import LeixirDayPicker from "./LeixirDayPicker";
import HyClinicsButton from "@/components/hyclinics-button/HyClinicsButton";

export const metadata: Metadata = {
  title: "Leixir × HyClinics | Be the dentist patients find",
  description: "A year of HyClinics marketing at no extra cost for Leixir customers who meet the monthly lab spend requirement.",
};

const Eyebrow = ({ children, light, tone = "green" }: { children: React.ReactNode; light?: boolean; tone?: "green" | "purple" }) => (
  <p className={`flex items-center gap-[8px] font-inter text-[11px] font-bold uppercase tracking-[0.12em] ${light ? "text-[#bfe6d0]" : tone === "purple" ? "text-[#4a3a7a]" : "text-[#2f6e59]"}`}>
    <span className={`h-[6px] w-[6px] rounded-full ${light ? "bg-[#7fd1a6]" : tone === "purple" ? "bg-[#7a68b8]" : "bg-[#3d9a76]"}`} />{children}
  </p>
);
const H2 = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <h2 className={`font-manrope font-medium tracking-[-0.055em] ${className.includes("text-[") ? "" : "text-[46.11px] leading-[46px]"} ${className}`}>{children}</h2>
);

const goals: { icon: "pin" | "seo" | "ai" | "chat"; t: string; d: string }[] = [
  { icon: "pin", t: "Top 3 on Google Maps", d: "Help nearby patients find you when they compare dentists." },
  { icon: "seo", t: "Page 1 on Google Search", d: "Reach patients searching for the treatments you offer." },
  { icon: "ai", t: "Recommendations from AI", d: "Appear in answers when patients ask ChatGPT or Gemini for a local dentist." },
  { icon: "chat", t: "A familiar face on social media", d: "Stay in touch with patients on Instagram and Facebook." },
];
const steps = [
  ["See where you stand", "We compare how often you and nearby practices appear on Google Search, Maps and AI platforms."],
  ["Set your priorities", "In a 30-minute call, tell us which treatments to highlight and which patients you’d like to reach."],
  ["Update your listings", "We update your Google Business Profile, website and directory listings so patients and AI tools find the right details."],
  ["Approve your posts", "You review the first posts. Once you approve, we publish them and send your first visibility report."],
];
const stats = [["4", "Google posts and fresh photos"], ["10", "Instagram and Facebook posts"], ["2", "Videos for your social channels"], ["5", "Links from local websites"]];
const faqs = [
  ["Who can join?", "Leixir customers who maintain a qualifying monthly lab spend commitment can join. Your Leixir representative can confirm your eligibility."],
  ["How long does the program last?", "Your practice receives one year of marketing support, starting with your setup month."],
  ["Do I need a new website?", "We can improve your current website or build one if your practice needs it."],
  ["Will this change my lab work?", "No. Your restorations, turnaround times and lab service stay the same."],
  ["Who approves social posts?", "You do. Nothing goes live without your approval. Once approved, posts publish automatically on Instagram and Facebook."],
];

function LeixirPageDesktop() {
  return (
    <div className="w-full bg-white font-inter text-[#0f1a16]">
      {/* Header */}
      <header className="w-full bg-white">
        <div className="mx-auto flex h-[72px] w-full max-w-[1441px] items-center justify-between px-[96px]">
          <Link href="/" aria-label="HyClinics home" className="block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/leixir/l00.png" alt="HyClinics and Leixir Dental Laboratory Group" className="h-[37px] w-[257px]" />
          </Link>
          <nav className="flex items-center gap-[32px] text-[12px] font-medium">
            <a href="#program">The program</a>
            <a href="#how">How it works</a>
            <a href="#faqs">FAQs</a>
            <HyClinicsButton href="/book-a-call" variant="black">Request a call <Icon name="arrow" className="h-[13px] w-[13px]" /></HyClinicsButton>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative w-full overflow-hidden" style={{ background: "radial-gradient(ellipse 70% 85% at 25% 55%, #2f6e59 0%, #3f7f5c 35%, rgba(63,127,92,0) 100%), linear-gradient(100deg, #8daca1 0%, #42765f 22%, #3a7a5c 55%, #8fb6a6 85%, #c3d6cd 100%)" }}>
        <div className="relative mx-auto h-[554px] w-full max-w-[1441px]">
          <div className="absolute left-[96px] top-[96px] w-[520px] text-white">
            <Eyebrow light>Leixir customer program</Eyebrow>
            <h1 className="mt-[22px] font-manrope text-[74px] font-medium leading-[74px] tracking-[-0.054em]">Be the dentist patients find.</h1>
            <p className="mt-[26px] w-[430px] text-[15.75px] leading-[23px]">Get a year of marketing from HyClinics at no extra cost when you meet Leixir’s monthly lab spend requirement.</p>
            <div className="mt-[28px] flex items-center gap-[28px]">
              <HyClinicsButton href="/free-audit">Get your free audit <Icon name="arrow" className="h-[13px] w-[13px] rotate-45" /></HyClinicsButton>
              <Link href="/book-a-call" className="flex items-center gap-[10px] text-[13px] font-medium">Request a 30-minute call <Icon name="arrow" className="h-[13px] w-[13px]" /></Link>
            </div>
            <p className="mt-[18px] text-[11px]">Get results in three business days. No obligation.</p>
          </div>
          <div className="absolute right-[96px] top-[50px] h-[465px] w-[437px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/leixir/hero-arch.png" alt="Smiling dentist in green scrubs" className="h-full w-full" />
            <span className="absolute left-[56px] top-[364px] flex h-[52px] items-center text-[15px] font-normal text-[#0f1a16]">Dentist near me</span>
          </div>
        </div>
      </section>

      {/* Program */}
      <section id="program" className="mx-auto flex w-full max-w-[1441px] gap-[96px] px-[96px] pb-[50px] pt-[60px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/leixir/l03.png" alt="Hand holding a phone showing a map pin and the search 'Dentist near me'" className="h-[425px] w-[407px] shrink-0 rounded-[28px]" />
        <div className="min-w-0 flex-1">
          <Eyebrow>Your first 3 months</Eyebrow>
          <H2 className="mt-[16px] text-[43.2px] leading-[46px]">Where patients look.</H2>
          <p className="mt-[14px] text-[13.5px] text-[#496057]">HyClinics works toward four goals for your practice.</p>
          <ul className="mt-[20px]">
            {goals.map((g, i) => (
              <li key={g.t} className={`flex gap-[14px] py-[10px] ${i < goals.length - 1 ? "border-b border-[#dbe7e1]" : ""}`}>
                <Icon name={g.icon} className="mt-[2px] h-[20px] w-[20px] shrink-0 text-[#2f6e59]" />
                <div><h3 className="font-manrope text-[18px] font-medium tracking-[-0.05em]">{g.t}</h3><p className="mt-[3px] text-[13px] leading-[19px] text-[#496057]">{g.d}</p></div>
              </li>
            ))}
          </ul>
          <p className="mt-[12px] text-[11.25px] text-[#586c62]">Search rankings and AI recommendations can vary.</p>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="w-full bg-[#eff6f1]">
        <div className="mx-auto w-full max-w-[1441px] px-[96px] py-[58px]">
          <Eyebrow>How it works</Eyebrow>
          <H2 className="mt-[18px]">Your first month with HyClinics.</H2>
          <ol className="relative mt-[40px] grid grid-cols-4 gap-[28px]">
            <span className="absolute left-[16px] right-[16px] top-[16px] h-px bg-[#c5d8cd]" aria-hidden />
            {steps.map(([t, d], i) => (
              <li key={t} className="relative">
                <span className="relative flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#2f6e59] text-[12px] font-semibold text-white">0{i + 1}</span>
                <h3 className="mt-[18px] font-manrope text-[19.5px] font-medium tracking-[-0.045em]">{t}</h3>
                <p className="mt-[8px] text-[13px] leading-[19px] text-[#496057]">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Monthly */}
      <section className="relative w-full overflow-hidden text-white" style={{ background: "radial-gradient(ellipse 80% 100% at 70% 20%, #1f4e3a 0%, rgba(31,78,58,0) 70%), linear-gradient(100deg, #0d241c, #133127 60%, #1a4333)" }}>
        <div className="mx-auto w-full max-w-[1441px] px-[96px] py-[62px]">
          <Eyebrow light>Ongoing support</Eyebrow>
          <H2 className="mt-[18px]">What you get every month.</H2>
          <div className="mt-[34px] grid grid-cols-4 border-b border-[#2d5545] pb-[26px]">
            {stats.map(([n, l], i) => (
              <div key={l} className={`flex items-center gap-[14px] ${i ? "border-l border-[#2d5545] pl-[30px]" : ""}`}>
                <span className="font-manrope text-[65.34px] font-medium leading-[65.34px] tracking-[-0.04em] text-[#afebc9]">{n}</span>
                <span className="max-w-[120px] text-[14.25px] leading-[17px]">{l}</span>
              </div>
            ))}
          </div>
          <p className="mt-[20px] flex items-start gap-[14px] text-[13px] leading-[20px]"><Icon name="chart" className="mt-[2px] h-[18px] w-[18px] shrink-0 text-[#8ad9ad]" /><span>We also update treatment pages, write blog posts and track AI recommendations.<br />One monthly report shows how your practice is doing.</span></p>
        </div>
      </section>

      {/* Note from Leixir */}
      <section className="w-full bg-[#f1edf8]">
        <div className="mx-auto flex w-full max-w-[1441px] items-center gap-[72px] px-[96px] py-[52px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/leixir/l09.png" alt="Dentist and team member reviewing a tablet together" className="h-[300px] w-[412px] shrink-0 rounded-[28px] object-cover" />
          <div>
            <Eyebrow tone="purple">A note from Leixir</Eyebrow>
            <blockquote className="mt-[20px] max-w-[640px] font-manrope text-[27.75px] font-medium leading-[27.75px] tracking-[-0.044em] text-[#4a3a7a]">“Great dentistry only helps patients who can find you. We created this program with HyClinics so our customers can be just as strong online as they are in the chair.”</blockquote>
            <p className="mt-[24px] flex items-center gap-[12px] text-[13px] font-medium text-[#5e4081]"><span className="h-px w-[20px] bg-[#7a68b8]" />Leixir Dental Laboratory Group</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faqs" className="mx-auto flex w-full max-w-[1441px] gap-[100px] px-[96px] py-[70px]">
        <div className="w-[300px] shrink-0">
          <Eyebrow>FAQs</Eyebrow>
          <H2 className="mt-[18px] text-[43.7px] leading-[44px]">Questions from Leixir practices.</H2>
        </div>
        <div className="flex-1 border-t border-[#dbe7e1]">
          {faqs.map(([q, a]) => (
            <div key={q} className="border-b border-[#dbe7e1] py-[14px]">
              <h3 className="font-manrope text-[18px] font-medium tracking-[-0.045em]">{q}</h3>
              <p className="mt-[6px] text-[13px] leading-[19px] text-[#496057]">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Audit CTA */}
      <section className="w-full" style={{ background: "radial-gradient(ellipse 70% 80% at 25% 55%, #2f6e59 0%, rgba(47,110,89,0) 100%), linear-gradient(100deg, #79998c 0%, #3c6e53 25%, #3a7a5c 55%, #8fb6a6 85%, #c0d4cb 100%)" }}>
        <div className="mx-auto flex w-full max-w-[1441px] items-center justify-between px-[96px] py-[64px] text-white">
          <div className="w-[440px]">
            <Eyebrow light>Free visibility audit</Eyebrow>
            <h2 className="mt-[20px] font-manrope text-[61px] font-medium leading-[61px] tracking-[-0.045em]">How do patients find you today?</h2>
            <p className="mt-[24px] text-[16px] leading-[23px]">See how your practice appears on Google Search, Google Maps, ChatGPT and Gemini. Get results in three business days, with no obligation.</p>
            <HyClinicsButton href="/free-audit">Get your free audit <Icon name="arrow" className="h-[13px] w-[13px] rotate-45" /></HyClinicsButton>
          </div>
          <div className="w-[384px] rounded-[28px] bg-white p-[32px] text-[#0f1a16] shadow-[0_20px_50px_rgba(15,26,22,0.18)]">
            <div className="flex items-start justify-between">
              <span className="flex h-[40px] w-[40px] items-center justify-center rounded-[10px] bg-[#ede8f7] text-[#4a3a7a]"><Icon name="cal" className="h-[20px] w-[20px]" /></span>
              <span className="flex items-center gap-[6px] pt-[8px] text-[12px] font-medium text-[#624089]"><Icon name="clock" className="h-[13px] w-[13px]" />30 minutes</span>
            </div>
            <h3 className="mt-[22px] font-manrope text-[26px] font-medium tracking-[-0.054em]">Talk about your practice.</h3>
            <p className="mt-[8px] text-[14px] leading-[20px] text-[#496057]">Your Leixir representative can confirm eligibility and arrange a program call.</p>
            <LeixirDayPicker />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-[#0f1a16] text-white">
        <div className="mx-auto flex h-[125px] w-full max-w-[1441px] items-center justify-between px-[96px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/leixir/l11.png" alt="HyClinics and Leixir Dental Laboratory Group" className="h-[40px] w-[245px]" />
          <div className="flex items-center gap-[18px]">
            <div className="text-right"><p className="text-[10.5px] text-[#bad2c6]">Request your audit</p><p className="text-[13.5px] font-medium">hyclinics.com/audit</p></div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/leixir/l12.png" alt="QR code for hyclinics.com/audit" className="h-[70px] w-[70px] rounded-[6px]" />
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function LeixirPage() {
  return (
    <>
      <div className="hidden lg:block"><LeixirPageDesktop /></div>
      <LeixirMobile />
    </>
  );
}
