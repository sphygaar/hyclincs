import Link from "next/link";

export default function CtaCard() {
  return (
    <section className="mx-auto w-full max-w-[1249px] px-0 pb-[94px] pt-[52px]">
      <div className="flex flex-col items-center rounded-[18px] border border-[#203a2d] bg-[#14271f] px-[26px] pb-[40px] pt-[34px] text-center text-white">
        <h2 className="font-manrope text-[44px] font-medium tracking-[-0.04em]">See where your practice stands.</h2>
        <p className="mt-[8px] font-inter text-[17px]">Start with a free audit of how your practice appears on Google Search, Maps and AI platforms.</p>
        <div className="mt-[22px] flex gap-[10px]">
          <Link href="/free-audit" className="flex h-[44px] items-center rounded-full bg-white px-[18px] font-inter text-[15px] font-semibold text-[#0f1a16]">Free Audit</Link>
          <Link href="/contact" className="flex h-[44px] items-center rounded-full border border-[#668478] px-[16px] font-inter text-[14px] text-white">Get in touch</Link>
        </div>
      </div>
    </section>
  );
}
