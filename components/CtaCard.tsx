import Link from "next/link";
import HyClinicsButton from "@/components/hyclinics-button/HyClinicsButton";

export default function CtaCard() {
  return (
    <section className="mx-auto w-full max-w-[1249px] px-0 pb-[94px] pt-[52px]">
      <div className="flex flex-col items-center rounded-[18px] border border-[#203a2d] bg-[#14271f] px-[26px] pb-[40px] pt-[34px] text-center text-white">
        <h2 className="font-manrope text-[44px] font-medium tracking-[-0.04em]">See where your practice stands.</h2>
        <p className="mt-[8px] font-inter text-[17px]">Start with a free audit of how your practice appears on Google Search, Maps and AI platforms.</p>
        <div className="mt-[22px] flex gap-[10px]">
          <HyClinicsButton href="/free-audit" surface="dark">Free Audit</HyClinicsButton>
          <HyClinicsButton href="/contact" variant="secondary" surface="dark">Get in touch</HyClinicsButton>
        </div>
      </div>
    </section>
  );
}
