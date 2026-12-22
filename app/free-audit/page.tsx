"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { NavPill } from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import Modal from "@/components/Modal";
import { Icon } from "@/components/Icons";

const imgHyClinicsHome = "/assets/54a05553b49a26cd.svg";
const COUNTRIES = ["United States", "Canada", "United Kingdom", "Ireland", "Australia", "New Zealand", "India", "United Arab Emirates", "Other"];

export default function FreeAudit() {
  const router = useRouter();
  const [done, setDone] = useState(false);
  const [f, setF] = useState({ practice: "", website: "", city: "", state: "", postal: "", country: "", services: "", fullName: "", email: "", phone: "", bookCall: false });
  const submit = () => {
    const form = document.getElementById("audit-form") as HTMLElement | null;
    const fields = Array.from(form?.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("input, select, textarea") ?? []);
    for (const el of fields) {
      if (!el.checkValidity()) { el.reportValidity(); return; }
    }
    window.scrollTo(0, 0);
    setDone(true);
  };
  return (
    <div id="audit-form" className="bg-white content-stretch flex flex-col items-start relative min-h-[100vh] w-full">
<div className="content-stretch flex flex-col h-[140px] items-start pt-[21px] px-[96px] relative shrink-0 w-full" style={{
    backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1441 140' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(6.5 -10.131 -104.27 -3.6792 656 101.31)'><stop stop-color='rgba(51,120,92,1)' offset='0.02'/><stop stop-color='rgba(87,147,111,1)' offset='0.43'/><stop stop-color='rgba(119,180,164,1)' offset='0.77'/><stop stop-color='rgba(158,199,188,1)' offset='0.88002'/><stop stop-color='rgba(196,217,212,1)' offset='0.99003'/></radialGradient></defs></svg>\")"
  }}>
        <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
          <NavPill />
        </div>
        <div className="content-stretch flex flex-col h-[36px] items-start pt-[var(--spacing-4,16px)] relative shrink-0 w-[1249px]" />
      </div><div className="bg-white content-stretch flex flex-col items-center pb-[64px] pt-[34px] relative shrink-0 w-full">
        <div className="gap-x-[41px] gap-y-[41px] grid grid-cols-[__476px_732px] grid-rows-[_935px] relative shrink-0 w-[1249px]">
          <div className="col-1 content-stretch flex flex-col h-[586.203px] items-start justify-self-stretch pr-[20px] py-[var(--spacing-8,32px)] relative row-1 self-start shrink-0">
            <div className="h-[34px] relative shrink-0 w-full">
              <div className="absolute content-stretch flex h-[34px] items-start left-0 px-0 py-[7px] rounded-[99px] top-0">
                <p className="[word-break:break-word] font-inter font-bold leading-[18px] not-italic relative shrink-0 text-[24px] text-[color:var(--seafoam,#5eaf8e)] tracking-[1.44px] uppercase whitespace-nowrap">
                  Free visibility audit
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[var(--spacing-4,16px)] relative shrink-0 w-full">
              <p className="[word-break:break-word] font-manrope font-bold leading-[0] relative shrink-0 text-[#152b23] text-[55px] w-[456px]">
                <span className="leading-[50px]">{`See where your practice stands on `}</span>
                <span className="leading-[50px] text-[#2c6a53]">Google and AI.</span>
              </p>
            </div>
            <div className="content-stretch flex flex-col h-[43px] items-start max-w-[405px] pt-[14px] relative shrink-0 w-[405px]">
              <p className="[word-break:break-word] font-inter font-normal leading-[28.5px] not-italic relative shrink-0 text-[#405d50] text-[19px] whitespace-nowrap">
                Your report in 3 working days. No obligation.
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[30px] relative shrink-0 w-full">
              <div className="border-[#d7e8dc] border-solid border-t content-stretch flex flex-col items-start pt-[18px] relative shrink-0 w-full">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                  <p className="[word-break:break-word] font-manrope font-bold leading-[0] relative shrink-0 text-[#152b23] text-[21px] tracking-[-0.42px] whitespace-nowrap">
                    <span className="leading-[24.15px]">What is a visibility audi</span>
                    <span className="leading-[24.15px]">t</span>
                    <span className="leading-[24.15px]">?</span>
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[6px] relative shrink-0 w-[456px]">
                  <p className="[word-break:break-word] font-inter font-normal leading-[22.5px] not-italic relative shrink-0 text-[#4d6559] text-[15px] w-[456px]">
                    A free report on where you stand on Google Maps, Google Search and AI compared with local competitors.
                  </p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[19px] relative shrink-0 w-full">
              <div className="border-[#d7e8dc] border-solid border-t content-stretch flex flex-col items-start pt-[18px] relative shrink-0 w-full">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                  <p className="[word-break:break-word] font-manrope font-bold leading-[0] relative shrink-0 text-[#152b23] text-[21px] tracking-[-0.42px] whitespace-nowrap">
                    <span className="leading-[24.15px]">Is the audit real</span>
                    <span className="leading-[24.15px]">l</span>
                    <span className="leading-[24.15px]">y free?</span>
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[6px] relative shrink-0 w-[456px]">
                  <p className="[word-break:break-word] font-inter font-normal leading-[22.5px] not-italic relative shrink-0 text-[#4d6559] text-[15px] w-[456px]">
                    Yes. The visibility audit is free, with no obligation. If you sign up through the Leixir Group or Dental Infinity, the marketing program is also free to you.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dbe8df] border-solid col-2 content-stretch drop-shadow-[0px_13px_17px_#18402e12] flex flex-col gap-[6px] h-[981px] items-start justify-self-stretch pb-[25px] pt-[26px] px-[31px] relative rounded-[23px] row-1 self-start shrink-0">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
              <p className="[word-break:break-word] font-manrope font-bold leading-[34.5px] relative shrink-0 text-[#152b23] text-[30px] whitespace-nowrap">
                Request your free audit
              </p>
            </div>
            <div className="content-stretch flex flex-col h-[25px] items-start pt-[4px] relative shrink-0 w-[668px]">
              <p className="[word-break:break-word] font-inter font-normal leading-[21px] not-italic relative shrink-0 text-[#4d6559] text-[14px] whitespace-nowrap">
                Share your practice details and where we should send your report.
              </p>
            </div>
            <div className="content-stretch flex flex-col h-[43px] items-start pt-[22px] relative shrink-0 w-[668px]">
              <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#4d6559] text-[14px] tracking-[1.68px] uppercase whitespace-nowrap">
                <span className="leading-[21px]">Your pra</span>
                <span className="leading-[21px]">c</span>
                <span className="leading-[21px]">tice</span>
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[9px] relative shrink-0 w-full">
              <div className="gap-x-[15px] gap-y-[16px] grid grid-cols-[__326.50px_326.50px] grid-rows-[_____69px_69px_69px_69px_95px] relative shrink-0 w-full">
                <div className="col-[1/span_2] content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#152b23] text-[14px] whitespace-nowrap">
                      <span className="leading-[21px]">{`Practice name `}</span>
                      <span className="leading-[21px] text-[#265c48]">*</span>
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[5px] relative shrink-0 w-full">
                    <input className="bg-[#fafcfb] border border-[#cdded2] border-solid rounded-[9px] px-[12px] py-[9px] h-[43px] w-full font-inter text-[14px] leading-[21px] text-[#152b23] placeholder:text-[#61796d] outline-none focus:border-[#5eaf8e]" type="text" name="practice" placeholder="e.g. Parkside Dental" value={f.practice} onChange={(e) => setF({ ...f, practice: e.target.value })} required />
                  </div>
                </div>
                <div className="col-[1/span_2] content-stretch flex flex-col items-start justify-self-stretch relative row-2 self-stretch shrink-0">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#152b23] text-[0px] whitespace-nowrap">
                      <span className="leading-[21px] text-[14px]">{`Website `}</span>
                      <span className="font-inter font-normal leading-[21px] text-[#586f63] text-[14px]">(if you have one)</span>
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[5px] relative shrink-0 w-full">
                    <input className="bg-[#fafcfb] border border-[#cdded2] border-solid rounded-[9px] px-[12px] py-[9px] h-[43px] w-full font-inter text-[14px] leading-[21px] text-[#152b23] placeholder:text-[#61796d] outline-none focus:border-[#5eaf8e]" type="text" name="website" placeholder="yourpractice.com" value={f.website} onChange={(e) => setF({ ...f, website: e.target.value })} />
                  </div>
                </div>
                <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch relative row-3 self-stretch shrink-0">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#152b23] text-[14px] whitespace-nowrap">
                      <span className="leading-[21px]">{`Town or city `}</span>
                      <span className="leading-[21px] text-[#265c48]">*</span>
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[5px] relative shrink-0 w-full">
                    <input className="bg-[#fafcfb] border border-[#cdded2] border-solid rounded-[9px] px-[12px] py-[9px] h-[43px] w-full font-inter text-[14px] leading-[21px] text-[#152b23] placeholder:text-[#61796d] outline-none focus:border-[#5eaf8e]" type="text" name="city" placeholder="Enter town or city" value={f.city} onChange={(e) => setF({ ...f, city: e.target.value })} required />
                  </div>
                </div>
                <div className="col-2 content-stretch flex flex-col items-start justify-self-stretch relative row-3 self-stretch shrink-0">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#152b23] text-[14px] whitespace-nowrap">
                      <span className="leading-[21px]">{`State or county `}</span>
                      <span className="leading-[21px] text-[#265c48]">*</span>
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[5px] relative shrink-0 w-full">
                    <input className="bg-[#fafcfb] border border-[#cdded2] border-solid rounded-[9px] px-[12px] py-[9px] h-[43px] w-full font-inter text-[14px] leading-[21px] text-[#152b23] placeholder:text-[#61796d] outline-none focus:border-[#5eaf8e]" type="text" name="state" placeholder="Enter state or county" value={f.state} onChange={(e) => setF({ ...f, state: e.target.value })} required />
                  </div>
                </div>
                <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch relative row-4 self-stretch shrink-0">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#152b23] text-[14px] whitespace-nowrap">
                      <span className="leading-[21px]">{`Postal / Zip code `}</span>
                      <span className="leading-[21px] text-[#265c48]">*</span>
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[5px] relative shrink-0 w-full">
                    <input className="bg-[#fafcfb] border border-[#cdded2] border-solid rounded-[9px] px-[12px] py-[9px] h-[43px] w-full font-inter text-[14px] leading-[21px] text-[#152b23] placeholder:text-[#61796d] outline-none focus:border-[#5eaf8e]" type="text" name="postal" placeholder="Enter postal code" value={f.postal} onChange={(e) => setF({ ...f, postal: e.target.value })} required />
                  </div>
                </div>
                <div className="col-2 content-stretch flex flex-col items-start justify-self-stretch relative row-4 self-stretch shrink-0">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#152b23] text-[14px] whitespace-nowrap">
                      <span className="leading-[21px]">{`Country `}</span>
                      <span className="leading-[21px] text-[#265c48]">*</span>
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[5px] relative shrink-0 w-full">
                    <div className="relative w-full"><select className="bg-[#fafcfb] border border-[#cdded2] border-solid rounded-[9px] px-[12px] py-[9px] h-[43px] w-full font-inter text-[14px] leading-[21px] text-[#152b23] placeholder:text-[#61796d] outline-none focus:border-[#5eaf8e] appearance-none pr-[32px]" name="country" value={f.country} onChange={(e) => setF({ ...f, country: e.target.value })} required><option value="">Choose a country</option>{COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}</select><Icon name="chevR" className="pointer-events-none absolute right-[12px] top-1/2 h-[14px] w-[14px] -translate-y-1/2 rotate-90 text-[#586f63]" /></div>
                  </div>
                </div>
                <div className="col-[1/span_2] content-stretch flex flex-col items-start justify-self-stretch relative row-5 self-stretch shrink-0">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#152b23] text-[14px] whitespace-nowrap">
                      <span className="leading-[21px]">{`Treatments offered `}</span>
                      <span className="leading-[21px] text-[#265c48]">*</span>
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[5px] relative shrink-0 w-full">
                    <textarea className="bg-[#fafcfb] border border-[#cdded2] border-solid rounded-[9px] px-[12px] py-[9px] h-[84px] resize-none w-full font-inter text-[14px] leading-[21px] text-[#152b23] placeholder:text-[#61796d] outline-none focus:border-[#5eaf8e]" name="services" placeholder="e.g. Cleanings, implants, orthodontics, root canals. For groups, list services across all locations." value={f.services} onChange={(e) => setF({ ...f, services: e.target.value })} required />
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[20px] relative shrink-0 w-full">
              <div className="border-[#e0ebe3] border-solid border-t content-stretch flex flex-col items-start relative shrink-0 w-full">
                <div className="content-stretch flex flex-col h-[33px] items-start pt-[15px] relative shrink-0 w-[668px]">
                  <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#2a5946] text-[12px] tracking-[1.44px] uppercase whitespace-nowrap">
                    <span className="leading-[18px]">Where to se</span>
                    <span className="leading-[18px]">n</span>
                    <span className="leading-[18px]">d your report</span>
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[9px] relative shrink-0 w-full">
                  <div className="gap-x-[15px] gap-y-[16px] grid grid-cols-[__326.50px_326.50px] grid-rows-[__69px_69px] relative shrink-0 w-full">
                    <div className="col-[1/span_2] content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#152b23] text-[14px] whitespace-nowrap">
                          <span className="leading-[21px]">{`Your name `}</span>
                          <span className="leading-[21px] text-[#265c48]">*</span>
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-start pt-[5px] relative shrink-0 w-full">
                        <input className="bg-[#fafcfb] border border-[#cdded2] border-solid rounded-[9px] px-[12px] py-[9px] h-[43px] w-full font-inter text-[14px] leading-[21px] text-[#152b23] placeholder:text-[#61796d] outline-none focus:border-[#5eaf8e]" type="text" name="fullName" placeholder="Full name" value={f.fullName} onChange={(e) => setF({ ...f, fullName: e.target.value })} required />
                      </div>
                    </div>
                    <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch relative row-2 self-stretch shrink-0">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#152b23] text-[14px] whitespace-nowrap">
                          <span className="leading-[21px]">{`Email `}</span>
                          <span className="leading-[21px] text-[#265c48]">*</span>
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-start pt-[5px] relative shrink-0 w-full">
                        <input className="bg-[#fafcfb] border border-[#cdded2] border-solid rounded-[9px] px-[12px] py-[9px] h-[43px] w-full font-inter text-[14px] leading-[21px] text-[#152b23] placeholder:text-[#61796d] outline-none focus:border-[#5eaf8e]" type="email" name="email" placeholder="you@yourpractice.com" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} required />
                      </div>
                    </div>
                    <div className="col-2 content-stretch flex flex-col items-start justify-self-stretch relative row-2 self-stretch shrink-0">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#152b23] text-[0px] whitespace-nowrap">
                          <span className="leading-[21px] text-[14px]">{`Phone `}</span>
                          <span className="font-inter font-normal leading-[21px] text-[#586f63] text-[14px]">(optional)</span>
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-start pt-[5px] relative shrink-0 w-full">
                        <input className="bg-[#fafcfb] border border-[#cdded2] border-solid rounded-[9px] px-[12px] py-[9px] h-[43px] w-full font-inter text-[14px] leading-[21px] text-[#152b23] placeholder:text-[#61796d] outline-none focus:border-[#5eaf8e]" type="tel" name="phone" placeholder="Phone number" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[9px] h-[37px] items-center pt-[var(--spacing-4,16px)] relative shrink-0 w-[668px]">
              <input type="checkbox" name="bookCall" checked={f.bookCall} onChange={(e) => setF({ ...f, bookCall: e.target.checked })} className="size-[17px] shrink-0 cursor-pointer rounded-[4px] border border-[#a6c5b4] accent-[#2c6a53]" />
              <p className="[word-break:break-word] font-inter font-[650] leading-[21px] not-italic relative shrink-0 text-[#152b23] text-[14px] whitespace-nowrap">
                I’d also like to book a call
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[18px] relative shrink-0 w-full">
              <div role="button" tabIndex={0} onClick={submit} onKeyDown={(e) => { if (e.key === "Enter") submit(); }} className="cursor-pointer bg-[var(--hyclinics-forest,#0f1a16)] content-stretch flex gap-[10px] h-[48px] items-center justify-center min-h-[48px] px-[19px] py-[11px] relative rounded-[99px] shrink-0 w-full">
                <span className="[word-break:break-word] block cursor-pointer font-inter font-medium leading-[0] not-italic relative shrink-0 text-[15px] text-[color:var(--color-text-secondary,white)] whitespace-nowrap">
                  <p className="leading-[22.5px]">Get my free visibility audit</p>
                </span>
                <div className="content-stretch flex flex-col items-start relative shrink-0">
                  <p className="[word-break:break-word] font-inter font-bold leading-[22.5px] not-italic relative shrink-0 text-[15px] text-[color:var(--color-text-secondary,white)] whitespace-nowrap">
                   <svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="ml-[6px] inline-block align-[-2px]"><path d="M2 6.5h9M7 2.5l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col h-[31px] items-start pt-[11px] relative shrink-0 w-[668px]">
              <p className="[word-break:break-word] font-inter font-normal leading-[19.5px] not-italic relative shrink-0 text-[#526c5e] text-[13px] whitespace-nowrap">
                * Required fields · Free, with no obligation.
              </p>
            </div>
          </div>
        </div>
      </div>
      <SiteFooter />
      {done && (
        <Modal
          variant="audit"
          title="Audit request received."
          subtitle="Thanks for sharing your practice details. We’ll review your visibility on Google Search, Maps and AI."
          detail={{ title: "Look for your report in 3 working days", sub: "We’ll send it to the email address you provided." }}
          note="Check your email for any updates."
          onClose={() => { setDone(false); router.push("/"); }}
        />
      )}
    </div>
  );
}
