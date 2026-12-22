import type { Metadata } from "next";
import Link from "next/link";
import { NavPill } from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import { Icon } from "@/components/Icons";

export const metadata: Metadata = { title: "Get in touch | HyClinics" };

export default function Page() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative min-h-[100vh] w-full">
<div className="content-stretch flex flex-col items-start pb-[58px] pt-[21px] px-[96px] relative shrink-0 w-full" style={{
    backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1441 398' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(6.5 -28.8 -104.27 -10.46 656 288)'><stop stop-color='rgba(51,120,92,1)' offset='0.02'/><stop stop-color='rgba(87,147,111,1)' offset='0.43'/><stop stop-color='rgba(119,180,164,1)' offset='0.77'/><stop stop-color='rgba(158,199,188,1)' offset='0.88002'/><stop stop-color='rgba(196,217,212,1)' offset='0.99003'/></radialGradient></defs></svg>\")"
  }}>
        <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
          <NavPill />
        </div>
        <div className="content-stretch flex flex-col h-[257px] items-start pt-[50px] relative shrink-0 w-[1249px] self-center">
          <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
            <p className="[word-break:break-word] font-inter font-bold leading-[18px] not-italic relative shrink-0 text-[#d6ebdf] text-[24px] text-center tracking-[1.5px] uppercase whitespace-nowrap">
              Get in touch
            </p>
          </div>
          <div className="content-stretch flex flex-col h-[145px] items-center pt-[12px] relative shrink-0 w-[1249px]">
            <div className="[word-break:break-word] font-manrope font-medium leading-[0] relative shrink-0 text-[62px] text-[color:var(--color-text-secondary,white)] text-center whitespace-nowrap">
              <p className="leading-[50px] mb-0">Talk to the team</p>
              <p className="leading-[50px]">behind HyClinics.</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col h-[44px] items-center pt-[15px] relative shrink-0 w-[1249px]">
            <p className="[word-break:break-word] font-inter font-normal leading-[28.5px] not-italic relative shrink-0 text-[#eff6f1] text-[19px] text-center whitespace-nowrap">
              Tell us about your practice and what you’d like to improve.
            </p>
          </div>
        </div>
      </div><div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
        <div className="content-stretch flex flex-col items-start pb-[65px] pt-[51px] relative shrink-0 w-[1249px]">
          <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
            <p className="[word-break:break-word] font-manrope font-medium leading-[43.7px] relative shrink-0 text-[#142b22] text-[38px] text-center whitespace-nowrap">
              Ways to reach us
            </p>
          </div>
          <div className="content-stretch flex gap-[var(--spacing-4,16px)] h-[293px] items-start pt-[23px] relative shrink-0 w-full">
            <div className="bg-[#edf4ee] border border-[#bed6c9] border-solid content-stretch drop-shadow-[0px_5px_8px_#1c47330a] flex flex-[252.25_0_0] flex-col h-full items-start min-h-[229px] min-w-px px-[23px] py-[21px] relative rounded-[19px]">
              <div className="bg-[#fcfdfc] border border-[#cbded1] border-solid relative rounded-[10px] shrink-0 size-[38px]">
                <div className="absolute left-[6px] overflow-clip size-[24px] top-[6px]">
                  <div className="absolute inset-[10.42%_8.33%_9.38%_12.5%]">
                    <div className="absolute inset-[-3.9%_-3.95%]">
                      <Icon name="clock" className="absolute inset-0 block size-full text-[#2f6e59]" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col h-[47px] items-start pb-[7px] pt-[14px] relative shrink-0 w-[202px]">
                <Link href="/book-a-call" className="[word-break:break-word] block cursor-pointer font-manrope font-bold leading-[0] relative shrink-0 text-[#142b22] text-[22px] tracking-[-0.88px] whitespace-nowrap"><p className="leading-[25.3px]">Book a discovery call</p></Link>
              </div>
              <p className="[word-break:break-word] font-inter font-normal leading-[22.05px] not-italic relative shrink-0 text-[#4a6358] text-[15px] w-[252.25px]">
                A 30-minute conversation about your practice and where HyClinics can help.
              </p>
              <Link href="/book-a-call" className="content-stretch cursor-pointer flex flex-[1_0_0] flex-col items-start justify-end min-h-px relative">
                <div className="bg-white border border-[#dee7e0] border-solid content-stretch flex items-center justify-center min-h-[40px] px-[var(--spacing-4,16px)] py-[9px] relative rounded-[99px] shrink-0 w-[134.516px]">
                  <p className="[word-break:break-word] font-inter font-medium leading-[16.8px] not-italic relative shrink-0 text-[14px] text-[color:var(--color-action-primary-text,#073d35)] text-left whitespace-nowrap">
                    Book my call<svg width="11" height="11" viewBox="0 0 11 11" fill="none" className="ml-[4px] inline-block"><path d="M2 9l7-7M3.5 2H9v5.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </p>
                </div>
              </Link>
            </div>
            <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch drop-shadow-[0px_5px_8px_#1c47330a] flex flex-col h-full items-start min-h-[229px] px-[23px] py-[21px] relative rounded-[19px] shrink-0 max-lg:w-full">
              <div className="bg-[#fcfdfc] border border-[#d4e1d8] border-solid relative rounded-[10px] shrink-0 size-[38px]">
                <div className="absolute left-[5.75px] size-[24px] top-[6px]">
                  <Icon name="mail" className="absolute inset-0 block size-full text-[#2f6e59]" />
                </div>
              </div>
              <div className="content-stretch flex flex-col h-[47px] items-start pb-[7px] pt-[14px] relative shrink-0 w-[82px]">
                <p className="[word-break:break-word] font-manrope font-bold leading-[25.3px] relative shrink-0 text-[#142b22] text-[22px] tracking-[-0.88px] whitespace-nowrap">
                  Email us
                </p>
              </div>
              <p className="[word-break:break-word] font-inter font-normal leading-[22.05px] not-italic relative shrink-0 text-[#4a6358] text-[15px] w-[252.25px]">
                Ask about our services, working together, or getting started.
              </p>
              <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-end min-h-px relative">
                <div className="content-stretch flex flex-col items-start pt-[15px] relative shrink-0">
                  <a href="mailto:hello@hyclinics.example" className="[word-break:break-word] font-inter font-bold leading-[22.05px] not-italic relative shrink-0 text-[15px] text-[color:var(--seafoam,#5eaf8e)] whitespace-nowrap">
                    hello@hyclinics.example
                  </a>
                </div>
              </div>
            </div>
            <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch drop-shadow-[0px_5px_8px_#1c47330a] flex flex-[252.25_0_0] flex-col h-full items-start min-h-[229px] min-w-px px-[23px] py-[21px] relative rounded-[19px]">
              <div className="bg-[#fcfdfc] border border-[#d4e1d8] border-solid relative rounded-[10px] shrink-0 size-[38px]">
                <div className="absolute left-[8.5px] size-[20px] top-[8px]">
                  <Icon name="insta" className="absolute inset-0 block size-full text-[#2f6e59]" />
                </div>
              </div>
              <div className="content-stretch flex flex-col h-[47px] items-start pb-[7px] pt-[14px] relative shrink-0 w-[102px]">
                <p className="[word-break:break-word] font-manrope font-bold leading-[25.3px] relative shrink-0 text-[22px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.88px] whitespace-nowrap">
                  Instagram
                </p>
              </div>
              <p className="[word-break:break-word] font-inter font-normal leading-[22.05px] not-italic relative shrink-0 text-[#4a6358] text-[15px] w-[252.25px]">
                See dental marketing examples and get to know the team.
              </p>
              <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-end min-h-px relative">
                <div className="content-stretch flex flex-col items-start pt-[15px] relative shrink-0">
                  <a href="https://www.instagram.com/hyclinics/" target="_blank" rel="noreferrer" className="[word-break:break-word] font-inter font-bold leading-[22.05px] not-italic relative shrink-0 text-[15px] text-[color:var(--seafoam,#5eaf8e)] whitespace-nowrap">
                    Instagram profile<svg width="11" height="11" viewBox="0 0 11 11" fill="none" className="ml-[4px] inline-block"><path d="M2 9l7-7M3.5 2H9v5.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </a>
                </div>
              </div>
            </div>
            <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch drop-shadow-[0px_5px_8px_#1c47330a] flex flex-col h-full items-start min-h-[229px] px-[23px] py-[21px] relative rounded-[19px] shrink-0 max-lg:w-full">
              <div className="bg-[#fcfdfc] border border-[#d4e1d8] border-solid relative rounded-[10px] shrink-0 size-[38px]">
                <div className="absolute left-[5.25px] size-[26px] top-[5px]">
                  <Icon name="fb" className="absolute inset-0 block size-full text-[#2f6e59]" />
                </div>
              </div>
              <div className="content-stretch flex flex-col h-[47px] items-start pb-[7px] pt-[14px] relative shrink-0 w-[96px]">
                <p className="[word-break:break-word] font-manrope font-bold leading-[25.3px] relative shrink-0 text-[22px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.88px] whitespace-nowrap">
                  Facebook
                </p>
              </div>
              <p className="[word-break:break-word] font-inter font-normal leading-[22.05px] not-italic relative shrink-0 text-[#4a6358] text-[15px] w-[252.25px]">
                Follow HyClinics for updates and dental marketing tips.
              </p>
              <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-end min-h-px relative">
                <div className="content-stretch flex flex-col items-start pt-[15px] relative shrink-0">
                  <a href="http://facebook.com/people/HyClinics/61595463295738/" target="_blank" rel="noreferrer" className="[word-break:break-word] font-inter font-bold leading-[22.05px] not-italic relative shrink-0 text-[15px] text-[color:var(--seafoam,#5eaf8e)] whitespace-nowrap">
                    Facebook page<svg width="11" height="11" viewBox="0 0 11 11" fill="none" className="ml-[4px] inline-block"><path d="M2 9l7-7M3.5 2H9v5.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div><div className="bg-white content-stretch flex flex-col items-center pb-[72px] pt-[52px] relative shrink-0 w-full">
        <div className="bg-[#14271f] border border-[#203a2d] border-solid content-stretch flex flex-col items-start max-w-[1249px] pb-[44px] pt-[39px] px-[26px] relative rounded-[18px] shrink-0 w-[1249px]">
          <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
            <p className="[word-break:break-word] font-manrope font-medium leading-[51px] relative shrink-0 text-[44px] text-[color:var(--color-text-secondary,white)] text-center tracking-[-1.672px] whitespace-nowrap">
              See where your practice stands.
            </p>
          </div>
          <div className="content-stretch flex flex-col h-[35px] items-center pt-[9px] relative shrink-0 w-[1195px]">
            <p className="[word-break:break-word] font-inter font-normal leading-[26px] not-italic relative shrink-0 text-[#e5f0e9] text-[17px] text-center whitespace-nowrap">
              Start with a free audit of how your practice appears on Google Search, Maps and AI platforms.
            </p>
          </div>
          <div className="content-stretch flex gap-[9px] h-[63px] items-start justify-center pt-[20px] relative shrink-0 w-[1195px]">
            <Link href="/free-audit" className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[var(--color-action-secondary-stroke,white)] border-solid content-stretch cursor-pointer flex h-full items-center justify-center px-[17px] py-[10px] relative rounded-[40px] shrink-0">
              <p className="[word-break:break-word] font-inter font-bold leading-[21px] not-italic relative shrink-0 text-[#214d39] text-[15px] text-center whitespace-nowrap">
                Free Audit
              </p>
            </Link>
            <Link href="/contact" className="border border-[#668478] border-solid content-stretch flex h-full items-center justify-center min-h-[40px] px-[15px] py-[var(--spacing-2,8px)] relative rounded-[32px] shrink-0">
              <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#f8fcf9] text-[13px] whitespace-nowrap">
                Get in touch
              </p>
            </Link>
          </div>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
