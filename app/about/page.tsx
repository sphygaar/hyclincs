import Link from "next/link";
import { NavPill } from "@/components/SiteNav";
/*fullbleed*/
const imgImage1 = "/assets/452614ad1a44ef1d.png";
const imgImage2 = "/assets/3c0b1ab3b6212a15.png";
const imgContainer = "/assets/b3c68184a96f0607.png";
const imgContainer1 = "/assets/b98696036a49dd00.png";
const imgText = "/assets/c70314df313d7a92.png";
const imgText1 = "/assets/86ff260d14519f2f.png";
const imgText2 = "/assets/110118e622c8371a.png";
const imgText3 = "/assets/1277d53265c1a883.png";
const imgText4 = "/assets/89fcc5dd32e77a93.png";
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
function AboutUs() {
  return <div className="content-stretch flex flex-col items-start relative w-full" data-node-id="471:67" data-name="About Us">
      <div className="relative w-full shrink-0 shrink-0" style={{
      backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1441 455' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(6.5 -32.925 -104.27 -11.957 656 329.25)'><stop stop-color='rgba(51,120,92,1)' offset='0.02'/><stop stop-color='rgba(87,147,111,1)' offset='0.43'/><stop stop-color='rgba(119,180,164,1)' offset='0.77'/><stop stop-color='rgba(158,199,188,1)' offset='0.88002'/><stop stop-color='rgba(196,217,212,1)' offset='0.99003'/></radialGradient></defs></svg>\")"
    }}><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col items-start pt-[23px]" data-node-id="471:68" data-name="Header">
        <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="471:103" data-name="Navigation - Site navigation:margin">
          <NavPill />
        </div>
        <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="471:104" data-name="Container:margin">
          <div className="content-stretch flex items-center justify-center pb-[74px] pt-[68px] relative shrink-0 w-[1249px]" data-node-id="471:89" data-name="Container">
            <div className="content-stretch flex flex-[675_0_0] flex-col items-center justify-center min-w-px relative" data-node-id="471:90" data-name="Container">
              <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-full" data-node-id="471:91" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#e8f8ec] text-[0px] tracking-[1.1px] uppercase whitespace-nowrap" data-node-id="471:92">
                  <span className="leading-[17px] text-[24px]">Abo</span>
                  <span className="leading-[17px] text-[24px]">u</span>
                  <span className="leading-[17px] text-[24px]">t Us</span>
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[74px] items-center justify-center pt-[var(--spacing-2,8px)] relative shrink-0 w-[675px]" data-node-id="471:94" data-name="Heading 1">
                <p className="[word-break:break-word] font-manrope font-medium leading-[50px] relative shrink-0 text-[62px] text-[color:var(--color-text-secondary,white)] whitespace-nowrap" data-node-id="471:95">
                  About HyClinics
                </p>
              </div>
              <div className="content-stretch flex flex-col items-center justify-center pt-[17px] relative shrink-0" data-node-id="471:101" data-name="Paragraph:margin">
                <p className="[word-break:break-word] font-inter font-normal leading-[30px] not-italic relative shrink-0 text-[#f3faf5] text-[20px] text-center w-[640px]" data-node-id="471:98">
                  We believe the care you put into your practice should come through online, too. That’s why our creative, marketing and technology experts focus exclusively on helping dental practices like yours get discovered, recognized and chosen.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div></div>
      <div className="relative w-full shrink-0 bg-[var(--color-action-secondary-hover-bg,white)] shrink-0"><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col gap-[50px] h-[504px] items-start pb-[82px] pt-[74px] px-[96px]" data-node-id="507:16227" data-name="Main Content - Hyclinics · Your first three months and beyond (HyClinics · Roadmap)">
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="507:16228">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="507:16229" data-name="Header">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="507:16230" data-name="Paragraph">
              <p className="[word-break:break-word] font-inter font-bold leading-[18px] not-italic relative shrink-0 text-[#255440] text-[16px] tracking-[1.05px] uppercase whitespace-nowrap" data-node-id="507:16231">
                THE RESULTS WE WORK FOR
              </p>
            </div>
            <div className="content-stretch flex flex-col h-[58px] items-start pt-[7px] relative shrink-0 w-[1249px]" data-node-id="507:16232" data-name="Heading 1">
              <p className="[word-break:break-word] font-manrope font-medium leading-[40px] relative shrink-0 text-[#15231c] text-[42px] whitespace-nowrap" data-node-id="507:16233">
                Where your practice shows up
              </p>
            </div>
          </div>
        </div>
        <div className="border border-[#d9e9df] border-solid content-stretch flex items-center pb-[30px] pl-[var(--spacing-8,32px)] pr-[30px] pt-[31px] relative rounded-[26px] shrink-0 w-[1249px]" data-node-id="554:12697" style={{
          backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1249 280' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(5.6339 -20.261 -90.38 -7.3585 568.59 202.61)'><stop stop-color='rgba(51,120,92,1)' offset='0.02'/><stop stop-color='rgba(87,147,111,1)' offset='0.43'/><stop stop-color='rgba(119,180,164,1)' offset='0.77'/><stop stop-color='rgba(158,199,188,1)' offset='0.88002'/><stop stop-color='rgba(196,217,212,1)' offset='0.99003'/></radialGradient></defs></svg>\")"
        }} data-name="Section - What we deliver in 3 months">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-[1186px]" data-node-id="554:12698">
            <div className="content-stretch flex gap-[40px] items-center justify-center relative shrink-0" data-node-id="554:12699" data-name="Container">
              <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#e5eee8] border-solid content-stretch drop-shadow-[0px_4px_7px_#294b3912] flex flex-col items-start min-h-[216px] p-[10px] relative rounded-[17px] shrink-0 w-[267px]" data-node-id="554:12700" data-name="Article">
                <div className="h-[117px] overflow-clip relative rounded-[10px] shrink-0 w-full" data-node-id="554:12701" data-name="Container">
                  <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[117px] left-1/2 rounded-[10px] top-1/2 w-[245px]" data-node-id="554:12702" data-name="image 1">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgImage1} />
                  </div>
                </div>
                <div className="content-stretch flex flex-col h-[52px] items-start min-h-[41px] pt-[11px] px-[5px] relative shrink-0 w-[245px]" data-node-id="554:12703" data-name="Heading 3">
                  <p className="[word-break:break-word] font-manrope font-bold leading-[20.4px] relative shrink-0 text-[#15231c] text-[17px] tracking-[-0.25px] whitespace-nowrap" data-node-id="554:12704">
                    Top 3 on Google Maps
                  </p>
                </div>
                <div className="content-stretch flex flex-col h-[26px] items-start px-[5px] py-[3px] relative shrink-0 w-[245px]" data-node-id="554:12705" data-name="Paragraph">
                  <p className="[word-break:break-word] font-inter font-normal leading-[19.5px] not-italic relative shrink-0 text-[#4d6257] text-[13px] whitespace-nowrap" data-node-id="554:12706">
                    Visibility goal
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col h-[217px] items-center justify-center relative shrink-0 w-[267px]" data-node-id="554:12707" data-name="Article:margin">
                <div className="absolute bg-[var(--color-action-secondary-hover-bg,white)] border border-[#e5eee8] border-solid content-stretch drop-shadow-[0px_4px_7px_#294b3912] flex flex-col items-start left-0 min-h-[216px] p-[10px] rounded-[17px] top-[-1px] w-[267px]" data-node-id="554:12708" data-name="Article">
                  <div className="content-stretch flex flex-col h-[117px] items-center justify-center overflow-clip px-[var(--spacing-4,16px)] py-[14px] relative rounded-[10px] shrink-0 w-full" data-node-id="554:12709" style={{
                    backgroundImage: "linear-gradient(156.73283226631605deg, rgb(211, 232, 223) 2.3594%, rgb(230, 241, 233) 97.641%)"
                  }} data-name="Container">
                    <div className="h-[117px] relative shrink-0 w-[245px]" data-node-id="554:12710" data-name="image 2">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage2} />
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col h-[52px] items-start min-h-[41px] pt-[11px] px-[5px] relative shrink-0 w-[245px]" data-node-id="554:12711" data-name="Heading 3">
                    <p className="[word-break:break-word] font-manrope font-bold leading-[20.4px] relative shrink-0 text-[#15231c] text-[17px] tracking-[-0.25px] whitespace-nowrap" data-node-id="554:12712">
                      Page 1 on Google Search
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col h-[26px] items-start px-[5px] py-[3px] relative shrink-0 w-[245px]" data-node-id="554:12713" data-name="Paragraph">
                    <p className="[word-break:break-word] font-inter font-normal leading-[19.5px] not-italic relative shrink-0 text-[#4d6257] text-[13px] whitespace-nowrap" data-node-id="554:12714">
                      Visibility goal
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex h-[217px] items-start relative shrink-0 w-[267px]" data-node-id="554:12715" data-name="Article:margin">
                <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#e5eee8] border-solid content-stretch drop-shadow-[0px_4px_7px_#294b3912] flex flex-col items-start min-h-[216px] p-[10px] relative rounded-[17px] shrink-0 w-[267px]" data-node-id="554:12716" data-name="Article">
                  <div className="content-stretch flex flex-col h-[117px] items-start p-[14px] relative rounded-[10px] shrink-0 w-full" data-node-id="554:12717" data-name="Container">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgContainer} />
                  </div>
                  <div className="content-stretch flex flex-col items-start min-h-[41px] pt-[11px] px-[5px] relative shrink-0 w-[245px]" data-node-id="554:12718" data-name="Heading 3">
                    <p className="[word-break:break-word] font-manrope font-bold leading-[20.4px] relative shrink-0 text-[#15231c] text-[17px] tracking-[-0.25px] w-[235px]" data-node-id="554:12719">
                      Recommended by AI Platforms
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col h-[26px] items-start px-[5px] py-[3px] relative shrink-0 w-[245px]" data-node-id="554:12720" data-name="Paragraph">
                    <p className="[word-break:break-word] font-inter font-normal leading-[19.5px] not-italic relative shrink-0 text-[#4d6257] text-[13px] whitespace-nowrap" data-node-id="554:12721">
                      Visibility goal
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex h-[217px] items-start relative shrink-0 w-[267px]" data-node-id="554:12722" data-name="Article:margin">
                <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#e5eee8] border-solid content-stretch drop-shadow-[0px_4px_7px_#294b3912] flex flex-col items-start min-h-[216px] p-[10px] relative rounded-[17px] shrink-0 w-[267px]" data-node-id="554:12723" data-name="Article">
                  <div className="content-stretch flex flex-col h-[117px] items-start p-[14px] relative rounded-[10px] shrink-0 w-full" data-node-id="554:12724" data-name="Container">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgContainer1} />
                  </div>
                  <div className="content-stretch flex flex-col items-start min-h-[41px] pt-[11px] px-[5px] relative shrink-0 w-[245px]" data-node-id="554:12725" data-name="Heading 3">
                    <p className="[word-break:break-word] font-manrope font-bold leading-[20.4px] relative shrink-0 text-[#15231c] text-[17px] tracking-[-0.25px] w-[235px]" data-node-id="554:12726">
                      A Consistent Brand on Social
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col h-[26px] items-start px-[5px] py-[3px] relative shrink-0 w-[245px]" data-node-id="554:12727" data-name="Paragraph">
                    <p className="[word-break:break-word] font-inter font-normal leading-[19.5px] not-italic relative shrink-0 text-[#4d6257] text-[13px] whitespace-nowrap" data-node-id="554:12728">
                      Visibility goal
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div></div>
      <div className="relative w-full shrink-0 shrink-0" style={{
      backgroundImage: "linear-gradient(6.92821615189132e-7deg, rgb(51, 120, 92) 1.8138%, rgb(87, 147, 111) 19.339%, rgb(196, 217, 212) 57.577%, rgb(255, 255, 255) 90.689%)"
    }}><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col items-center" data-node-id="471:105" data-name="Section">
        <div className="content-stretch flex flex-col items-start py-[58px] relative shrink-0 w-[1249px]" data-node-id="471:106" data-name="Container">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="471:107" data-name="Heading 2">
            <p className="[word-break:break-word] font-manrope font-medium leading-[51px] relative shrink-0 text-[44px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-1.672px] whitespace-nowrap" data-node-id="471:108">
              Our Approach
            </p>
          </div>
          <div className="content-stretch flex gap-[22px] h-[225px] items-start pt-[var(--spacing-6,24px)] relative shrink-0 w-full" data-node-id="471:110" data-name="Container">
            <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#deeae2] border-solid content-stretch flex flex-[353.656_0_0] flex-col h-full items-start min-w-px pb-[25px] pt-[var(--spacing-6,24px)] px-[23px] relative rounded-[13px]" data-node-id="471:111" data-name="Article">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="471:112" data-name="Heading 3">
                <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.675px] whitespace-nowrap" data-node-id="471:113">
                  Think local
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="471:115" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--slate,#455a50)] w-[353.656px]" data-node-id="471:116">
                  We understand how people in your neighborhood search for a dentist and help them find you.
                </p>
              </div>
            </div>
            <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#deeae2] border-solid content-stretch flex flex-[353.672_0_0] flex-col h-full items-start min-w-px pb-[25px] pt-[var(--spacing-6,24px)] px-[23px] relative rounded-[13px]" data-node-id="471:119" data-name="Article">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="471:120" data-name="Heading 3">
                <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.675px] whitespace-nowrap" data-node-id="471:121">
                  Make it easy to choose
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="471:122" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--slate,#455a50)] w-[353.672px]" data-node-id="471:123">
                  We make sure your website and listings clearly communicate what you offer, when you’re open and how to reach you.
                </p>
              </div>
            </div>
            <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#deeae2] border-solid content-stretch flex flex-[353.672_0_0] flex-col h-full items-start min-w-px pb-[25px] pt-[var(--spacing-6,24px)] px-[23px] relative rounded-[13px]" data-node-id="471:125" data-name="Article">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="471:126" data-name="Heading 3">
                <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.675px] whitespace-nowrap" data-node-id="471:127">
                  Track progress over time
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="471:128" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--slate,#455a50)] w-[353.672px]" data-node-id="471:129">
                  We track your online visibility from the first audit and share what’s improving and where to focus next, every month.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div></div>
      <div className="relative w-full shrink-0 bg-white shrink-0"><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col items-center" data-node-id="471:133" data-name="Section">
        <div className="content-stretch flex flex-col items-start py-[58px] relative shrink-0 w-[1249px]" data-node-id="471:134" data-name="Container">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="471:135" data-name="Heading 2">
            <p className="[word-break:break-word] font-manrope font-medium leading-[51px] relative shrink-0 text-[44px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-1.672px] whitespace-nowrap" data-node-id="471:136">
              How HyClinics Works
            </p>
          </div>
          <div className="content-stretch flex gap-[22px] items-start pt-[var(--spacing-6,24px)] relative shrink-0 w-full" data-node-id="471:137" data-name="Container">
            <div className="border border-[#deeae2] border-solid content-stretch flex flex-[353.656_0_0] flex-col items-start min-w-px pb-[25px] pt-[var(--spacing-6,24px)] px-[23px] relative rounded-[13px]" data-node-id="471:138" style={{
              backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 401.66 173' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(29.766 11.2 -30.087 20.732 104 61)'><stop stop-color='rgba(51,120,92,1)' offset='0'/><stop stop-color='rgba(77,138,112,1)' offset='0.18468'/><stop stop-color='rgba(103,155,133,1)' offset='0.36936'/><stop stop-color='rgba(154,190,173,1)' offset='0.73872'/><stop stop-color='rgba(114,164,136,1)' offset='1'/></radialGradient></defs></svg>\")"
            }} data-name="Article">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="471:139" data-name="Heading 3">
                <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-white,white)] tracking-[-0.675px] whitespace-nowrap" data-node-id="471:140">
                  Understand your practice
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="471:141" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--chalk,#f0f3ef)] w-[353.656px]" data-node-id="471:142">
                  We begin with a free audit of your online presence, local competition and opportunities for growth.
                </p>
              </div>
            </div>
            <div className="border border-[#deeae2] border-solid content-stretch flex flex-[353.672_0_0] flex-col items-start min-w-px pb-[25px] pt-[var(--spacing-6,24px)] px-[23px] relative rounded-[13px]" data-node-id="471:144" style={{
              backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 401.67 173' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(29.767 11.2 -30.088 20.732 104 61)'><stop stop-color='rgba(51,120,92,1)' offset='0'/><stop stop-color='rgba(77,138,112,1)' offset='0.18468'/><stop stop-color='rgba(103,155,133,1)' offset='0.36936'/><stop stop-color='rgba(154,190,173,1)' offset='0.73872'/><stop stop-color='rgba(114,164,136,1)' offset='1'/></radialGradient></defs></svg>\")"
            }} data-name="Article">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="471:145" data-name="Heading 3">
                <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-white,white)] tracking-[-0.675px] whitespace-nowrap" data-node-id="471:146">
                  Create a tailored plan
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="471:147" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--chalk,#f0f3ef)] w-[353.672px]" data-node-id="471:148">
                  We develop a strategy for your practice and prepare your website updates, listings and social media content.
                </p>
              </div>
            </div>
            <div className="border border-[#deeae2] border-solid content-stretch flex flex-[353.672_0_0] flex-col items-start min-w-px pb-[25px] pt-[var(--spacing-6,24px)] px-[23px] relative rounded-[13px]" data-node-id="471:150" style={{
              backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 401.67 173' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(29.767 11.2 -30.088 20.732 104 61)'><stop stop-color='rgba(51,120,92,1)' offset='0'/><stop stop-color='rgba(77,138,112,1)' offset='0.18468'/><stop stop-color='rgba(103,155,133,1)' offset='0.36936'/><stop stop-color='rgba(154,190,173,1)' offset='0.73872'/><stop stop-color='rgba(114,164,136,1)' offset='1'/></radialGradient></defs></svg>\")"
            }} data-name="Article">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="471:151" data-name="Heading 3">
                <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-white,white)] tracking-[-0.675px] whitespace-nowrap" data-node-id="471:152">
                  Review and refine
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="471:153" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--chalk,#f0f3ef)] w-[353.672px]" data-node-id="471:154">
                  You approve what goes live. We monitor results, share monthly reports and refine your strategy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div></div>
      <div className="relative w-full shrink-0 shrink-0" style={{
      backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1441 1150' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(-20.5 66.34 78.467 35.651 639 324.4)'><stop stop-color='rgba(51,120,92,1)' offset='0.02'/><stop stop-color='rgba(87,147,111,1)' offset='0.43'/><stop stop-color='rgba(119,180,164,1)' offset='0.77'/><stop stop-color='rgba(158,199,188,1)' offset='0.88002'/><stop stop-color='rgba(196,217,212,1)' offset='0.99003'/></radialGradient></defs></svg>\")"
    }}><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col items-center" data-node-id="471:158" data-name="Section">
        <div className="content-stretch flex flex-col items-start py-[58px] relative shrink-0 w-[1249px]" data-node-id="471:159" data-name="Container">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="471:160" data-name="Header">
            <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="471:161" data-name="Paragraph">
              <p className="[word-break:break-word] font-inter font-bold leading-[17px] not-italic relative shrink-0 text-[24px] text-[color:var(--hyclinics-sage,#c1d5cc)] text-center tracking-[1.1px] uppercase whitespace-nowrap" data-node-id="471:162">
                Our People
              </p>
            </div>
            <div className="content-stretch flex flex-col h-[57px] items-center pt-[6px] relative shrink-0 w-[1249px]" data-node-id="471:163" data-name="Heading 2">
              <p className="[word-break:break-word] font-manrope font-medium leading-[51px] relative shrink-0 text-[44px] text-[color:var(--hyclinics-white,white)] text-center tracking-[-1.672px] whitespace-nowrap" data-node-id="471:164">
                The team behind HyClinics
              </p>
            </div>
            <div className="content-stretch flex flex-col items-center pt-[9px] relative shrink-0 w-full" data-node-id="471:168" data-name="Paragraph:margin">
              <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--chalk,#f0f3ef)] text-center w-[650px]" data-node-id="471:166">
                Meet the people who bring together creativity, technology and an understanding of dentistry to make your practice better known.
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-col h-[66px] items-start pt-[35px] relative shrink-0 w-[1249px]" data-node-id="471:169" data-name="Heading 3">
            <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-white,white)] tracking-[-0.675px] whitespace-nowrap" data-node-id="471:170">
              Meet the founder
            </p>
          </div>
          <div className="content-stretch flex flex-col items-center pt-[14px] relative shrink-0 w-full" data-node-id="471:256" data-name="Container:margin">
            <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#deebe1] border-solid content-stretch flex gap-[23px] h-[184px] items-center p-[20px] relative rounded-[13px] shrink-0 w-full" data-node-id="471:171" data-name="Container">
              <div className="relative rounded-[52.5px] shrink-0 size-[105px]" data-node-id="471:172" data-name="Text">
                <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[52.5px]">
                  <img alt="" className="absolute left-[0.42%] max-w-none size-full top-[0.42%]" src={imgText} />
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-[761px]" data-node-id="471:173" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="471:174" data-name="Heading 4">
                  <li className="ms-[calc(var(--list-marker-font-size,0)*1.5*0)]">
                    <span className="leading-[31px] text-[25px]">Gurmeet Bindra</span>
                  </li>
                </div>
                <div className="content-stretch flex flex-col h-[32px] items-start pt-[4px] relative shrink-0 w-[761px]" data-node-id="471:176" data-name="Paragraph">
                  <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--slate,#455a50)] whitespace-nowrap" data-node-id="471:177">
                    CEO
                  </p>
                </div>
                <div className="content-stretch flex flex-col h-[32px] items-start pt-[4px] relative shrink-0 w-[761px]" data-node-id="471:178" data-name="Paragraph">
                  <p className="[word-break:break-word] font-inter font-normal italic leading-[28px] relative shrink-0 text-[18px] text-[color:var(--slate,#455a50)] w-[1059px]" data-node-id="471:179" style={{
                    fontVariationSettings: '"slnt" -14'
                  }}>
                    Serial tech entrepreneur with 25+ years of building enterprise service businesses from the ground up. Ran his last venture, a teleconferencing services company, for 18 years and grew it from zero to market leader in India.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col h-[59px] items-start pt-[28px] relative shrink-0 w-[1249px]" data-node-id="471:183" data-name="Heading 3">
            <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-white,white)] tracking-[-0.675px] whitespace-nowrap" data-node-id="471:184">
              Meet the team
            </p>
          </div>
          <div className="content-stretch flex gap-[18px] h-[286px] items-start pt-[14px] relative shrink-0 w-full" data-node-id="471:185" data-name="Container">
            <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#deebe1] border-solid content-stretch flex flex-[362.328_0_0] flex-col h-[253px] items-start min-w-px p-[20px] relative rounded-[13px]" data-node-id="471:186" data-name="Container">
              <div className="relative rounded-[30px] shrink-0 size-[60px]" data-node-id="471:187" data-name="Text">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgText1} />
              </div>
              <div className="content-stretch flex flex-col h-[36px] items-start pt-[10px] relative shrink-0 w-[362.328px]" data-node-id="471:188" data-name="Heading 4">
                <li className="ms-[calc(var(--list-marker-font-size,0)*1.5*0)]">
                  <span className="leading-[26px] text-[20px]">Rohit Sharma</span>
                </li>
              </div>
              <div className="content-stretch flex flex-col h-[26px] items-start pt-[4px] relative shrink-0 w-[362.328px]" data-node-id="471:191" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[22px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] whitespace-nowrap" data-node-id="471:192">
                  CTO
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[26px] items-start pt-[4px] relative shrink-0 w-[362.328px]" data-node-id="471:194" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[22px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] w-[562px]" data-node-id="471:195">
                  Tech innovator who has founded and led technology and AI ventures, including Zini.ai, a medical AI bot, and Drishti, a cataract-screening app. Official AI mentor at IIT Indore and PGI Chandigarh, featured by IndiaAI, CNBC and Forbes India.
                </p>
              </div>
            </div>
            <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#deebe1] border-solid content-stretch flex flex-[362.344_0_0] flex-col h-[253px] items-start min-w-px p-[20px] relative rounded-[13px]" data-node-id="471:199" data-name="Container">
              <div className="relative rounded-[30px] shrink-0 size-[60px]" data-node-id="471:200" data-name="Text">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgText2} />
              </div>
              <div className="content-stretch flex flex-col h-[36px] items-start pt-[10px] relative shrink-0 w-[362.344px]" data-node-id="471:201" data-name="Heading 4">
                <li className="ms-[calc(var(--list-marker-font-size,0)*1.5*0)]">
                  <span className="leading-[26px] text-[20px]">Pooja Sahgal</span>
                </li>
              </div>
              <div className="content-stretch flex flex-col h-[26px] items-start pt-[4px] relative shrink-0 w-[362.344px]" data-node-id="471:203" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[22px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] whitespace-nowrap" data-node-id="471:204">
                  Marketing Leader, CMO
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[26px] items-start pt-[4px] relative shrink-0 w-[362.344px]" data-node-id="471:205" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[22px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] w-[566px]" data-node-id="471:206">{`Marketing leader with 25+ years of building brands across beauty, wellness and food in India, the UK and globally. Delivered 2.5x growth for Maybelline at L'Oréal India and 3x growth in Kellogg's Kids business in India.`}</p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[18px] h-[286px] items-start pt-[12px] relative shrink-0 w-full" data-node-id="471:221" data-name="Container">
            <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#deebe1] border-solid content-stretch flex flex-[362.328_0_0] flex-col h-[253px] items-start min-w-px p-[20px] relative rounded-[13px]" data-node-id="471:222" data-name="Container">
              <div className="relative rounded-[30px] shrink-0 size-[60px]" data-node-id="471:223" data-name="Text">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgText3} />
              </div>
              <div className="content-stretch flex flex-col h-[36px] items-start pt-[10px] relative shrink-0 w-[362.328px]" data-node-id="471:224" data-name="Heading 4">
                <li className="ms-[calc(var(--list-marker-font-size,0)*1.5*0)]">
                  <span className="leading-[26px] text-[20px]">Balu Mahendra</span>
                </li>
              </div>
              <div className="content-stretch flex flex-col h-[26px] items-start pt-[4px] relative shrink-0 w-[362.328px]" data-node-id="471:226" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[22px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] whitespace-nowrap" data-node-id="471:227">{`SEO & AI Search Expert`}</p>
              </div>
              <div className="content-stretch flex flex-col h-[26px] items-start pt-[4px] relative shrink-0 w-[362.328px]" data-node-id="471:228" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[22px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] w-[571px]" data-node-id="471:229">
                  14+ years in SEO, taking websites from zero to millions of visitors. Builds the programs that earn brands like Symbolab and LitCharts visibility in ChatGPT and Google AI Overviews.
                </p>
              </div>
            </div>
            <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#deebe1] border-solid content-stretch flex flex-[362.344_0_0] flex-col h-[253px] items-start min-w-px p-[20px] relative rounded-[13px]" data-node-id="471:233" data-name="Container">
              <div className="relative rounded-[30px] shrink-0 size-[60px]" data-node-id="471:234" data-name="Text">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgText4} />
              </div>
              <div className="content-stretch flex flex-col h-[36px] items-start pt-[10px] relative shrink-0 w-[362.344px]" data-node-id="471:235" data-name="Heading 4">
                <li className="ms-[calc(var(--list-marker-font-size,0)*1.5*0)]">
                  <span className="leading-[26px] text-[20px]">Harsh Tiwari</span>
                </li>
              </div>
              <div className="content-stretch flex flex-col h-[26px] items-start pt-[4px] relative shrink-0 w-[362.344px]" data-node-id="471:237" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[22px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] whitespace-nowrap" data-node-id="471:238">{`Sr. Engineer & AI Enthusiast`}</p>
              </div>
              <div className="content-stretch flex flex-col h-[26px] items-start pt-[4px] relative shrink-0 w-[362.344px]" data-node-id="471:239" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[22px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] w-[578px]" data-node-id="471:240">
                  Builds AI agents and full-stack systems that connect language models with real product workflows, with a focus on agentic AI, real-time pipelines and scalable SaaS backends.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div></div>
      <div className="relative w-full shrink-0 bg-white shrink-0"><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col items-center pt-[52px]" data-node-id="470:8087" data-name="Section:margin">
        <div className="bg-[#14271f] border border-[#203a2d] border-solid content-stretch flex flex-col items-start max-w-[1249px] pb-[44px] pt-[39px] px-[26px] relative rounded-[18px] shrink-0 w-[1249px]" data-node-id="470:8088" data-name="Section">
          <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="470:8089" data-name="Heading 2">
            <p className="[word-break:break-word] font-manrope font-medium leading-[51px] relative shrink-0 text-[44px] text-[color:var(--color-text-secondary,white)] text-center tracking-[-1.672px] whitespace-nowrap" data-node-id="470:8090">
              See where your practice stands.
            </p>
          </div>
          <div className="content-stretch flex flex-col h-[35px] items-center pt-[9px] relative shrink-0 w-[1195px]" data-node-id="470:8091" data-name="Paragraph">
            <p className="[word-break:break-word] font-inter font-normal leading-[26px] not-italic relative shrink-0 text-[#e5f0e9] text-[17px] text-center whitespace-nowrap" data-node-id="470:8092">
              Start with a free audit of how your practice appears on Google Search, Maps and AI platforms.
            </p>
          </div>
          <div className="content-stretch cursor-pointer flex gap-[9px] h-[63px] items-start justify-center pt-[20px] relative shrink-0 w-[1195px]" data-node-id="470:8093" data-name="Container">
            <Link href="/free-audit" className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[var(--color-action-secondary-stroke,white)] border-solid content-stretch flex h-full items-center justify-center px-[17px] py-[10px] relative rounded-[40px] shrink-0" data-node-id="470:8094" data-name="Text">
              <p className="[word-break:break-word] font-inter font-bold leading-[21px] not-italic relative shrink-0 text-[#214d39] text-[15px] text-center whitespace-nowrap" data-node-id="470:8095">
                Free Audit
              </p>
            </Link>
            <Link href="/contact" className="border border-[#668478] border-solid content-stretch flex h-full items-center justify-center min-h-[40px] px-[15px] py-[var(--spacing-2,8px)] relative rounded-[32px] shrink-0" data-node-id="478:8592" data-name="Text">
              <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#f8fcf9] text-[13px] text-left whitespace-nowrap" data-node-id="478:8593">
                Get in touch
              </p>
            </Link>
          </div>
        </div>
      </div></div>
      <div className="relative w-full shrink-0 bg-white shrink-0"><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col h-[503px] items-center justify-end" data-node-id="584:19927">
        <div className="bg-[#0f1a16] content-stretch flex flex-col h-[409px] items-start pb-[36px] pt-[56px] px-[76px] relative shrink-0 w-full [box-shadow:0_0_0_100vmax_#0f1a16] [clip-path:inset(0_-100vmax)]" data-node-id="584:19928" data-name="Main Content - Hyclinics footer (Hyclinics · Footer redesign)">
          <div className="gap-x-[53px] gap-y-[53px] grid grid-cols-[____310px_144px_304px_372px] grid-rows-[_237px] relative shrink-0 w-full" data-node-id="584:19929" data-name="Container">
            <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:19930" data-name="Container">
              <Link href="/" className="content-stretch cursor-pointer flex items-start py-[8px] relative shrink-0 w-[160px]" data-node-id="584:19931" aria-label="HyClinics home">
                <div className="h-[28.24px] mr-[-75px] relative shrink-0 w-[124px]" data-node-id="584:19932" data-name="HyClinics · Home">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHyClinicsHome} />
                </div>
                <p className="[word-break:break-word] font-manrope font-bold leading-[normal] relative shrink-0 text-[20px] text-[color:var(--hyclinics-white,white)] text-left whitespace-nowrap" data-node-id="584:19933">
                  HyClinics
                </p>
              </Link>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19934" data-name="Content column">
                <p className="[word-break:break-word] font-inter font-normal leading-[24px] not-italic relative shrink-0 text-[#d4e8e4] text-[17px] w-[390px]" data-node-id="584:19935">
                  Good care deserves to be found.
                </p>
              </div>
              <div className="content-stretch cursor-pointer flex gap-[9px] h-[64px] items-start pt-[var(--spacing-6,24px)] relative shrink-0 w-[310px]" data-node-id="584:19936" data-name="Container">
                <Link href="/free-audit" className="bg-[#fbfdfc] border border-[#fbfdfc] border-solid content-stretch flex h-full items-center justify-center min-h-[40px] px-[15px] py-[var(--spacing-2,8px)] relative rounded-[32px] shrink-0" data-node-id="584:19937" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-bold leading-[20px] not-italic relative shrink-0 text-[13px] text-[color:var(--hyclinics-forest,#0f1a16)] text-left whitespace-nowrap" data-node-id="584:19938">
                    Free Audit
                  </p>
                </Link>
                <Link href="/contact" className="border border-[#668478] border-solid content-stretch flex h-full items-center justify-center min-h-[40px] px-[15px] py-[var(--spacing-2,8px)] relative rounded-[32px] shrink-0" data-node-id="584:19939" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#f8fcf9] text-[13px] text-left whitespace-nowrap" data-node-id="584:19940">
                    Get in touch
                  </p>
                </Link>
              </div>
            </div>
            <div className="col-2 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:19941" data-name="Section">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19942" data-name="Heading 2">
                <p className="[word-break:break-word] font-manrope font-medium leading-[23px] relative shrink-0 text-[#f7fcf9] text-[17px] whitespace-nowrap" data-node-id="584:19943">
                  Explore
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[10px] h-[154px] items-start pt-[14px] relative shrink-0 w-[144px]" data-node-id="584:19944" data-name="List">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19945" data-name="List Item">
                  <Link href="/services" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19946">
                    <p className="leading-[20px]">Services</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19947" data-name="List Item">
                  <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19948">
                    About Us
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19949" data-name="List Item">
                  <Link href="/faq" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19950">
                    <p className="leading-[20px]">FAQs</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19951" data-name="List Item">
                  <Link href="/free-audit" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19952">
                    <p className="leading-[20px]">Free Audit</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19953" data-name="List Item">
                  <Link href="/leixir" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19954">
                    <p className="leading-[20px]">Leixir</p>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-3 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:19955" data-name="Section">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19956" data-name="Heading 2">
                <Link href="/services" className="[word-break:break-word] block cursor-pointer font-manrope font-medium leading-[0] relative shrink-0 text-[#f7fcf9] text-[17px] whitespace-nowrap" data-node-id="584:19957">
                  <p className="leading-[23px]">Services</p>
                </Link>
              </div>
              <div className="content-stretch flex flex-col gap-[10px] h-[214px] items-start pt-[14px] relative shrink-0 w-[304px]" data-node-id="584:19958" data-name="List">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19959" data-name="List Item">
                  <Link href="/services/dental-seo" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19960">
                    <p className="leading-[20px]">Dental SEO</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19961" data-name="List Item">
                  <Link href="/services/google-business-profile-management" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19962">
                    <p className="leading-[20px]">Google Business Profile Management</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19963" data-name="List Item">
                  <Link href="/services/website-design-development" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19964">
                    <p className="leading-[20px]">{`Website Design & Development`}</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19965" data-name="List Item">
                  <Link href="/services/ai-search-visibility" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19966">
                    <p className="leading-[20px]">AI Search Visibility</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19967" data-name="List Item">
                  <Link href="/services/local-listings-visibility" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19968">
                    <p className="leading-[20px]">{`Local Listings & Visibility`}</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19969" data-name="List Item">
                  <Link href="/services/social-media-management" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19970">
                    <p className="leading-[20px]">Social Media Management</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19971" data-name="List Item">
                  <Link href="/services/monthly-performance-reports" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19972">
                    <p className="leading-[20px]">Monthly Performance Reports</p>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-4 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:19973" data-name="Section">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19974" data-name="Heading 2">
                <p className="[word-break:break-word] font-manrope font-medium leading-[23px] relative shrink-0 text-[#f7fcf9] text-[17px] whitespace-nowrap" data-node-id="584:19975">
                  Specialty Marketing
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[10px] h-[184px] items-start pt-[14px] relative shrink-0 w-[372px]" data-node-id="584:19976" data-name="List">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19977" data-name="List Item">
                  <Link href="/specialties/orthodontic-digital-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19978">
                    <p className="leading-[20px]">Orthodontic Digital Marketing</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19979" data-name="List Item">
                  <Link href="/specialties/endodontist-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19980">
                    <p className="leading-[20px]">Endodontist Marketing</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19981" data-name="List Item">
                  <Link href="/specialties/periodontist-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19982">
                    <p className="leading-[20px]">Periodontist Marketing</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19983" data-name="List Item">
                  <Link href="/specialties/oral-surgeon-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19984">
                    <p className="leading-[20px]">Oral Surgeon Marketing</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19985" data-name="List Item">
                  <Link href="/specialties/pediatric-dentist-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19986">
                    <p className="leading-[20px]">Pediatric Dentist Marketing</p>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-center pt-[37px] relative shrink-0 w-full" data-node-id="584:19987" data-name="Container:margin">
            <div className="border-[#4e6358] border-solid border-t content-stretch flex items-center justify-between pt-[22px] relative shrink-0 w-full" data-node-id="584:19988" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="584:19989" data-name="Paragraph">
                <a className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#cddfd5] text-[13px] whitespace-nowrap" data-node-id="584:19990">
                  <p className="leading-[20px]">© 2026 HyClinics</p>
                </a>
              </div>
              <div className="content-stretch flex gap-[25px] h-[20px] items-start relative shrink-0" data-node-id="584:19991" data-name="Container">
                <div className="content-stretch flex gap-[var(--spacing-6,24px)] h-full items-start relative shrink-0" data-node-id="584:19992" data-name="List - Social media">
                  <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:19993" data-name="List Item">
                    <a href="https://www.instagram.com/hyclinics/" target="_blank" rel="noreferrer" className="contents"><p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19994">
                      Instagram
                    </p></a>
                  </div>
                  <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:19995" data-name="List Item">
                    <a href="http://facebook.com/people/HyClinics/61595463295738/" target="_blank" rel="noreferrer" className="contents"><p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19996">
                      Facebook
                    </p></a>
                  </div>
                </div>
                <div className="border-[#4e6358] border-l border-solid content-stretch flex gap-[var(--spacing-6,24px)] h-full items-start pl-[25px] relative shrink-0" data-node-id="584:19997" data-name="List - Policies">
                  <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:19998" data-name="List Item">
                    <Link href="/privacy" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19999">
                      <p className="leading-[20px]">Privacy Policy</p>
                    </Link>
                  </div>
                  <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:20000" data-name="List Item">
                    <Link href="/terms" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:20001">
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
      <AboutUs />
    </div>;
}