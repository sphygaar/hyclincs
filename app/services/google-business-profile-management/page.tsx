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
function GoogleBusinessProfileManagement() {
  return <div className="bg-[var(--color-action-secondary-hover-bg,white)] content-stretch flex flex-col items-start relative w-full" data-node-id="468:2901" data-name="Google Business Profile Management">
      <div className="relative w-full shrink-0 shrink-0" style={{
      backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1441 597' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(6.5 -43.2 -104.27 -15.689 656 432)'><stop stop-color='rgba(51,120,92,1)' offset='0.02'/><stop stop-color='rgba(87,147,111,1)' offset='0.43'/><stop stop-color='rgba(119,180,164,1)' offset='0.77'/><stop stop-color='rgba(158,199,188,1)' offset='0.88002'/><stop stop-color='rgba(196,217,212,1)' offset='0.99003'/></radialGradient></defs></svg>\")"
    }}><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col items-start pb-[67px] pt-[23px]" data-node-id="468:2902" data-name="Header">
        <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="468:2903" data-name="Navigation - Site navigation:margin">
          <NavPill />
        </div>
        <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="468:2918" data-name="Container:margin">
          <div className="content-stretch flex flex-col items-start max-w-[1249px] relative shrink-0 w-[1249px]" data-node-id="468:2919" data-name="Container">
            <div className="h-[83px] relative shrink-0 w-full" data-node-id="468:2920" data-name="Container">
              <Link href="/services" className="inline-flex items-center gap-[8px] rounded-full border border-white/40 bg-white/10 px-[16px] py-[8px] font-inter text-[14px] font-medium text-white"><Icon name="arrowLeft" className="inline-block h-[1em] w-[1em]" />All services</Link>
            </div>
            <div className="content-stretch flex gap-[53px] items-center relative shrink-0 w-[1249px]" data-node-id="468:2923" data-name="Container">
              <div className="content-stretch flex flex-[584_0_0] flex-col items-start min-w-px relative" data-node-id="468:2924" data-name="Container">
                <div className="content-stretch flex flex-col items-start max-w-[680px] relative shrink-0 w-full" data-node-id="468:2925" data-name="Heading 1">
                  <Link href="/services/google-business-profile-management" className="contents"><p className="[word-break:break-word] font-manrope font-medium leading-[65.72px] relative shrink-0 text-[62px] text-[color:var(--color-text-secondary,white)] tracking-[-3.162px] w-[584px]" data-node-id="468:2926">
                    Google Business Profile Management
                  </p></Link>
                </div>
                <div className="content-stretch flex flex-col items-start max-w-[630px] pt-[17px] relative shrink-0 w-full" data-node-id="468:2927" data-name="Paragraph">
                  <p className="[word-break:break-word] font-inter font-normal leading-[30px] not-italic relative shrink-0 text-[#f3faf5] text-[20px] w-[584px]" data-node-id="468:2928">
                    Make it easy for patients to find, contact and visit your practice through Google Search and Google Maps.
                  </p>
                </div>
                <div className="h-[67px] relative shrink-0 w-full" data-node-id="468:2929" data-name="Container">
                  <Link href="/free-audit" className="absolute bg-[var(--color-action-secondary-hover-bg,white)] border border-[var(--color-action-secondary-stroke,white)] border-solid content-stretch cursor-pointer flex h-[43px] items-center justify-center left-0 px-[17px] py-[10px] rounded-[40px] top-[24px]" data-node-id="468:2930" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-bold leading-[21px] not-italic relative shrink-0 text-[#214d39] text-[15px] text-left whitespace-nowrap" data-node-id="468:2931">
                      Free Audit
                    </p>
                  </Link>
                </div>
              </div>
              <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#bdd6c7] border-solid content-stretch flex flex-col h-[362px] items-start overflow-clip relative rounded-[16px] shadow-[0px_10px_27px_0px_#325e4414] shrink-0 w-[612px]" data-node-id="468:2932" data-name="Container">
                <div className="bg-[#e2eee6] border-[#dbe8df] border-b border-solid content-stretch flex items-center justify-between px-[13px] py-[9px] relative shrink-0 w-full" data-node-id="468:2933" data-name="Container">
                  <div className="bg-[#f7fbf7] content-stretch flex flex-col items-start px-[11px] py-[4px] relative rounded-[5px] shrink-0" data-node-id="468:2934" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#426452] text-[13px] whitespace-nowrap" data-node-id="468:2935">
                      Your practice
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:2936" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#426452] text-[13px] whitespace-pre" data-node-id="468:2937"><Icon name="minus" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="square" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="x" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                  </div>
                </div>
                <div className="bg-[#f4f9f5] border-[#dbe8df] border-b border-solid content-stretch flex gap-[11px] items-center px-[13px] py-[7px] relative shrink-0 w-[610px]" data-node-id="468:2938" data-name="Container">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#426452] text-[13px] whitespace-pre" data-node-id="468:2939"><Icon name="arrowLeft" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="refresh" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                  <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8e0] border-solid content-stretch flex flex-[517_0_0] flex-col items-start min-w-px px-[9px] py-[5px] relative rounded-[4px]" data-node-id="468:2940" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#426452] text-[13px] whitespace-nowrap" data-node-id="468:2941">
                      yourpractice.co.us
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start min-h-[274px] px-[28px] py-[25px] relative shrink-0 w-full" data-node-id="468:2942" data-name="Container">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:2943" data-name="Paragraph">
                    <p className="[word-break:break-word] font-inter font-bold leading-[17px] not-italic relative shrink-0 text-[#2d6e51] text-[12px] tracking-[1.2px] uppercase whitespace-nowrap" data-node-id="468:2944">
                      Google Maps listing
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col h-[43px] items-start pt-[7px] relative shrink-0 w-[554px]" data-node-id="468:2945" data-name="Container">
                    <p className="[word-break:break-word] font-manrope font-medium leading-[36px] relative shrink-0 text-[29px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.87px] whitespace-nowrap" data-node-id="468:2946">
                      Your Dental Clinic
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[14px] relative shrink-0 w-full" data-node-id="468:2947" data-name="Container:margin">
                    <div className="bg-[#f0f7f1] border border-[#dce9e0] border-solid content-stretch flex flex-col items-start px-[13px] py-[11px] relative rounded-[9px] shrink-0 w-full" data-node-id="468:2948" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:2949" data-name="Bold Text">
                        <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#214c37] text-[14px] whitespace-nowrap" data-node-id="468:2950">
                          Opening hours
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-center pt-[4px] relative shrink-0 w-full" data-node-id="468:2951" data-name="Container:margin">
                        <div className="border-[#deebe2] border-solid border-t content-stretch flex gap-[var(--spacing-2,8px)] items-center py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="468:2952" data-name="Container">
                          <div className="bg-[#6aab89] relative rounded-[3px] shrink-0 size-[6px]" data-node-id="468:2953" data-name="Italic Text" />
                          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:2954" data-name="Text">
                            <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#3c5b4b] text-[14px] whitespace-nowrap" data-node-id="468:2955">
                              Practice photos
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="border-[#deebe2] border-solid border-t content-stretch flex gap-[var(--spacing-2,8px)] items-center py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="468:2956" data-name="Container">
                        <div className="bg-[#6aab89] relative rounded-[3px] shrink-0 size-[6px]" data-node-id="468:2957" data-name="Italic Text" />
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:2958" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#3c5b4b] text-[14px] whitespace-nowrap" data-node-id="468:2959">
                            Services
                          </p>
                        </div>
                      </div>
                      <div className="border-[#deebe2] border-solid border-t content-stretch flex gap-[var(--spacing-2,8px)] items-center py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="468:2960" data-name="Container">
                        <div className="bg-[#6aab89] relative rounded-[3px] shrink-0 size-[6px]" data-node-id="468:2961" data-name="Italic Text" />
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:2962" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#3c5b4b] text-[14px] whitespace-nowrap" data-node-id="468:2963">
                            Monthly posts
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
      <div className="relative w-full shrink-0 shrink-0"><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col items-center" data-node-id="468:2964" data-name="Section:margin">
        <div className="content-stretch flex flex-col items-start max-w-[1249px] py-[58px] relative shrink-0 w-[1249px]" data-node-id="468:2965" data-name="Section">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:2966" data-name="Heading 2">
            <p className="[word-break:break-word] font-manrope font-medium leading-[51px] relative shrink-0 text-[44px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-1.672px] whitespace-nowrap" data-node-id="468:2967">
              What’s included
            </p>
          </div>
          <div className="content-stretch flex gap-[34px] items-start pt-[26px] relative shrink-0 w-full" data-node-id="468:2968" data-name="Container">
            <div className="border-[#c9dfd1] border-solid border-t content-stretch flex flex-[374.656_0_0] flex-col items-start min-w-px pb-[14px] pr-[19px] pt-[var(--spacing-4,16px)] relative" data-node-id="468:2969" data-name="Article">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:2970" data-name="Heading 3">
                <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.675px] whitespace-nowrap" data-node-id="468:2971">
                  Profile setup and optimization
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:2972" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--slate,#455a50)] w-[374.656px]" data-node-id="468:2973">
                  Review categories, services, hours, contact details and links so the listing reflects how your practice operates.
                </p>
              </div>
            </div>
            <div className="border-[#c9dfd1] border-solid border-t content-stretch flex flex-[374.672_0_0] flex-col items-start min-w-px pb-[14px] pr-[19px] pt-[var(--spacing-4,16px)] relative" data-node-id="468:2974" data-name="Article">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:2975" data-name="Heading 3">
                <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.675px] whitespace-nowrap" data-node-id="468:2976">
                  4 Google posts per month
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:2977" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--slate,#455a50)] w-[374.672px]" data-node-id="468:2978">
                  Plan short updates around treatments, practice news and useful information for patients.
                </p>
              </div>
            </div>
            <div className="border-[#c9dfd1] border-solid border-t content-stretch flex flex-[374.672_0_0] flex-col items-start min-w-px pb-[14px] pr-[19px] pt-[var(--spacing-4,16px)] relative" data-node-id="468:2979" data-name="Article">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:2980" data-name="Heading 3">
                <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.675px] whitespace-nowrap" data-node-id="468:2981">
                  Fresh practice photos
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:2982" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--slate,#455a50)] w-[374.672px]" data-node-id="468:2983">
                  Refresh the profile with approved images of your practice and team so patients know what to expect.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div></div>
      <div className="relative w-full shrink-0 shrink-0" style={{
      backgroundImage: "linear-gradient(176.8971818651816deg, rgb(248, 251, 248) 6.1733%, rgb(225, 238, 229) 93.827%)"
    }}><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col items-center" data-node-id="468:2984" data-name="Section">
        <div className="content-stretch flex flex-col items-start max-w-[1249px] py-[58px] relative shrink-0 w-[1249px]" data-node-id="468:2985" data-name="Container">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:2986" data-name="Heading 2">
            <p className="[word-break:break-word] font-manrope font-medium leading-[51px] relative shrink-0 text-[44px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-1.672px] whitespace-nowrap" data-node-id="468:2987">
              How it works
            </p>
          </div>
          <div className="content-stretch flex gap-[34px] h-[203px] items-start pt-[26px] relative shrink-0 w-full" data-node-id="468:2988" data-name="Container">
            <div className="border-[#c9dfd1] border-solid border-t content-stretch flex flex-[374.656_0_0] flex-col h-full items-start min-w-px pb-[14px] pr-[19px] pt-[var(--spacing-4,16px)] relative" data-node-id="468:2989" data-name="Article">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:2990" data-name="Text">
                <p className="[word-break:break-word] font-inter font-bold leading-[17px] not-italic relative shrink-0 text-[#2d6e51] text-[13px] tracking-[1.3px] uppercase whitespace-nowrap" data-node-id="468:2991">
                  01
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[38px] items-start pt-[7px] relative shrink-0 w-[374.656px]" data-node-id="468:2992" data-name="Heading 3">
                <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.675px] whitespace-nowrap" data-node-id="468:2993">
                  Review your profile
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:2994" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--slate,#455a50)] w-[374.656px]" data-node-id="468:2995">
                  Check ownership, business details, listing completeness and any obvious gaps.
                </p>
              </div>
            </div>
            <div className="border-[#c9dfd1] border-solid border-t content-stretch flex flex-[374.672_0_0] flex-col h-full items-start min-w-px pb-[14px] pr-[19px] pt-[var(--spacing-4,16px)] relative" data-node-id="468:2996" data-name="Article">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:2997" data-name="Text">
                <p className="[word-break:break-word] font-inter font-bold leading-[17px] not-italic relative shrink-0 text-[#2d6e51] text-[13px] tracking-[1.3px] uppercase whitespace-nowrap" data-node-id="468:2998">
                  02
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[38px] items-start pt-[7px] relative shrink-0 w-[374.672px]" data-node-id="468:2999" data-name="Heading 3">
                <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.675px] whitespace-nowrap" data-node-id="468:3000">
                  Update the essentials
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:3001" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--slate,#455a50)] w-[374.672px]" data-node-id="468:3002">
                  Organize services, add approved photos and make calling, visiting or booking easier.
                </p>
              </div>
            </div>
            <div className="border-[#c9dfd1] border-solid border-t content-stretch flex flex-[374.672_0_0] flex-col h-full items-start min-w-px pb-[14px] pr-[19px] pt-[var(--spacing-4,16px)] relative" data-node-id="468:3003" data-name="Article">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:3004" data-name="Text">
                <p className="[word-break:break-word] font-inter font-bold leading-[17px] not-italic relative shrink-0 text-[#2d6e51] text-[13px] tracking-[1.3px] uppercase whitespace-nowrap" data-node-id="468:3005">
                  03
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[38px] items-start pt-[7px] relative shrink-0 w-[374.672px]" data-node-id="468:3006" data-name="Heading 3">
                <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.675px] whitespace-nowrap" data-node-id="468:3007">
                  Keep it current
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:3008" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--slate,#455a50)] w-[374.672px]" data-node-id="468:3009">
                  Publish four updates per month and review listing details when your hours or services change.
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start pt-[22px] relative shrink-0 w-full" data-node-id="468:3010" data-name="Paragraph:margin">
            <div className="[word-break:break-word] bg-[#e4f1e8] h-[51px] leading-[25px] not-italic relative rounded-[9px] shrink-0 text-[#3a5a49] text-[16px] w-full whitespace-nowrap" data-node-id="468:3011" data-name="Paragraph">
              <p className="absolute font-inter font-bold left-[16px] top-[13px]" data-node-id="468:3012">
                What we track
              </p>
              <p className="absolute font-inter font-normal left-[143px] top-[13px]" data-node-id="468:3013">
                Profile completeness, listing activity and local Maps visibility.
              </p>
            </div>
          </div>
        </div>
      </div></div>
      <ServiceFaq slug="google-business-profile-management" />
      <div className="relative w-full shrink-0 shrink-0"><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col items-center pt-[52px]" data-node-id="470:7989" data-name="Section:margin">
        <div className="bg-[#14271f] border border-[#203a2d] border-solid content-stretch flex flex-col items-start max-w-[1249px] pb-[44px] pt-[39px] px-[26px] relative rounded-[18px] shrink-0 w-[1249px]" data-node-id="470:7990" data-name="Section">
          <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="470:7991" data-name="Heading 2">
            <p className="[word-break:break-word] font-manrope font-medium leading-[51px] relative shrink-0 text-[44px] text-[color:var(--color-text-secondary,white)] text-center tracking-[-1.672px] whitespace-nowrap" data-node-id="470:7992">
              See where your practice stands.
            </p>
          </div>
          <div className="content-stretch flex flex-col h-[35px] items-center pt-[9px] relative shrink-0 w-[1195px]" data-node-id="470:7993" data-name="Paragraph">
            <p className="[word-break:break-word] font-inter font-normal leading-[26px] not-italic relative shrink-0 text-[#e5f0e9] text-[17px] text-center whitespace-nowrap" data-node-id="470:7994">
              Start with a free audit of how your practice appears on Google Search, Maps and AI platforms.
            </p>
          </div>
          <div className="content-stretch cursor-pointer flex gap-[9px] h-[63px] items-start justify-center pt-[20px] relative shrink-0 w-[1195px]" data-node-id="470:7995" data-name="Container">
            <Link href="/free-audit" className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[var(--color-action-secondary-stroke,white)] border-solid content-stretch flex h-full items-center justify-center px-[17px] py-[10px] relative rounded-[40px] shrink-0" data-node-id="470:7996" data-name="Text">
              <p className="[word-break:break-word] font-inter font-bold leading-[21px] not-italic relative shrink-0 text-[#214d39] text-[15px] text-center whitespace-nowrap" data-node-id="470:7997">
                Free Audit
              </p>
            </Link>
            <Link href="/contact" className="border border-[#668478] border-solid content-stretch flex h-full items-center justify-center min-h-[40px] px-[15px] py-[var(--spacing-2,8px)] relative rounded-[32px] shrink-0" data-node-id="478:8610" data-name="Text">
              <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#f8fcf9] text-[13px] text-left whitespace-nowrap" data-node-id="478:8611">
                Get in touch
              </p>
            </Link>
          </div>
        </div>
      </div></div>
      <div className="relative w-full shrink-0 bg-white shrink-0"><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col h-[503px] items-center justify-end" data-node-id="584:19459">
        <div className="bg-[#0f1a16] content-stretch flex flex-col h-[409px] items-start pb-[36px] pt-[56px] px-[76px] relative shrink-0 w-full [box-shadow:0_0_0_100vmax_#0f1a16] [clip-path:inset(0_-100vmax)]" data-node-id="584:19460" data-name="Main Content - Hyclinics footer (Hyclinics · Footer redesign)">
          <div className="gap-x-[53px] gap-y-[53px] grid grid-cols-[____310px_144px_304px_372px] grid-rows-[_237px] relative shrink-0 w-full" data-node-id="584:19461" data-name="Container">
            <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:19462" data-name="Container">
              <Link href="/" className="content-stretch cursor-pointer flex items-start py-[8px] relative shrink-0 w-[160px]" data-node-id="584:19463" aria-label="HyClinics home">
                <div className="h-[28.24px] mr-[-75px] relative shrink-0 w-[124px]" data-node-id="584:19464" data-name="HyClinics · Home">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHyClinicsHome} />
                </div>
                <p className="[word-break:break-word] font-manrope font-bold leading-[normal] relative shrink-0 text-[20px] text-[color:var(--hyclinics-white,white)] text-left whitespace-nowrap" data-node-id="584:19465">
                  HyClinics
                </p>
              </Link>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19466" data-name="Content column">
                <p className="[word-break:break-word] font-inter font-normal leading-[24px] not-italic relative shrink-0 text-[#d4e8e4] text-[17px] w-[390px]" data-node-id="584:19467">
                  Good care deserves to be found.
                </p>
              </div>
              <div className="content-stretch cursor-pointer flex gap-[9px] h-[64px] items-start pt-[var(--spacing-6,24px)] relative shrink-0 w-[310px]" data-node-id="584:19468" data-name="Container">
                <Link href="/free-audit" className="bg-[#fbfdfc] border border-[#fbfdfc] border-solid content-stretch flex h-full items-center justify-center min-h-[40px] px-[15px] py-[var(--spacing-2,8px)] relative rounded-[32px] shrink-0" data-node-id="584:19469" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-bold leading-[20px] not-italic relative shrink-0 text-[13px] text-[color:var(--hyclinics-forest,#0f1a16)] text-left whitespace-nowrap" data-node-id="584:19470">
                    Free Audit
                  </p>
                </Link>
                <Link href="/contact" className="border border-[#668478] border-solid content-stretch flex h-full items-center justify-center min-h-[40px] px-[15px] py-[var(--spacing-2,8px)] relative rounded-[32px] shrink-0" data-node-id="584:19471" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#f8fcf9] text-[13px] text-left whitespace-nowrap" data-node-id="584:19472">
                    Get in touch
                  </p>
                </Link>
              </div>
            </div>
            <div className="col-2 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:19473" data-name="Section">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19474" data-name="Heading 2">
                <p className="[word-break:break-word] font-manrope font-medium leading-[23px] relative shrink-0 text-[#f7fcf9] text-[17px] whitespace-nowrap" data-node-id="584:19475">
                  Explore
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[10px] h-[154px] items-start pt-[14px] relative shrink-0 w-[144px]" data-node-id="584:19476" data-name="List">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19477" data-name="List Item">
                  <Link href="/services" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19478">
                    <p className="leading-[20px]">Services</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19479" data-name="List Item">
                  <Link href="/about" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19480">
                    <p className="leading-[20px]">About Us</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19481" data-name="List Item">
                  <Link href="/faq" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19482">
                    <p className="leading-[20px]">FAQs</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19483" data-name="List Item">
                  <Link href="/free-audit" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19484">
                    <p className="leading-[20px]">Free Audit</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19485" data-name="List Item">
                  <Link href="/leixir" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19486">
                    <p className="leading-[20px]">Leixir</p>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-3 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:19487" data-name="Section">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19488" data-name="Heading 2">
                <Link href="/services" className="[word-break:break-word] block cursor-pointer font-manrope font-medium leading-[0] relative shrink-0 text-[#f7fcf9] text-[17px] whitespace-nowrap" data-node-id="584:19489">
                  <p className="leading-[23px]">Services</p>
                </Link>
              </div>
              <div className="content-stretch flex flex-col gap-[10px] h-[214px] items-start pt-[14px] relative shrink-0 w-[304px]" data-node-id="584:19490" data-name="List">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19491" data-name="List Item">
                  <Link href="/services/dental-seo" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19492">
                    <p className="leading-[20px]">Dental SEO</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19493" data-name="List Item">
                  <Link href="/services/google-business-profile-management" className="contents"><p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19494">
                    Google Business Profile Management
                  </p></Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19495" data-name="List Item">
                  <Link href="/services/website-design-development" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19496">
                    <p className="leading-[20px]">{`Website Design & Development`}</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19497" data-name="List Item">
                  <Link href="/services/ai-search-visibility" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19498">
                    <p className="leading-[20px]">AI Search Visibility</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19499" data-name="List Item">
                  <Link href="/services/local-listings-visibility" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19500">
                    <p className="leading-[20px]">{`Local Listings & Visibility`}</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19501" data-name="List Item">
                  <Link href="/services/social-media-management" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19502">
                    <p className="leading-[20px]">Social Media Management</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19503" data-name="List Item">
                  <Link href="/services/monthly-performance-reports" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19504">
                    <p className="leading-[20px]">Monthly Performance Reports</p>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-4 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:19505" data-name="Section">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19506" data-name="Heading 2">
                <p className="[word-break:break-word] font-manrope font-medium leading-[23px] relative shrink-0 text-[#f7fcf9] text-[17px] whitespace-nowrap" data-node-id="584:19507">
                  Specialty Marketing
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[10px] h-[184px] items-start pt-[14px] relative shrink-0 w-[372px]" data-node-id="584:19508" data-name="List">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19509" data-name="List Item">
                  <Link href="/specialties/orthodontic-digital-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19510">
                    <p className="leading-[20px]">Orthodontic Digital Marketing</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19511" data-name="List Item">
                  <Link href="/specialties/endodontist-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19512">
                    <p className="leading-[20px]">Endodontist Marketing</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19513" data-name="List Item">
                  <Link href="/specialties/periodontist-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19514">
                    <p className="leading-[20px]">Periodontist Marketing</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19515" data-name="List Item">
                  <Link href="/specialties/oral-surgeon-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19516">
                    <p className="leading-[20px]">Oral Surgeon Marketing</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19517" data-name="List Item">
                  <Link href="/specialties/pediatric-dentist-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19518">
                    <p className="leading-[20px]">Pediatric Dentist Marketing</p>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-center pt-[37px] relative shrink-0 w-full" data-node-id="584:19519" data-name="Container:margin">
            <div className="border-[#4e6358] border-solid border-t content-stretch flex items-center justify-between pt-[22px] relative shrink-0 w-full" data-node-id="584:19520" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="584:19521" data-name="Paragraph">
                <a className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#cddfd5] text-[13px] whitespace-nowrap" data-node-id="584:19522">
                  <p className="leading-[20px]">© 2026 HyClinics</p>
                </a>
              </div>
              <div className="content-stretch flex gap-[25px] h-[20px] items-start relative shrink-0" data-node-id="584:19523" data-name="Container">
                <div className="content-stretch flex gap-[var(--spacing-6,24px)] h-full items-start relative shrink-0" data-node-id="584:19524" data-name="List - Social media">
                  <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:19525" data-name="List Item">
                    <a href="https://www.instagram.com/hyclinics/" target="_blank" rel="noreferrer" className="contents"><p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19526">
                      Instagram
                    </p></a>
                  </div>
                  <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:19527" data-name="List Item">
                    <a href="http://facebook.com/people/HyClinics/61595463295738/" target="_blank" rel="noreferrer" className="contents"><p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19528">
                      Facebook
                    </p></a>
                  </div>
                </div>
                <div className="border-[#4e6358] border-l border-solid content-stretch flex gap-[var(--spacing-6,24px)] h-full items-start pl-[25px] relative shrink-0" data-node-id="584:19529" data-name="List - Policies">
                  <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:19530" data-name="List Item">
                    <Link href="/privacy" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19531">
                      <p className="leading-[20px]">Privacy Policy</p>
                    </Link>
                  </div>
                  <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:19532" data-name="List Item">
                    <Link href="/terms" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19533">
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
      <GoogleBusinessProfileManagement />
    </div>;
}