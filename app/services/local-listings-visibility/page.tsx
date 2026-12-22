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
function LocalListingsVisibility() {
  return <div className="bg-[var(--color-action-secondary-hover-bg,white)] content-stretch flex flex-col items-start relative w-full" data-node-id="468:4160" data-name="Local Listings & Visibility">
      <div className="relative w-full shrink-0 shrink-0" style={{
      backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1441 597' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(6.5 -43.2 -104.27 -15.689 656 432)'><stop stop-color='rgba(51,120,92,1)' offset='0.02'/><stop stop-color='rgba(87,147,111,1)' offset='0.43'/><stop stop-color='rgba(119,180,164,1)' offset='0.77'/><stop stop-color='rgba(158,199,188,1)' offset='0.88002'/><stop stop-color='rgba(196,217,212,1)' offset='0.99003'/></radialGradient></defs></svg>\")"
    }}><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col items-start pb-[67px] pt-[23px]" data-node-id="468:4161" data-name="Header">
        <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="468:4162" data-name="Navigation - Site navigation:margin">
          <NavPill />
        </div>
        <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="468:4177" data-name="Container:margin">
          <div className="content-stretch flex flex-col items-start max-w-[1249px] relative shrink-0 w-[1249px]" data-node-id="468:4178" data-name="Container">
            <div className="h-[83px] relative shrink-0 w-full" data-node-id="468:4179" data-name="Container">
              <Link href="/services" className="inline-flex items-center gap-[8px] rounded-full border border-white/40 bg-white/10 px-[16px] py-[8px] font-inter text-[14px] font-medium text-white"><Icon name="arrowLeft" className="inline-block h-[1em] w-[1em]" />All services</Link>
            </div>
            <div className="content-stretch flex gap-[53px] items-center relative shrink-0 w-[1249px]" data-node-id="468:4182" data-name="Container">
              <div className="content-stretch flex flex-[584_0_0] flex-col items-start min-w-px relative" data-node-id="468:4183" data-name="Container">
                <div className="content-stretch flex flex-col items-start max-w-[680px] relative shrink-0 w-full" data-node-id="468:4184" data-name="Heading 1">
                  <p className="[word-break:break-word] font-manrope font-medium leading-[65.72px] relative shrink-0 text-[62px] text-[color:var(--color-text-secondary,white)] tracking-[-3.162px] w-[584px]" data-node-id="468:4185">{`Local Listings & Visibility`}</p>
                </div>
                <div className="content-stretch flex flex-col items-start max-w-[630px] pt-[17px] relative shrink-0 w-full" data-node-id="468:4186" data-name="Paragraph">
                  <p className="[word-break:break-word] font-inter font-normal leading-[30px] not-italic relative shrink-0 text-[#f3faf5] text-[20px] w-[584px]" data-node-id="468:4187">
                    Keep your practice information accurate and consistent across online directories and local listings.
                  </p>
                </div>
                <div className="h-[67px] relative shrink-0 w-full" data-node-id="468:4188" data-name="Container">
                  <Link href="/free-audit" className="absolute bg-[var(--color-action-secondary-hover-bg,white)] border border-[var(--color-action-secondary-stroke,white)] border-solid content-stretch cursor-pointer flex h-[43px] items-center justify-center left-0 px-[17px] py-[10px] rounded-[40px] top-[24px]" data-node-id="468:4189" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-bold leading-[21px] not-italic relative shrink-0 text-[#214d39] text-[15px] text-left whitespace-nowrap" data-node-id="468:4190">
                      Free Audit
                    </p>
                  </Link>
                </div>
              </div>
              <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#bdd6c7] border-solid content-stretch flex flex-col h-[362px] items-start overflow-clip relative rounded-[16px] shadow-[0px_10px_27px_0px_#325e4414] shrink-0 w-[612px]" data-node-id="468:4191" data-name="Container">
                <div className="bg-[#e2eee6] border-[#dbe8df] border-b border-solid content-stretch flex items-center justify-between px-[13px] py-[9px] relative shrink-0 w-full" data-node-id="468:4192" data-name="Container">
                  <div className="bg-[#f7fbf7] content-stretch flex flex-col items-start px-[11px] py-[4px] relative rounded-[5px] shrink-0" data-node-id="468:4193" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#426452] text-[13px] whitespace-nowrap" data-node-id="468:4194">
                      Your practice
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:4195" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#426452] text-[13px] whitespace-pre" data-node-id="468:4196"><Icon name="minus" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="square" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="x" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                  </div>
                </div>
                <div className="bg-[#f4f9f5] border-[#dbe8df] border-b border-solid content-stretch flex gap-[11px] items-center px-[13px] py-[7px] relative shrink-0 w-[610px]" data-node-id="468:4197" data-name="Container">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#426452] text-[13px] whitespace-pre" data-node-id="468:4198"><Icon name="arrowLeft" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="refresh" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                  <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8e0] border-solid content-stretch flex flex-[517_0_0] flex-col items-start min-w-px px-[9px] py-[5px] relative rounded-[4px]" data-node-id="468:4199" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#426452] text-[13px] whitespace-nowrap" data-node-id="468:4200">
                      yourpractice.co.us
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start min-h-[274px] px-[28px] py-[25px] relative shrink-0 w-full" data-node-id="468:4201" data-name="Container">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:4202" data-name="Paragraph">
                    <p className="[word-break:break-word] font-inter font-bold leading-[17px] not-italic relative shrink-0 text-[#2d6e51] text-[12px] tracking-[1.2px] uppercase whitespace-nowrap" data-node-id="468:4203">
                      Directory check
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col h-[43px] items-start pt-[7px] relative shrink-0 w-[554px]" data-node-id="468:4204" data-name="Container">
                    <p className="[word-break:break-word] font-manrope font-medium leading-[36px] relative shrink-0 text-[29px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.87px] whitespace-nowrap" data-node-id="468:4205">
                      Your Dental Clinic
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[14px] relative shrink-0 w-full" data-node-id="468:4206" data-name="Container:margin">
                    <div className="bg-[#f0f7f1] border border-[#dce9e0] border-solid content-stretch flex flex-col items-start px-[13px] py-[11px] relative rounded-[9px] shrink-0 w-full" data-node-id="468:4207" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:4208" data-name="Bold Text">
                        <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#214c37] text-[14px] whitespace-nowrap" data-node-id="468:4209">
                          Practice details
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-center pt-[4px] relative shrink-0 w-full" data-node-id="468:4210" data-name="Container:margin">
                        <div className="border-[#deebe2] border-solid border-t content-stretch flex gap-[var(--spacing-2,8px)] items-center py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="468:4211" data-name="Container">
                          <div className="bg-[#6aab89] relative rounded-[3px] shrink-0 size-[6px]" data-node-id="468:4212" data-name="Italic Text" />
                          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:4213" data-name="Text">
                            <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#3c5b4b] text-[14px] whitespace-nowrap" data-node-id="468:4214">
                              Google Maps
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="border-[#deebe2] border-solid border-t content-stretch flex gap-[var(--spacing-2,8px)] items-center py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="468:4215" data-name="Container">
                        <div className="bg-[#6aab89] relative rounded-[3px] shrink-0 size-[6px]" data-node-id="468:4216" data-name="Italic Text" />
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:4217" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#3c5b4b] text-[14px] whitespace-nowrap" data-node-id="468:4218">
                            Apple Maps
                          </p>
                        </div>
                      </div>
                      <div className="border-[#deebe2] border-solid border-t content-stretch flex gap-[var(--spacing-2,8px)] items-center py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="468:4219" data-name="Container">
                        <div className="bg-[#6aab89] relative rounded-[3px] shrink-0 size-[6px]" data-node-id="468:4220" data-name="Italic Text" />
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:4221" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#3c5b4b] text-[14px] whitespace-nowrap" data-node-id="468:4222">
                            Healthgrades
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
      <div className="relative w-full shrink-0 shrink-0"><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col items-center" data-node-id="468:4223" data-name="Section:margin">
        <div className="content-stretch flex flex-col items-start max-w-[1249px] py-[58px] relative shrink-0 w-[1249px]" data-node-id="468:4224" data-name="Section">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:4225" data-name="Heading 2">
            <p className="[word-break:break-word] font-manrope font-medium leading-[51px] relative shrink-0 text-[44px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-1.672px] whitespace-nowrap" data-node-id="468:4226">
              What’s included
            </p>
          </div>
          <div className="content-stretch flex gap-[34px] items-start pt-[26px] relative shrink-0 w-full" data-node-id="468:4227" data-name="Container">
            <div className="border-[#c9dfd1] border-solid border-t content-stretch flex flex-[374.656_0_0] flex-col items-start min-w-px pb-[14px] pr-[19px] pt-[var(--spacing-4,16px)] relative" data-node-id="468:4228" data-name="Article">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:4229" data-name="Heading 3">
                <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.675px] whitespace-nowrap" data-node-id="468:4230">
                  Directory listing updates
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:4231" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--slate,#455a50)] w-[374.656px]" data-node-id="468:4232">
                  Review relevant directory profiles and update outdated descriptions, contact links and practice details.
                </p>
              </div>
            </div>
            <div className="border-[#c9dfd1] border-solid border-t content-stretch flex flex-[374.672_0_0] flex-col items-start min-w-px pb-[14px] pr-[19px] pt-[var(--spacing-4,16px)] relative" data-node-id="468:4233" data-name="Article">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:4234" data-name="Heading 3">
                <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.675px] whitespace-nowrap" data-node-id="468:4235">
                  Contact information checks
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:4236" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--slate,#455a50)] w-[374.672px]" data-node-id="468:4237">
                  Compare your practice name, address, phone number and opening hours across the listings patients use.
                </p>
              </div>
            </div>
            <div className="border-[#c9dfd1] border-solid border-t content-stretch flex flex-[374.672_0_0] flex-col items-start min-w-px pb-[14px] pr-[19px] pt-[var(--spacing-4,16px)] relative" data-node-id="468:4238" data-name="Article">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:4239" data-name="Heading 3">
                <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.675px] whitespace-nowrap" data-node-id="468:4240">
                  Local link building
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:4241" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--slate,#455a50)] w-[374.672px]" data-node-id="468:4242">
                  Identify relevant local directories and community sites where a useful practice listing or link could belong.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div></div>
      <div className="relative w-full shrink-0 shrink-0" style={{
      backgroundImage: "linear-gradient(176.8971818651816deg, rgb(248, 251, 248) 6.1733%, rgb(225, 238, 229) 93.827%)"
    }}><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col items-center" data-node-id="468:4243" data-name="Section">
        <div className="content-stretch flex flex-col items-start max-w-[1249px] py-[58px] relative shrink-0 w-[1249px]" data-node-id="468:4244" data-name="Container">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:4245" data-name="Heading 2">
            <p className="[word-break:break-word] font-manrope font-medium leading-[51px] relative shrink-0 text-[44px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-1.672px] whitespace-nowrap" data-node-id="468:4246">
              How it works
            </p>
          </div>
          <div className="content-stretch flex gap-[34px] h-[203px] items-start pt-[26px] relative shrink-0 w-full" data-node-id="468:4247" data-name="Container">
            <div className="border-[#c9dfd1] border-solid border-t content-stretch flex flex-[374.656_0_0] flex-col h-full items-start min-w-px pb-[14px] pr-[19px] pt-[var(--spacing-4,16px)] relative" data-node-id="468:4248" data-name="Article">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:4249" data-name="Text">
                <p className="[word-break:break-word] font-inter font-bold leading-[17px] not-italic relative shrink-0 text-[#2d6e51] text-[13px] tracking-[1.3px] uppercase whitespace-nowrap" data-node-id="468:4250">
                  01
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[38px] items-start pt-[7px] relative shrink-0 w-[374.656px]" data-node-id="468:4251" data-name="Heading 3">
                <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.675px] whitespace-nowrap" data-node-id="468:4252">
                  Audit current listings
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:4253" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--slate,#455a50)] w-[374.656px]" data-node-id="468:4254">
                  Check where your practice already appears and record inconsistencies.
                </p>
              </div>
            </div>
            <div className="border-[#c9dfd1] border-solid border-t content-stretch flex flex-[374.672_0_0] flex-col h-full items-start min-w-px pb-[14px] pr-[19px] pt-[var(--spacing-4,16px)] relative" data-node-id="468:4255" data-name="Article">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:4256" data-name="Text">
                <p className="[word-break:break-word] font-inter font-bold leading-[17px] not-italic relative shrink-0 text-[#2d6e51] text-[13px] tracking-[1.3px] uppercase whitespace-nowrap" data-node-id="468:4257">
                  02
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[38px] items-start pt-[7px] relative shrink-0 w-[374.672px]" data-node-id="468:4258" data-name="Heading 3">
                <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.675px] whitespace-nowrap" data-node-id="468:4259">
                  Correct inaccurate details
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:4260" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--slate,#455a50)] w-[374.672px]" data-node-id="468:4261">
                  Update listings where possible and flag any access or ownership issues that need your input.
                </p>
              </div>
            </div>
            <div className="border-[#c9dfd1] border-solid border-t content-stretch flex flex-[374.672_0_0] flex-col h-full items-start min-w-px pb-[14px] pr-[19px] pt-[var(--spacing-4,16px)] relative" data-node-id="468:4262" data-name="Article">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:4263" data-name="Text">
                <p className="[word-break:break-word] font-inter font-bold leading-[17px] not-italic relative shrink-0 text-[#2d6e51] text-[13px] tracking-[1.3px] uppercase whitespace-nowrap" data-node-id="468:4264">
                  03
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[38px] items-start pt-[7px] relative shrink-0 w-[374.672px]" data-node-id="468:4265" data-name="Heading 3">
                <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.675px] whitespace-nowrap" data-node-id="468:4266">
                  Maintain consistency
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:4267" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--slate,#455a50)] w-[374.672px]" data-node-id="468:4268">
                  Review priority listings when your address, hours, contact details or services change.
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start pt-[22px] relative shrink-0 w-full" data-node-id="468:4269" data-name="Paragraph:margin">
            <div className="[word-break:break-word] bg-[#e4f1e8] h-[51px] leading-[25px] not-italic relative rounded-[9px] shrink-0 text-[#3a5a49] text-[16px] w-full whitespace-nowrap" data-node-id="468:4270" data-name="Paragraph">
              <p className="absolute font-inter font-bold left-[16px] top-[13px]" data-node-id="468:4271">
                What we track
              </p>
              <p className="absolute font-inter font-normal left-[143px] top-[13px]" data-node-id="468:4272">
                Directory accuracy, contact details and relevant local links.
              </p>
            </div>
          </div>
        </div>
      </div></div>
      <ServiceFaq slug="local-listings-visibility" />
      <div className="relative w-full shrink-0 shrink-0"><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col items-center pt-[52px]" data-node-id="470:8063" data-name="Section:margin">
        <div className="bg-[#14271f] border border-[#203a2d] border-solid content-stretch flex flex-col items-start max-w-[1249px] pb-[44px] pt-[39px] px-[26px] relative rounded-[18px] shrink-0 w-[1249px]" data-node-id="470:8064" data-name="Section">
          <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="470:8065" data-name="Heading 2">
            <p className="[word-break:break-word] font-manrope font-medium leading-[51px] relative shrink-0 text-[44px] text-[color:var(--color-text-secondary,white)] text-center tracking-[-1.672px] whitespace-nowrap" data-node-id="470:8066">
              See where your practice stands.
            </p>
          </div>
          <div className="content-stretch flex flex-col h-[35px] items-center pt-[9px] relative shrink-0 w-[1195px]" data-node-id="470:8067" data-name="Paragraph">
            <p className="[word-break:break-word] font-inter font-normal leading-[26px] not-italic relative shrink-0 text-[#e5f0e9] text-[17px] text-center whitespace-nowrap" data-node-id="470:8068">
              Start with a free audit of how your practice appears on Google Search, Maps and AI platforms.
            </p>
          </div>
          <div className="content-stretch cursor-pointer flex gap-[9px] h-[63px] items-start justify-center pt-[20px] relative shrink-0 w-[1195px]" data-node-id="470:8069" data-name="Container">
            <Link href="/free-audit" className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[var(--color-action-secondary-stroke,white)] border-solid content-stretch flex h-full items-center justify-center px-[17px] py-[10px] relative rounded-[40px] shrink-0" data-node-id="470:8070" data-name="Text">
              <p className="[word-break:break-word] font-inter font-bold leading-[21px] not-italic relative shrink-0 text-[#214d39] text-[15px] text-center whitespace-nowrap" data-node-id="470:8071">
                Free Audit
              </p>
            </Link>
            <Link href="/contact" className="border border-[#668478] border-solid content-stretch flex h-full items-center justify-center min-h-[40px] px-[15px] py-[var(--spacing-2,8px)] relative rounded-[32px] shrink-0" data-node-id="478:8595" data-name="Text">
              <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#f8fcf9] text-[13px] text-left whitespace-nowrap" data-node-id="478:8596">
                Get in touch
              </p>
            </Link>
          </div>
        </div>
      </div></div>
      <div className="relative w-full shrink-0 bg-white shrink-0"><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col h-[503px] items-center justify-end" data-node-id="584:19849">
        <div className="bg-[#0f1a16] content-stretch flex flex-col h-[409px] items-start pb-[36px] pt-[56px] px-[76px] relative shrink-0 w-full [box-shadow:0_0_0_100vmax_#0f1a16] [clip-path:inset(0_-100vmax)]" data-node-id="584:19850" data-name="Main Content - Hyclinics footer (Hyclinics · Footer redesign)">
          <div className="gap-x-[53px] gap-y-[53px] grid grid-cols-[____310px_144px_304px_372px] grid-rows-[_237px] relative shrink-0 w-full" data-node-id="584:19851" data-name="Container">
            <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:19852" data-name="Container">
              <Link href="/" className="content-stretch cursor-pointer flex items-start py-[8px] relative shrink-0 w-[160px]" data-node-id="584:19853" aria-label="HyClinics home">
                <div className="h-[28.24px] mr-[-75px] relative shrink-0 w-[124px]" data-node-id="584:19854" data-name="HyClinics · Home">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHyClinicsHome} />
                </div>
                <p className="[word-break:break-word] font-manrope font-bold leading-[normal] relative shrink-0 text-[20px] text-[color:var(--hyclinics-white,white)] text-left whitespace-nowrap" data-node-id="584:19855">
                  HyClinics
                </p>
              </Link>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19856" data-name="Content column">
                <p className="[word-break:break-word] font-inter font-normal leading-[24px] not-italic relative shrink-0 text-[#d4e8e4] text-[17px] w-[390px]" data-node-id="584:19857">
                  Good care deserves to be found.
                </p>
              </div>
              <div className="content-stretch cursor-pointer flex gap-[9px] h-[64px] items-start pt-[var(--spacing-6,24px)] relative shrink-0 w-[310px]" data-node-id="584:19858" data-name="Container">
                <Link href="/free-audit" className="bg-[#fbfdfc] border border-[#fbfdfc] border-solid content-stretch flex h-full items-center justify-center min-h-[40px] px-[15px] py-[var(--spacing-2,8px)] relative rounded-[32px] shrink-0" data-node-id="584:19859" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-bold leading-[20px] not-italic relative shrink-0 text-[13px] text-[color:var(--hyclinics-forest,#0f1a16)] text-left whitespace-nowrap" data-node-id="584:19860">
                    Free Audit
                  </p>
                </Link>
                <Link href="/contact" className="border border-[#668478] border-solid content-stretch flex h-full items-center justify-center min-h-[40px] px-[15px] py-[var(--spacing-2,8px)] relative rounded-[32px] shrink-0" data-node-id="584:19861" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#f8fcf9] text-[13px] text-left whitespace-nowrap" data-node-id="584:19862">
                    Get in touch
                  </p>
                </Link>
              </div>
            </div>
            <div className="col-2 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:19863" data-name="Section">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19864" data-name="Heading 2">
                <p className="[word-break:break-word] font-manrope font-medium leading-[23px] relative shrink-0 text-[#f7fcf9] text-[17px] whitespace-nowrap" data-node-id="584:19865">
                  Explore
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[10px] h-[154px] items-start pt-[14px] relative shrink-0 w-[144px]" data-node-id="584:19866" data-name="List">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19867" data-name="List Item">
                  <Link href="/services" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19868">
                    <p className="leading-[20px]">Services</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19869" data-name="List Item">
                  <Link href="/about" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19870">
                    <p className="leading-[20px]">About Us</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19871" data-name="List Item">
                  <Link href="/faq" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19872">
                    <p className="leading-[20px]">FAQs</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19873" data-name="List Item">
                  <Link href="/free-audit" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19874">
                    <p className="leading-[20px]">Free Audit</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19875" data-name="List Item">
                  <Link href="/leixir" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19876">
                    <p className="leading-[20px]">Leixir</p>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-3 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:19877" data-name="Section">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19878" data-name="Heading 2">
                <Link href="/services" className="[word-break:break-word] block cursor-pointer font-manrope font-medium leading-[0] relative shrink-0 text-[#f7fcf9] text-[17px] whitespace-nowrap" data-node-id="584:19879">
                  <p className="leading-[23px]">Services</p>
                </Link>
              </div>
              <div className="content-stretch flex flex-col gap-[10px] h-[214px] items-start pt-[14px] relative shrink-0 w-[304px]" data-node-id="584:19880" data-name="List">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19881" data-name="List Item">
                  <Link href="/services/dental-seo" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19882">
                    <p className="leading-[20px]">Dental SEO</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19883" data-name="List Item">
                  <Link href="/services/google-business-profile-management" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19884">
                    <p className="leading-[20px]">Google Business Profile Management</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19885" data-name="List Item">
                  <Link href="/services/website-design-development" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19886">
                    <p className="leading-[20px]">{`Website Design & Development`}</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19887" data-name="List Item">
                  <Link href="/services/ai-search-visibility" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19888">
                    <p className="leading-[20px]">AI Search Visibility</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19889" data-name="List Item">
                  <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19890">{`Local Listings & Visibility`}</p>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19891" data-name="List Item">
                  <Link href="/services/social-media-management" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19892">
                    <p className="leading-[20px]">Social Media Management</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19893" data-name="List Item">
                  <Link href="/services/monthly-performance-reports" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19894">
                    <p className="leading-[20px]">Monthly Performance Reports</p>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-4 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:19895" data-name="Section">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19896" data-name="Heading 2">
                <p className="[word-break:break-word] font-manrope font-medium leading-[23px] relative shrink-0 text-[#f7fcf9] text-[17px] whitespace-nowrap" data-node-id="584:19897">
                  Specialty Marketing
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[10px] h-[184px] items-start pt-[14px] relative shrink-0 w-[372px]" data-node-id="584:19898" data-name="List">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19899" data-name="List Item">
                  <Link href="/specialties/orthodontic-digital-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19900">
                    <p className="leading-[20px]">Orthodontic Digital Marketing</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19901" data-name="List Item">
                  <Link href="/specialties/endodontist-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19902">
                    <p className="leading-[20px]">Endodontist Marketing</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19903" data-name="List Item">
                  <Link href="/specialties/periodontist-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19904">
                    <p className="leading-[20px]">Periodontist Marketing</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19905" data-name="List Item">
                  <Link href="/specialties/oral-surgeon-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19906">
                    <p className="leading-[20px]">Oral Surgeon Marketing</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19907" data-name="List Item">
                  <Link href="/specialties/pediatric-dentist-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19908">
                    <p className="leading-[20px]">Pediatric Dentist Marketing</p>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-center pt-[37px] relative shrink-0 w-full" data-node-id="584:19909" data-name="Container:margin">
            <div className="border-[#4e6358] border-solid border-t content-stretch flex items-center justify-between pt-[22px] relative shrink-0 w-full" data-node-id="584:19910" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="584:19911" data-name="Paragraph">
                <a className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#cddfd5] text-[13px] whitespace-nowrap" data-node-id="584:19912">
                  <p className="leading-[20px]">© 2026 HyClinics</p>
                </a>
              </div>
              <div className="content-stretch flex gap-[25px] h-[20px] items-start relative shrink-0" data-node-id="584:19913" data-name="Container">
                <div className="content-stretch flex gap-[var(--spacing-6,24px)] h-full items-start relative shrink-0" data-node-id="584:19914" data-name="List - Social media">
                  <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:19915" data-name="List Item">
                    <a href="https://www.instagram.com/hyclinics/" target="_blank" rel="noreferrer" className="contents"><p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19916">
                      Instagram
                    </p></a>
                  </div>
                  <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:19917" data-name="List Item">
                    <a href="http://facebook.com/people/HyClinics/61595463295738/" target="_blank" rel="noreferrer" className="contents"><p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19918">
                      Facebook
                    </p></a>
                  </div>
                </div>
                <div className="border-[#4e6358] border-l border-solid content-stretch flex gap-[var(--spacing-6,24px)] h-full items-start pl-[25px] relative shrink-0" data-node-id="584:19919" data-name="List - Policies">
                  <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:19920" data-name="List Item">
                    <Link href="/privacy" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19921">
                      <p className="leading-[20px]">Privacy Policy</p>
                    </Link>
                  </div>
                  <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:19922" data-name="List Item">
                    <Link href="/terms" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19923">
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
      <LocalListingsVisibility />
    </div>;
}