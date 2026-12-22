"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import Modal from "@/components/Modal";
import { Icon } from "@/components/Icons";

const input = "h-[34px] w-full rounded-[6px] border border-[#d6e2dc] bg-white px-[10px] font-inter text-[12px] text-[#0f1a16] placeholder:text-[#8fa399] focus:border-[#3d7a5e] focus:outline-none";
const label = "mb-[4px] block font-inter text-[11px] font-semibold text-[#2f4a3e]";

function Field({ l, req, children }: { l: string; req?: boolean; children: React.ReactNode }) {
  return (<div><span className={label}>{l}{req && " *"}</span>{children}</div>);
}

export default function FreeAudit() {
  const [done, setDone] = useState(false);
  const router = useRouter();
  return (
    <div className="w-full bg-white">
      <div className="w-full bg-gradient-to-b from-[#8dbdaa] via-[#c4d9d4] to-white pb-[10px]">
        <div className="mx-auto max-w-[1441px]"><SiteNav /></div>
      </div>
      <main className="mx-auto flex w-full max-w-[1249px] items-start gap-[56px] pb-[90px] pt-[34px]">
        <div className="w-[520px] shrink-0 pt-[20px]">
          <p className="font-manrope text-[13px] font-bold uppercase tracking-[0.15em] text-[#3d7a5e]">Free visibility audit</p>
          <h1 className="mt-[10px] font-manrope text-[48px] font-medium leading-[48px] tracking-[-0.04em] text-[#0f1a16]">See where your practice stands <span className="text-[#3d7a5e]">on Google and AI.</span></h1>
          <p className="mt-[20px] font-inter text-[15px] leading-[24px] text-[#4c5f56]">Share your practice details and where we should send your report.</p>
          <p className="mt-[28px] border-b border-[#dbe7e1] pb-[16px] font-inter text-[13px] text-[#4c5f56]">Your report in 3 working days. No obligation.</p>
          <div className="mt-[18px] border-b border-[#dbe7e1] pb-[16px]">
            <h2 className="font-manrope text-[16px] font-semibold text-[#0f1a16]">What is a visibility audit?</h2>
            <p className="mt-[6px] font-inter text-[13px] leading-[20px] text-[#4c5f56]">A free report on where you stand on Google Maps, Google Search and AI compared with local competitors.</p>
          </div>
          <div className="mt-[18px]">
            <h2 className="font-manrope text-[16px] font-semibold text-[#0f1a16]">Is the audit really free?</h2>
            <p className="mt-[6px] font-inter text-[13px] leading-[20px] text-[#4c5f56]">Yes. The visibility audit is free, with no obligation. If you sign up through the Leixir Group or Dental Infinity, the marketing program is also free to you.</p>
          </div>
        </div>

        <form
          className="w-[640px] shrink-0 rounded-[16px] border border-[#dbe7e1] bg-white p-[28px] shadow-[0_12px_40px_rgba(15,26,22,0.08)]"
          onSubmit={(e) => { e.preventDefault(); setDone(true); }}
        >
          <h2 className="font-manrope text-[24px] font-semibold tracking-[-0.02em] text-[#0f1a16]">Request your free audit</h2>
          <p className="mt-[4px] font-inter text-[12px] text-[#4c5f56]">Share your practice details and where we should send your report.</p>
          <p className="mt-[18px] font-inter text-[10px] font-bold uppercase tracking-[0.18em] text-[#2f6e59]">Your practice</p>
          <div className="mt-[8px] grid grid-cols-1 gap-[12px]">
            <Field l="Practice name" req><input required className={input} placeholder="e.g. Parkside Dental" /></Field>
            <Field l="Website (if you have one)"><input className={input} placeholder="yourpractice.com" /></Field>
            <div className="grid grid-cols-2 gap-[12px]">
              <Field l="Town or city" req><input required className={input} placeholder="Enter town or city" /></Field>
              <Field l="State or county" req><input required className={input} placeholder="Enter state or county" /></Field>
              <Field l="Postal / Zip code" req><input required className={input} placeholder="Enter postal code" /></Field>
              <Field l="Country" req>
                <select required defaultValue="" className={input}>
                  <option value="" disabled>Choose a country</option>
                  <option>United States</option><option>United Kingdom</option><option>Canada</option><option>India</option><option>Australia</option><option>Other</option>
                </select>
              </Field>
            </div>
            <Field l="Treatments offered" req><textarea required rows={3} className={`${input} h-[70px] py-[8px]`} placeholder="e.g. Cleanings, implants, orthodontics, root canals. For groups, list services across all locations." /></Field>
          </div>
          <p className="mt-[18px] font-inter text-[10px] font-bold uppercase tracking-[0.18em] text-[#2f6e59]">Where to send your report</p>
          <div className="mt-[8px] grid grid-cols-2 gap-[12px]">
            <div className="col-span-2"><Field l="Your name" req><input required className={input} placeholder="Full name" /></Field></div>
            <Field l="Email" req><input required type="email" className={input} placeholder="you@yourpractice.com" /></Field>
            <Field l="Phone (optional)"><input type="tel" className={input} placeholder="Phone number" /></Field>
          </div>
          <label className="mt-[14px] flex items-center gap-[8px] font-inter text-[12px] text-[#2f4a3e]"><input type="checkbox" className="h-[13px] w-[13px] accent-[#2f6e59]" />I’d also like to book a call</label>
          <button type="submit" className="mt-[16px] flex h-[40px] w-full items-center justify-center gap-[8px] rounded-[8px] bg-[#0f1a16] font-inter text-[13px] font-semibold text-white">Get my free visibility audit <Icon name="arrow" className="h-[13px] w-[13px]" /></button>
          <p className="mt-[10px] font-inter text-[10px] text-[#6a7d73]">* Required fields · Free, with no obligation.</p>
        </form>
      </main>
      <SiteFooter />
      {done && (
        <Modal variant="audit" title="Audit request received." subtitle="Thanks for sharing your practice details. We’ll review your visibility on Google Search, Maps and AI."
          detail={{ title: "Look for your report in 3 working days", sub: "We’ll send it to the email address you provided." }}
          note="Check your email for any updates." onClose={() => { setDone(false); router.push("/"); }} />
      )}
    </div>
  );
}
