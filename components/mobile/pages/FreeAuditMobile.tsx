"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import MobileNav from "@/components/mobile/MobileNav";
import ConfirmSheet from "@/components/mobile/ConfirmSheet";
import { HEAD, MPage, MobileFooter } from "@/components/mobile/ui";

// The audit is currently offered in the USA only.
const COUNTRIES = ["United States"];
const inp = "mt-2 min-h-[52px] w-full rounded-[14px] border border-[#bad2c3] bg-white px-4 text-[16px] text-[#0f1a16] outline-none placeholder:text-[#6a7f74] focus:border-[#5eaf8e]";

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="mt-4 block">
      <span className="text-[14px] font-semibold text-[#0f1a16]">{label}{required ? " *" : ""}</span>
      {children}
    </label>
  );
}

export default function FreeAuditMobile() {
  const router = useRouter();
  const [done, setDone] = useState(false);
  const [f, setF] = useState({ practice: "", website: "", city: "", state: "", postal: "", country: "United States", services: "", fullName: "", email: "", phone: "", bookCall: false });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  const info = (t: string, d: string) => (
    <div className="mt-[10px] rounded-[18px] bg-white/[.14] p-4">
      <div className="font-manrope text-[17px] font-bold">{t}</div>
      <p className="m-0 mt-1 text-[14px] leading-[1.5] text-[#e6f1ea]">{d}</p>
    </div>
  );
  return (
    <MPage>
      <section className="relative flex flex-col gap-[18px] bg-[linear-gradient(180deg,#c6dcd1_0%,#7db39b_20%,#3d7c62_62%,#4f9a7b_100%)] px-5 pb-11 pt-[104px] text-white">
        <MobileNav />
        <div className="self-start rounded-[14px] bg-[#0f1a16]/50 px-[14px] py-2 text-[11px] font-semibold uppercase tracking-[.12em]">Free visibility audit</div>
        <h1 className={`m-0 ${HEAD} text-[38px] leading-[1.06] text-white`}>See where your practice stands on Google and AI.</h1>
        <p className="m-0 text-[17px] leading-[1.5]">Your report in 3 working days. No obligation.</p>
        <div>
          {info("What is a visibility audit?", "A free report on where you stand on Google Maps, Google Search and AI compared with local competitors.")}
          {info("Is the audit really free?", "Yes. The visibility audit is free, with no obligation. If you sign up through the Leixir Group, the marketing program is also free to you.")}
        </div>
      </section>

      <section className="bg-white px-5 pb-10 pt-7">
        <form
          noValidate={false}
          onSubmit={(e) => { e.preventDefault(); window.scrollTo(0, 0); setDone(true); }}
          className="rounded-[24px] border border-[#d5e5db] bg-white px-5 py-6 shadow-[0_12px_32px_rgba(20,43,34,.08)]"
        >
          <h2 className={`m-0 ${HEAD} text-[26px] leading-[1.15]`}>Request your free audit</h2>
          <p className="m-0 mt-2 text-[15px] leading-[1.55] text-[#4a6358]">Share your practice details and where we should send your report.</p>
          <div className="mt-[22px] text-[12px] font-bold tracking-[.14em] text-[#2f7a5c]">YOUR PRACTICE</div>
          <Field label="Practice name" required><input className={inp} name="practice" type="text" placeholder="e.g. Parkside Dental" value={f.practice} onChange={set("practice")} required /></Field>
          <Field label="Website (if you have one)"><input className={inp} name="website" type="text" placeholder="yourpractice.com" value={f.website} onChange={set("website")} /></Field>
          <Field label="Town or city" required><input className={inp} name="city" type="text" placeholder="Enter town or city" value={f.city} onChange={set("city")} required /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="State or county" required><input className={inp} name="state" type="text" placeholder="State or county" value={f.state} onChange={set("state")} required /></Field>
            <Field label="Postal / Zip code" required><input className={inp} name="postal" type="text" placeholder="Postal code" value={f.postal} onChange={set("postal")} required /></Field>
          </div>
          <Field label="Country" required>
            <select className={`${inp} appearance-none`} name="country" value={f.country} onChange={set("country")} required>
              {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Treatments offered" required><textarea className={`${inp} min-h-[96px] py-3`} name="services" placeholder="e.g. Cleanings, implants, orthodontics, root canals. For groups, list services across all locations." value={f.services} onChange={set("services")} required /></Field>
          <div className="mt-[26px] text-[12px] font-bold tracking-[.14em] text-[#2f7a5c]">WHERE TO SEND YOUR REPORT</div>
          <Field label="Your name" required><input className={inp} name="fullName" type="text" placeholder="Full name" value={f.fullName} onChange={set("fullName")} required /></Field>
          <Field label="Email" required><input className={inp} name="email" type="email" placeholder="you@yourpractice.com" value={f.email} onChange={set("email")} required /></Field>
          <Field label="Phone (optional)"><input className={inp} name="phone" type="tel" placeholder="Phone number" value={f.phone} onChange={set("phone")} /></Field>
          <label className="mt-[18px] flex min-h-[44px] items-center gap-3 text-[15px]">
            <input type="checkbox" name="bookCall" checked={f.bookCall} onChange={(e) => setF({ ...f, bookCall: e.target.checked })} className="h-6 w-6 flex-none accent-[#255948]" />
            I’d also like to book a call
          </label>
          <button type="submit" className="mt-[22px] flex min-h-[52px] w-full items-center justify-center rounded-[26px] bg-[#0f1a16] px-[26px] text-[16px] font-semibold text-white">Get my free visibility audit</button>
          <p className="m-0 mt-3 text-center text-[13px] text-[#4a6358]">* Required fields · Free, with no obligation.</p>
        </form>
      </section>
      <MobileFooter />
      {done && (
        <ConfirmSheet
          mail
          title="Audit request received."
          subtitle="Thanks for sharing your practice details."
          detailTitle="Look for your report in 3 working days"
          detailSub="We’ll send it to the email address you provided."
          note="We’ll review your visibility on Google Search, Maps and AI. Check your email for any updates."
          onClose={() => { setDone(false); router.push("/"); }}
        />
      )}
    </MPage>
  );
}
