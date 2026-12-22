import ServiceFaq from "@/components/ServiceFaq";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { NavPill } from "@/components/SiteNav";
/*fullbleed*/
const imgHyClinicsHome = "/assets/54a05553b49a26cd.svg";
type ButtonProps = {
  className?: string;
  label?: string;
  state?: "Default";
  type?: "Primary" | "Secondary";
};
function Button({
  className,
  label = "Button",
  state = "Default",
  type = "Primary"
}: ButtonProps) {
  const isSecondaryAndDefault = type === "Secondary" && state === "Default";
  return <div className={className || `content-stretch cursor-pointer flex h-[48px] items-center justify-center min-w-[112px] px-[24px] relative rounded-[999px] ${isSecondaryAndDefault ? "border border-[var(--hyclinics-sage,#c1d5cc)] border-solid" : "bg-[var(--hyclinics-white,white)]"}`} id={isSecondaryAndDefault ? "node-64_3071" : "node-64_3065"}>
      {type === "Primary" && state === "Default" && <p className="[word-break:break-word] font-inter font-medium leading-[normal] not-italic relative shrink-0 text-[15px] text-[color:var(--hyclinics-forest,#0f1a16)] whitespace-nowrap" data-node-id="64:3066">
          {label}
        </p>}
      {isSecondaryAndDefault && <p className="[word-break:break-word] font-inter font-medium leading-[normal] not-italic relative shrink-0 text-[15px] text-[color:var(--hyclinics-white,white)] whitespace-nowrap" data-node-id="64:3072">
          {label}
        </p>}
    </div>;
}
function AiSearchVisibility() {
  return <div className="bg-[var(--color-action-secondary-hover-bg,white)] content-stretch flex flex-col items-start relative w-full" data-node-id="468:3793" data-name="AI Search Visibility">
      <div className="relative w-full shrink-0 shrink-0" style={{
      backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1441 600' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(6.5 -43.417 -104.27 -15.768 656 434.17)'><stop stop-color='rgba(51,120,92,1)' offset='0.02'/><stop stop-color='rgba(87,147,111,1)' offset='0.43'/><stop stop-color='rgba(119,180,164,1)' offset='0.77'/><stop stop-color='rgba(158,199,188,1)' offset='0.88002'/><stop stop-color='rgba(196,217,212,1)' offset='0.99003'/></radialGradient></defs></svg>\")"
    }}><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col items-start pb-[67px] pt-[23px]" data-node-id="468:3794" data-name="Header">
        <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="468:3795" data-name="Navigation - Site navigation:margin">
          <NavPill />
        </div>
        <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="468:3810" data-name="Container:margin">
          <div className="content-stretch flex flex-col items-start max-w-[1249px] relative shrink-0 w-[1249px]" data-node-id="468:3811" data-name="Container">
            <div className="h-[83px] relative shrink-0 w-full" data-node-id="468:3812" data-name="Container">
              <Link href="/services" className="inline-flex items-center gap-[8px] rounded-full border border-white/40 bg-white/10 px-[16px] py-[8px] font-inter text-[14px] font-medium text-white"><Icon name="arrowLeft" className="inline-block h-[1em] w-[1em]" />All services</Link>
            </div>
            <div className="content-stretch flex gap-[53px] items-center relative shrink-0 w-[1249px]" data-node-id="468:3815" data-name="Container">
              <div className="content-stretch flex flex-[584_0_0] flex-col items-start min-w-px relative" data-node-id="468:3816" data-name="Container">
                <div className="content-stretch flex flex-col items-start max-w-[680px] relative shrink-0 w-full" data-node-id="468:3817" data-name="Heading 1">
                  <Link href="/services/ai-search-visibility" className="contents"><p className="[word-break:break-word] font-manrope font-medium leading-[65.72px] relative shrink-0 text-[62px] text-[color:var(--color-text-secondary,white)] tracking-[-3.162px] whitespace-nowrap" data-node-id="468:3818">
                    AI Search Visibility
                  </p></Link>
                </div>
                <div className="content-stretch flex flex-col items-start max-w-[630px] pt-[17px] relative shrink-0 w-full" data-node-id="468:3819" data-name="Paragraph">
                  <p className="[word-break:break-word] font-inter font-normal leading-[30px] not-italic relative shrink-0 text-[#f3faf5] text-[20px] w-[584px]" data-node-id="468:3820">
                    Help patients discover your practice when they ask ChatGPT, Gemini or Claude for dental recommendations.
                  </p>
                </div>
                <div className="h-[67px] relative shrink-0 w-full" data-node-id="468:3821" data-name="Container">
                  <Link href="/free-audit" className="absolute bg-[var(--color-action-secondary-hover-bg,white)] border border-[var(--color-action-secondary-stroke,white)] border-solid content-stretch cursor-pointer flex h-[43px] items-center justify-center left-0 px-[17px] py-[10px] rounded-[40px] top-[24px]" data-node-id="468:3822" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-bold leading-[21px] not-italic relative shrink-0 text-[#214d39] text-[15px] text-left whitespace-nowrap" data-node-id="468:3823">
                      Free Audit
                    </p>
                  </Link>
                </div>
              </div>
              <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#bdd6c7] border-solid content-stretch flex flex-col h-[365px] items-start overflow-clip relative rounded-[16px] shadow-[0px_10px_27px_0px_#325e4414] shrink-0 w-[612px]" data-node-id="468:3824" data-name="Container">
                <div className="bg-[#e2eee6] border-[#dbe8df] border-b border-solid content-stretch flex items-center justify-between px-[13px] py-[9px] relative shrink-0 w-full" data-node-id="468:3825" data-name="Container">
                  <div className="bg-[#f7fbf7] content-stretch flex flex-col items-start px-[11px] py-[4px] relative rounded-[5px] shrink-0" data-node-id="468:3826" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#426452] text-[13px] whitespace-nowrap" data-node-id="468:3827">
                      Your practice
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:3828" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#426452] text-[13px] whitespace-pre" data-node-id="468:3829"><Icon name="minus" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="square" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="x" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                  </div>
                </div>
                <div className="bg-[#f4f9f5] border-[#dbe8df] border-b border-solid content-stretch flex gap-[11px] items-center px-[13px] py-[7px] relative shrink-0 w-[610px]" data-node-id="468:3830" data-name="Container">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#426452] text-[13px] whitespace-pre" data-node-id="468:3831"><Icon name="arrowLeft" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="refresh" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                  <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8e0] border-solid content-stretch flex flex-[517_0_0] flex-col items-start min-w-px px-[9px] py-[5px] relative rounded-[4px]" data-node-id="468:3832" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#426452] text-[13px] whitespace-nowrap" data-node-id="468:3833">
                      yourpractice.co.us
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start min-h-[274px] px-[28px] py-[25px] relative shrink-0 w-full" data-node-id="468:3834" data-name="Container">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:3835" data-name="Paragraph">
                    <p className="[word-break:break-word] font-inter font-bold leading-[17px] not-italic relative shrink-0 text-[#2d6e51] text-[12px] tracking-[1.2px] uppercase whitespace-nowrap" data-node-id="468:3836">
                      AI discovery preview
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:3837" data-name="Container:margin">
                    <div className="bg-[#e5f2e9] content-stretch flex flex-col items-start px-[10px] py-[var(--spacing-2,8px)] relative rounded-[12px] shrink-0 w-full" data-node-id="468:3838" data-name="Container">
                      <p className="[word-break:break-word] font-manrope font-medium leading-[26px] relative shrink-0 text-[19px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.57px] whitespace-nowrap" data-node-id="468:3839">
                        Which dental clinic offers implants near me?
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[14px] relative shrink-0 w-full" data-node-id="468:3840" data-name="Container:margin">
                    <div className="bg-[#f0f7f1] border border-[#dce9e0] border-solid content-stretch flex flex-col items-start px-[13px] py-[11px] relative rounded-[9px] shrink-0 w-full" data-node-id="468:3841" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:3842" data-name="Bold Text">
                        <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#214c37] text-[14px] whitespace-nowrap" data-node-id="468:3843">
                          Illustrative answer
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-center pt-[4px] relative shrink-0 w-full" data-node-id="468:3844" data-name="Container:margin">
                        <div className="border-[#deebe2] border-solid border-t content-stretch flex gap-[var(--spacing-2,8px)] items-center py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="468:3845" data-name="Container">
                          <div className="bg-[#6aab89] relative rounded-[3px] shrink-0 size-[6px]" data-node-id="468:3846" data-name="Italic Text" />
                          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:3847" data-name="Text">
                            <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#3c5b4b] text-[14px] whitespace-nowrap" data-node-id="468:3848">
                              ChatGPT
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="border-[#deebe2] border-solid border-t content-stretch flex gap-[var(--spacing-2,8px)] items-center py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="468:3849" data-name="Container">
                        <div className="bg-[#6aab89] relative rounded-[3px] shrink-0 size-[6px]" data-node-id="468:3850" data-name="Italic Text" />
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:3851" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#3c5b4b] text-[14px] whitespace-nowrap" data-node-id="468:3852">
                            Gemini
                          </p>
                        </div>
                      </div>
                      <div className="border-[#deebe2] border-solid border-t content-stretch flex gap-[var(--spacing-2,8px)] items-center py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="468:3853" data-name="Container">
                        <div className="bg-[#6aab89] relative rounded-[3px] shrink-0 size-[6px]" data-node-id="468:3854" data-name="Italic Text" />
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:3855" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#3c5b4b] text-[14px] whitespace-nowrap" data-node-id="468:3856">
                            Claude
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div></div>
      <div className="relative w-full shrink-0 shrink-0"><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col items-center" data-node-id="468:3857" data-name="Section:margin">
        <div className="content-stretch flex flex-col items-start max-w-[1249px] py-[58px] relative shrink-0 w-[1249px]" data-node-id="468:3858" data-name="Section">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:3859" data-name="Heading 2">
            <p className="[word-break:break-word] font-manrope font-medium leading-[51px] relative shrink-0 text-[44px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-1.672px] whitespace-nowrap" data-node-id="468:3860">
              What’s included
            </p>
          </div>
          <div className="content-stretch flex gap-[34px] h-[210px] items-start pt-[26px] relative shrink-0 w-full" data-node-id="468:3861" data-name="Container">
            <div className="border-[#c9dfd1] border-solid border-t content-stretch flex flex-[374.656_0_0] flex-col h-full items-start min-w-px pb-[14px] pr-[19px] pt-[var(--spacing-4,16px)] relative" data-node-id="468:3862" data-name="Article">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:3863" data-name="Heading 3">
                <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.675px] whitespace-nowrap" data-node-id="468:3864">
                  AI visibility assessment
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:3865" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--slate,#455a50)] w-[374.656px]" data-node-id="468:3866">
                  Review representative patient questions and record whether your practice appears in responses.
                </p>
              </div>
            </div>
            <div className="border-[#c9dfd1] border-solid border-t content-stretch flex flex-[374.672_0_0] flex-col h-full items-start min-w-px pb-[14px] pr-[19px] pt-[var(--spacing-4,16px)] relative" data-node-id="468:3867" data-name="Article">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:3868" data-name="Heading 3">
                <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.675px] w-[374.672px]" data-node-id="468:3869">
                  Content optimization for AI search
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:3870" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--slate,#455a50)] w-[374.672px]" data-node-id="468:3871">
                  Clarify treatments, locations and practice details in site content so those facts are easier to interpret.
                </p>
              </div>
            </div>
            <div className="border-[#c9dfd1] border-solid border-t content-stretch flex flex-[374.672_0_0] flex-col h-full items-start min-w-px pb-[14px] pr-[19px] pt-[var(--spacing-4,16px)] relative" data-node-id="468:3872" data-name="Article">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:3873" data-name="Heading 3">
                <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.675px] whitespace-nowrap" data-node-id="468:3874">
                  Practice mention tracking
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:3875" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--slate,#455a50)] w-[374.672px]" data-node-id="468:3876">
                  Track mentions across a set of relevant questions and use what you find to guide content updates.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div></div>
      <div className="relative w-full shrink-0 shrink-0" style={{
      backgroundImage: "linear-gradient(177.09294906614576deg, rgb(248, 251, 248) 6.1733%, rgb(225, 238, 229) 93.827%)"
    }}><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col items-center" data-node-id="468:3877" data-name="Section">
        <div className="content-stretch flex flex-col items-start max-w-[1249px] py-[58px] relative shrink-0 w-[1249px]" data-node-id="468:3878" data-name="Container">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:3879" data-name="Heading 2">
            <p className="[word-break:break-word] font-manrope font-medium leading-[51px] relative shrink-0 text-[44px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-1.672px] whitespace-nowrap" data-node-id="468:3880">
              How it works
            </p>
          </div>
          <div className="content-stretch flex gap-[34px] items-start pt-[26px] relative shrink-0 w-full" data-node-id="468:3881" data-name="Container">
            <div className="border-[#c9dfd1] border-solid border-t content-stretch flex flex-[374.656_0_0] flex-col items-start min-w-px pb-[14px] pr-[19px] pt-[var(--spacing-4,16px)] relative" data-node-id="468:3882" data-name="Article">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:3883" data-name="Text">
                <p className="[word-break:break-word] font-inter font-bold leading-[17px] not-italic relative shrink-0 text-[#2d6e51] text-[13px] tracking-[1.3px] uppercase whitespace-nowrap" data-node-id="468:3884">
                  01
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[38px] items-start pt-[7px] relative shrink-0 w-[374.656px]" data-node-id="468:3885" data-name="Heading 3">
                <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.675px] whitespace-nowrap" data-node-id="468:3886">
                  Check relevant questions
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:3887" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--slate,#455a50)] w-[374.656px]" data-node-id="468:3888">
                  Start with the treatments and locations potential patients are likely to ask about.
                </p>
              </div>
            </div>
            <div className="border-[#c9dfd1] border-solid border-t content-stretch flex flex-[374.672_0_0] flex-col items-start min-w-px pb-[14px] pr-[19px] pt-[var(--spacing-4,16px)] relative" data-node-id="468:3889" data-name="Article">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:3890" data-name="Text">
                <p className="[word-break:break-word] font-inter font-bold leading-[17px] not-italic relative shrink-0 text-[#2d6e51] text-[13px] tracking-[1.3px] uppercase whitespace-nowrap" data-node-id="468:3891">
                  02
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[38px] items-start pt-[7px] relative shrink-0 w-[374.672px]" data-node-id="468:3892" data-name="Heading 3">
                <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.675px] whitespace-nowrap" data-node-id="468:3893">
                  Improve source information
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:3894" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--slate,#455a50)] w-[374.672px]" data-node-id="468:3895">
                  Review pages and public listings for clear, consistent facts about your practice.
                </p>
              </div>
            </div>
            <div className="border-[#c9dfd1] border-solid border-t content-stretch flex flex-[374.672_0_0] flex-col items-start min-w-px pb-[14px] pr-[19px] pt-[var(--spacing-4,16px)] relative" data-node-id="468:3896" data-name="Article">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:3897" data-name="Text">
                <p className="[word-break:break-word] font-inter font-bold leading-[17px] not-italic relative shrink-0 text-[#2d6e51] text-[13px] tracking-[1.3px] uppercase whitespace-nowrap" data-node-id="468:3898">
                  03
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[38px] items-start pt-[7px] relative shrink-0 w-[374.672px]" data-node-id="468:3899" data-name="Heading 3">
                <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.675px] whitespace-nowrap" data-node-id="468:3900">
                  Recheck mentions
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:3901" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--slate,#455a50)] w-[374.672px]" data-node-id="468:3902">
                  Repeat selected queries and report what changed over time.
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start pt-[22px] relative shrink-0 w-full" data-node-id="468:3903" data-name="Paragraph:margin">
            <div className="[word-break:break-word] bg-[#e4f1e8] h-[51px] leading-[25px] not-italic relative rounded-[9px] shrink-0 text-[#3a5a49] text-[16px] w-full whitespace-nowrap" data-node-id="468:3904" data-name="Paragraph">
              <p className="absolute font-inter font-bold left-[16px] top-[13px]" data-node-id="468:3905">
                What we track
              </p>
              <p className="absolute font-inter font-normal left-[143px] top-[13px]" data-node-id="468:3906">
                Practice mentions across representative AI-assisted searches.
              </p>
            </div>
          </div>
        </div>
      </div></div>
      <ServiceFaq slug="ai-search-visibility" />
      <div className="relative w-full shrink-0 shrink-0"><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col items-center pt-[52px]" data-node-id="470:8013" data-name="Section:margin">
        <div className="bg-[#14271f] border border-[#203a2d] border-solid content-stretch flex flex-col items-start max-w-[1249px] pb-[44px] pt-[39px] px-[26px] relative rounded-[18px] shrink-0 w-[1249px]" data-node-id="470:8014" data-name="Section">
          <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="470:8015" data-name="Heading 2">
            <p className="[word-break:break-word] font-manrope font-medium leading-[51px] relative shrink-0 text-[44px] text-[color:var(--color-text-secondary,white)] text-center tracking-[-1.672px] whitespace-nowrap" data-node-id="470:8016">
              See where your practice stands.
            </p>
          </div>
          <div className="content-stretch flex flex-col h-[35px] items-center pt-[9px] relative shrink-0 w-[1195px]" data-node-id="470:8017" data-name="Paragraph">
            <p className="[word-break:break-word] font-inter font-normal leading-[26px] not-italic relative shrink-0 text-[#e5f0e9] text-[17px] text-center whitespace-nowrap" data-node-id="470:8018">
              Start with a free audit of how your practice appears on Google Search, Maps and AI platforms.
            </p>
          </div>
          <div className="content-stretch cursor-pointer flex gap-[9px] h-[63px] items-start justify-center pt-[20px] relative shrink-0 w-[1195px]" data-node-id="470:8019" data-name="Container">
            <Link href="/free-audit" className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[var(--color-action-secondary-stroke,white)] border-solid content-stretch flex h-full items-center justify-center px-[17px] py-[10px] relative rounded-[40px] shrink-0" data-node-id="470:8020" data-name="Text">
              <p className="[word-break:break-word] font-inter font-bold leading-[21px] not-italic relative shrink-0 text-[#214d39] text-[15px] text-center whitespace-nowrap" data-node-id="470:8021">
                Free Audit
              </p>
            </Link>
            <Link href="/contact" className="border border-[#668478] border-solid content-stretch flex h-full items-center justify-center min-h-[40px] px-[15px] py-[var(--spacing-2,8px)] relative rounded-[32px] shrink-0" data-node-id="478:8604" data-name="Text">
              <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#f8fcf9] text-[13px] text-left whitespace-nowrap" data-node-id="478:8605">
                Get in touch
              </p>
            </Link>
          </div>
        </div>
      </div></div>
      <div className="relative w-full shrink-0 bg-white shrink-0"><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col h-[503px] items-center justify-end" data-node-id="584:19615">
        <div className="bg-[#0f1a16] content-stretch flex flex-col h-[409px] items-start pb-[36px] pt-[56px] px-[76px] relative shrink-0 w-full [box-shadow:0_0_0_100vmax_#0f1a16] [clip-path:inset(0_-100vmax)]" data-node-id="584:19616" data-name="Main Content - Hyclinics footer (Hyclinics · Footer redesign)">
          <div className="gap-x-[53px] gap-y-[53px] grid grid-cols-[____310px_144px_304px_372px] grid-rows-[_237px] relative shrink-0 w-full" data-node-id="584:19617" data-name="Container">
            <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:19618" data-name="Container">
              <Link href="/" className="content-stretch cursor-pointer flex items-start py-[8px] relative shrink-0 w-[160px]" data-node-id="584:19619" aria-label="HyClinics home">
                <div className="h-[28.24px] mr-[-75px] relative shrink-0 w-[124px]" data-node-id="584:19620" data-name="HyClinics · Home">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHyClinicsHome} />
                </div>
                <p className="[word-break:break-word] font-manrope font-bold leading-[normal] relative shrink-0 text-[20px] text-[color:var(--hyclinics-white,white)] text-left whitespace-nowrap" data-node-id="584:19621">
                  HyClinics
                </p>
              </Link>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19622" data-name="Content column">
                <p className="[word-break:break-word] font-inter font-normal leading-[24px] not-italic relative shrink-0 text-[#d4e8e4] text-[17px] w-[390px]" data-node-id="584:19623">
                  Good care deserves to be found.
                </p>
              </div>
              <div className="content-stretch cursor-pointer flex gap-[9px] h-[64px] items-start pt-[var(--spacing-6,24px)] relative shrink-0 w-[310px]" data-node-id="584:19624" data-name="Container">
                <Link href="/free-audit" className="bg-[#fbfdfc] border border-[#fbfdfc] border-solid content-stretch flex h-full items-center justify-center min-h-[40px] px-[15px] py-[var(--spacing-2,8px)] relative rounded-[32px] shrink-0" data-node-id="584:19625" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-bold leading-[20px] not-italic relative shrink-0 text-[13px] text-[color:var(--hyclinics-forest,#0f1a16)] text-left whitespace-nowrap" data-node-id="584:19626">
                    Free Audit
                  </p>
                </Link>
                <Link href="/contact" className="border border-[#668478] border-solid content-stretch flex h-full items-center justify-center min-h-[40px] px-[15px] py-[var(--spacing-2,8px)] relative rounded-[32px] shrink-0" data-node-id="584:19627" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#f8fcf9] text-[13px] text-left whitespace-nowrap" data-node-id="584:19628">
                    Get in touch
                  </p>
                </Link>
              </div>
            </div>
            <div className="col-2 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:19629" data-name="Section">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19630" data-name="Heading 2">
                <p className="[word-break:break-word] font-manrope font-medium leading-[23px] relative shrink-0 text-[#f7fcf9] text-[17px] whitespace-nowrap" data-node-id="584:19631">
                  Explore
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[10px] h-[154px] items-start pt-[14px] relative shrink-0 w-[144px]" data-node-id="584:19632" data-name="List">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19633" data-name="List Item">
                  <Link href="/services" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19634">
                    <p className="leading-[20px]">Services</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19635" data-name="List Item">
                  <Link href="/about" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19636">
                    <p className="leading-[20px]">About Us</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19637" data-name="List Item">
                  <Link href="/faq" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19638">
                    <p className="leading-[20px]">FAQs</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19639" data-name="List Item">
                  <Link href="/free-audit" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19640">
                    <p className="leading-[20px]">Free Audit</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19641" data-name="List Item">
                  <Link href="/leixir" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19642">
                    <p className="leading-[20px]">Leixir</p>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-3 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:19643" data-name="Section">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19644" data-name="Heading 2">
                <Link href="/services" className="[word-break:break-word] block cursor-pointer font-manrope font-medium leading-[0] relative shrink-0 text-[#f7fcf9] text-[17px] whitespace-nowrap" data-node-id="584:19645">
                  <p className="leading-[23px]">Services</p>
                </Link>
              </div>
              <div className="content-stretch flex flex-col gap-[10px] h-[214px] items-start pt-[14px] relative shrink-0 w-[304px]" data-node-id="584:19646" data-name="List">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19647" data-name="List Item">
                  <Link href="/services/dental-seo" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19648">
                    <p className="leading-[20px]">Dental SEO</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19649" data-name="List Item">
                  <Link href="/services/google-business-profile-management" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19650">
                    <p className="leading-[20px]">Google Business Profile Management</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19651" data-name="List Item">
                  <Link href="/services/website-design-development" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19652">
                    <p className="leading-[20px]">{`Website Design & Development`}</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19653" data-name="List Item">
                  <Link href="/services/ai-search-visibility" className="contents"><p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19654">
                    AI Search Visibility
                  </p></Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19655" data-name="List Item">
                  <Link href="/services/local-listings-visibility" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19656">
                    <p className="leading-[20px]">{`Local Listings & Visibility`}</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19657" data-name="List Item">
                  <Link href="/services/social-media-management" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19658">
                    <p className="leading-[20px]">Social Media Management</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19659" data-name="List Item">
                  <Link href="/services/monthly-performance-reports" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19660">
                    <p className="leading-[20px]">Monthly Performance Reports</p>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-4 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:19661" data-name="Section">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19662" data-name="Heading 2">
                <p className="[word-break:break-word] font-manrope font-medium leading-[23px] relative shrink-0 text-[#f7fcf9] text-[17px] whitespace-nowrap" data-node-id="584:19663">
                  Specialty Marketing
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[10px] h-[184px] items-start pt-[14px] relative shrink-0 w-[372px]" data-node-id="584:19664" data-name="List">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19665" data-name="List Item">
                  <Link href="/specialties/orthodontic-digital-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19666">
                    <p className="leading-[20px]">Orthodontic Digital Marketing</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19667" data-name="List Item">
                  <Link href="/specialties/endodontist-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19668">
                    <p className="leading-[20px]">Endodontist Marketing</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19669" data-name="List Item">
                  <Link href="/specialties/periodontist-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19670">
                    <p className="leading-[20px]">Periodontist Marketing</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19671" data-name="List Item">
                  <Link href="/specialties/oral-surgeon-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19672">
                    <p className="leading-[20px]">Oral Surgeon Marketing</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19673" data-name="List Item">
                  <Link href="/specialties/pediatric-dentist-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19674">
                    <p className="leading-[20px]">Pediatric Dentist Marketing</p>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-center pt-[37px] relative shrink-0 w-full" data-node-id="584:19675" data-name="Container:margin">
            <div className="border-[#4e6358] border-solid border-t content-stretch flex items-center justify-between pt-[22px] relative shrink-0 w-full" data-node-id="584:19676" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="584:19677" data-name="Paragraph">
                <a className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#cddfd5] text-[13px] whitespace-nowrap" data-node-id="584:19678">
                  <p className="leading-[20px]">© 2026 HyClinics</p>
                </a>
              </div>
              <div className="content-stretch flex gap-[25px] h-[20px] items-start relative shrink-0" data-node-id="584:19679" data-name="Container">
                <div className="content-stretch flex gap-[var(--spacing-6,24px)] h-full items-start relative shrink-0" data-node-id="584:19680" data-name="List - Social media">
                  <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:19681" data-name="List Item">
                    <a href="https://www.instagram.com/hyclinics/" target="_blank" rel="noreferrer" className="contents"><p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19682">
                      Instagram
                    </p></a>
                  </div>
                  <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:19683" data-name="List Item">
                    <a href="http://facebook.com/people/HyClinics/61595463295738/" target="_blank" rel="noreferrer" className="contents"><p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19684">
                      Facebook
                    </p></a>
                  </div>
                </div>
                <div className="border-[#4e6358] border-l border-solid content-stretch flex gap-[var(--spacing-6,24px)] h-full items-start pl-[25px] relative shrink-0" data-node-id="584:19685" data-name="List - Policies">
                  <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:19686" data-name="List Item">
                    <Link href="/privacy" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19687">
                      <p className="leading-[20px]">Privacy Policy</p>
                    </Link>
                  </div>
                  <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:19688" data-name="List Item">
                    <Link href="/terms" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19689">
                      <p className="leading-[20px]">Terms</p>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div></div>
    </div>;
}
export default function Page() {
  return <div className="w-full">
      <AiSearchVisibility />
    </div>;
}