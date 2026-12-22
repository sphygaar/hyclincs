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
function DentalSeo() {
  return <div className="bg-[var(--color-action-secondary-hover-bg,white)] content-stretch flex flex-col items-start relative w-full" data-node-id="468:2718" data-name="Dental SEO">
      <div className="relative w-full shrink-0 shrink-0" style={{
      backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1441 597' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(6.5 -43.2 -104.27 -15.689 656 432)'><stop stop-color='rgba(51,120,92,1)' offset='0.02'/><stop stop-color='rgba(87,147,111,1)' offset='0.43'/><stop stop-color='rgba(119,180,164,1)' offset='0.77'/><stop stop-color='rgba(158,199,188,1)' offset='0.88002'/><stop stop-color='rgba(196,217,212,1)' offset='0.99003'/></radialGradient></defs></svg>\")"
    }}><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col items-start pb-[67px] pt-[23px]" data-node-id="468:2719" data-name="Header">
        <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="468:2720" data-name="Navigation - Site navigation:margin">
          <NavPill />
        </div>
        <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="468:2735" data-name="Container:margin">
          <div className="content-stretch flex flex-col items-start max-w-[1249px] relative shrink-0 w-[1249px]" data-node-id="468:2736" data-name="Container">
            <div className="h-[83px] relative shrink-0 w-full" data-node-id="468:2737" data-name="Container">
              <Link href="/services" className="inline-flex items-center gap-[8px] rounded-full border border-white/40 bg-white/10 px-[16px] py-[8px] font-inter text-[14px] font-medium text-white"><Icon name="arrowLeft" className="inline-block h-[1em] w-[1em]" />All services</Link>
            </div>
            <div className="content-stretch flex gap-[53px] items-center relative shrink-0 w-full" data-node-id="468:2740" data-name="Container">
              <div className="content-stretch flex flex-[584_0_0] flex-col items-start min-w-px relative" data-node-id="468:2741" data-name="Container">
                <div className="content-stretch flex flex-col items-start max-w-[680px] relative shrink-0 w-full" data-node-id="468:2742" data-name="Heading 1">
                  <Link href="/services/dental-seo" className="contents"><p className="[word-break:break-word] font-manrope font-medium leading-[65.72px] relative shrink-0 text-[62px] text-[color:var(--color-text-secondary,white)] tracking-[-3.162px] whitespace-nowrap" data-node-id="468:2743">
                    Dental SEO
                  </p></Link>
                </div>
                <div className="content-stretch flex flex-col items-start max-w-[630px] pt-[17px] relative shrink-0 w-full" data-node-id="468:2744" data-name="Paragraph">
                  <p className="[word-break:break-word] font-inter font-normal leading-[30px] not-italic relative shrink-0 text-[#f3faf5] text-[20px] w-[584px]" data-node-id="468:2745">
                    Help nearby patients find your practice on Google when they search for the treatments you offer.
                  </p>
                </div>
                <div className="h-[67px] relative shrink-0 w-full" data-node-id="468:2746" data-name="Container">
                  <Link href="/free-audit" className="absolute bg-[var(--color-action-secondary-hover-bg,white)] border border-[var(--color-action-secondary-stroke,white)] border-solid content-stretch cursor-pointer flex h-[43px] items-center justify-center left-0 px-[17px] py-[10px] rounded-[40px] top-[24px]" data-node-id="468:2747" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-bold leading-[21px] not-italic relative shrink-0 text-[#214d39] text-[15px] text-left whitespace-nowrap" data-node-id="468:2748">
                      Free Audit
                    </p>
                  </Link>
                </div>
              </div>
              <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#bdd6c7] border-solid content-stretch flex flex-col h-[362px] items-start overflow-clip relative rounded-[16px] shadow-[0px_10px_27px_0px_#325e4414] shrink-0 w-[612px]" data-node-id="468:2749" data-name="Container">
                <div className="bg-[#e2eee6] border-[#dbe8df] border-b border-solid content-stretch flex items-center justify-between px-[13px] py-[9px] relative shrink-0 w-full" data-node-id="468:2750" data-name="Container">
                  <div className="bg-[#f7fbf7] content-stretch flex flex-col items-start px-[11px] py-[4px] relative rounded-[5px] shrink-0" data-node-id="468:2751" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#426452] text-[13px] whitespace-nowrap" data-node-id="468:2752">
                      Your practice
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:2753" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#426452] text-[13px] whitespace-pre" data-node-id="468:2754"><Icon name="minus" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="square" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="x" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                  </div>
                </div>
                <div className="bg-[#f4f9f5] border-[#dbe8df] border-b border-solid content-stretch flex gap-[11px] items-center px-[13px] py-[7px] relative shrink-0 w-[610px]" data-node-id="468:2755" data-name="Container">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#426452] text-[13px] whitespace-pre" data-node-id="468:2756"><Icon name="arrowLeft" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="refresh" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                  <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8e0] border-solid content-stretch flex flex-[517_0_0] flex-col items-start min-w-px px-[9px] py-[5px] relative rounded-[4px]" data-node-id="468:2757" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#426452] text-[13px] whitespace-nowrap" data-node-id="468:2758">
                      yourpractice.co.us
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start min-h-[274px] px-[28px] py-[25px] relative shrink-0 w-full" data-node-id="468:2759" data-name="Container">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:2760" data-name="Paragraph">
                    <p className="[word-break:break-word] font-inter font-bold leading-[17px] not-italic relative shrink-0 text-[#2d6e51] text-[12px] tracking-[1.2px] uppercase whitespace-nowrap" data-node-id="468:2761">
                      Local search preview
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col h-[43px] items-start pt-[7px] relative shrink-0 w-[554px]" data-node-id="468:2762" data-name="Container">
                    <p className="[word-break:break-word] font-manrope font-medium leading-[36px] relative shrink-0 text-[29px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.87px] whitespace-nowrap" data-node-id="468:2763">
                      dentist near me
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[14px] relative shrink-0 w-full" data-node-id="468:2764" data-name="Container:margin">
                    <div className="bg-[#f0f7f1] border border-[#dce9e0] border-solid content-stretch flex flex-col items-start px-[13px] py-[11px] relative rounded-[9px] shrink-0 w-full" data-node-id="468:2765" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:2766" data-name="Bold Text">
                        <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#214c37] text-[14px] whitespace-nowrap" data-node-id="468:2767">
                          Your Dental Clinic
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-center pt-[4px] relative shrink-0 w-full" data-node-id="468:2768" data-name="Container:margin">
                        <div className="border-[#deebe2] border-solid border-t content-stretch flex gap-[var(--spacing-2,8px)] items-center py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="468:2769" data-name="Container">
                          <div className="bg-[#6aab89] relative rounded-[3px] shrink-0 size-[6px]" data-node-id="468:2770" data-name="Italic Text" />
                          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:2771" data-name="Text">
                            <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#3c5b4b] text-[14px] whitespace-nowrap" data-node-id="468:2772">
                              Treatment pages
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="border-[#deebe2] border-solid border-t content-stretch flex gap-[var(--spacing-2,8px)] items-center py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="468:2773" data-name="Container">
                        <div className="bg-[#6aab89] relative rounded-[3px] shrink-0 size-[6px]" data-node-id="468:2774" data-name="Italic Text" />
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:2775" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#3c5b4b] text-[14px] whitespace-nowrap" data-node-id="468:2776">
                            Local search terms
                          </p>
                        </div>
                      </div>
                      <div className="border-[#deebe2] border-solid border-t content-stretch flex gap-[var(--spacing-2,8px)] items-center py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="468:2777" data-name="Container">
                        <div className="bg-[#6aab89] relative rounded-[3px] shrink-0 size-[6px]" data-node-id="468:2778" data-name="Italic Text" />
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:2779" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#3c5b4b] text-[14px] whitespace-nowrap" data-node-id="468:2780">
                            Technical checks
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
      <div className="relative w-full shrink-0 shrink-0"><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col items-center" data-node-id="468:2781" data-name="Section:margin">
        <div className="content-stretch flex flex-col items-start max-w-[1249px] py-[58px] relative shrink-0 w-[1249px]" data-node-id="468:2782" data-name="Section">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:2783" data-name="Heading 2">
            <p className="[word-break:break-word] font-manrope font-medium leading-[51px] relative shrink-0 text-[44px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-1.672px] whitespace-nowrap" data-node-id="468:2784">
              What’s included
            </p>
          </div>
          <div className="content-stretch flex gap-[34px] h-[207px] items-start pt-[26px] relative shrink-0 w-full" data-node-id="468:2785" data-name="Container">
            <div className="border-[#c9dfd1] border-solid border-t content-stretch flex flex-[374.656_0_0] flex-col h-full items-start min-w-px pb-[14px] pr-[19px] pt-[var(--spacing-4,16px)] relative" data-node-id="468:2786" data-name="Article">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:2787" data-name="Heading 3">
                <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.675px] whitespace-nowrap" data-node-id="468:2788">
                  Local keyword research
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:2789" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--slate,#455a50)] w-[374.656px]" data-node-id="468:2790">
                  Map the searches people use to find treatment in your area, from general dental care to the procedures your practice offers.
                </p>
              </div>
            </div>
            <div className="border-[#c9dfd1] border-solid border-t content-stretch flex flex-[374.672_0_0] flex-col h-full items-start min-w-px pb-[14px] pr-[19px] pt-[var(--spacing-4,16px)] relative" data-node-id="468:2791" data-name="Article">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:2792" data-name="Heading 3">
                <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.675px] whitespace-nowrap" data-node-id="468:2793">
                  Treatment page optimization
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:2794" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--slate,#455a50)] w-[374.672px]" data-node-id="468:2795">
                  Improve page titles, headings and internal links. Make treatment information and the next step easy to find.
                </p>
              </div>
            </div>
            <div className="border-[#c9dfd1] border-solid border-t content-stretch flex flex-[374.672_0_0] flex-col h-full items-start min-w-px pb-[14px] pr-[19px] pt-[var(--spacing-4,16px)] relative" data-node-id="468:2796" data-name="Article">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:2797" data-name="Heading 3">
                <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.675px] whitespace-nowrap" data-node-id="468:2798">
                  Technical SEO checks
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:2799" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--slate,#455a50)] w-[374.672px]" data-node-id="468:2800">
                  Review crawlability, indexability and page performance. Prioritize issues that make pages harder to discover or use.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div></div>
      <div className="relative w-full shrink-0 shrink-0" style={{
      backgroundImage: "linear-gradient(176.8971818651816deg, rgb(248, 251, 248) 6.1733%, rgb(225, 238, 229) 93.827%)"
    }}><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col items-center" data-node-id="468:2801" data-name="Section">
        <div className="content-stretch flex flex-col items-start max-w-[1249px] py-[58px] relative shrink-0 w-[1249px]" data-node-id="468:2802" data-name="Container">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:2803" data-name="Heading 2">
            <p className="[word-break:break-word] font-manrope font-medium leading-[51px] relative shrink-0 text-[44px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-1.672px] whitespace-nowrap" data-node-id="468:2804">
              How it works
            </p>
          </div>
          <div className="content-stretch flex gap-[34px] h-[203px] items-start pt-[26px] relative shrink-0 w-full" data-node-id="468:2805" data-name="Container">
            <div className="border-[#c9dfd1] border-solid border-t content-stretch flex flex-[374.656_0_0] flex-col h-full items-start min-w-px pb-[14px] pr-[19px] pt-[var(--spacing-4,16px)] relative" data-node-id="468:2806" data-name="Article">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:2807" data-name="Text">
                <p className="[word-break:break-word] font-inter font-bold leading-[17px] not-italic relative shrink-0 text-[#2d6e51] text-[13px] tracking-[1.3px] uppercase whitespace-nowrap" data-node-id="468:2808">
                  01
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[38px] items-start pt-[7px] relative shrink-0 w-[374.656px]" data-node-id="468:2809" data-name="Heading 3">
                <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.675px] whitespace-nowrap" data-node-id="468:2810">
                  Set the baseline
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:2811" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--slate,#455a50)] w-[374.656px]" data-node-id="468:2812">
                  Review local search visibility, priority treatments and competing practices.
                </p>
              </div>
            </div>
            <div className="border-[#c9dfd1] border-solid border-t content-stretch flex flex-[374.672_0_0] flex-col h-full items-start min-w-px pb-[14px] pr-[19px] pt-[var(--spacing-4,16px)] relative" data-node-id="468:2813" data-name="Article">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:2814" data-name="Text">
                <p className="[word-break:break-word] font-inter font-bold leading-[17px] not-italic relative shrink-0 text-[#2d6e51] text-[13px] tracking-[1.3px] uppercase whitespace-nowrap" data-node-id="468:2815">
                  02
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[38px] items-start pt-[7px] relative shrink-0 w-[374.672px]" data-node-id="468:2816" data-name="Heading 3">
                <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.675px] whitespace-nowrap" data-node-id="468:2817">
                  Improve priority pages
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:2818" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--slate,#455a50)] w-[374.672px]" data-node-id="468:2819">
                  Make the highest-priority pages clearer, easier to navigate and better aligned with relevant searches.
                </p>
              </div>
            </div>
            <div className="border-[#c9dfd1] border-solid border-t content-stretch flex flex-[374.672_0_0] flex-col h-full items-start min-w-px pb-[14px] pr-[19px] pt-[var(--spacing-4,16px)] relative" data-node-id="468:2820" data-name="Article">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:2821" data-name="Text">
                <p className="[word-break:break-word] font-inter font-bold leading-[17px] not-italic relative shrink-0 text-[#2d6e51] text-[13px] tracking-[1.3px] uppercase whitespace-nowrap" data-node-id="468:2822">
                  03
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[38px] items-start pt-[7px] relative shrink-0 w-[374.672px]" data-node-id="468:2823" data-name="Heading 3">
                <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-0.675px] whitespace-nowrap" data-node-id="468:2824">
                  Track progress
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:2825" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[color:var(--slate,#455a50)] w-[374.672px]" data-node-id="468:2826">
                  Review search and Maps visibility over time and use the findings to plan the next round of improvements.
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start pt-[22px] relative shrink-0 w-full" data-node-id="468:2827" data-name="Paragraph:margin">
            <div className="[word-break:break-word] bg-[#e4f1e8] h-[51px] leading-[25px] not-italic relative rounded-[9px] shrink-0 text-[#3a5a49] text-[16px] w-full whitespace-nowrap" data-node-id="468:2828" data-name="Paragraph">
              <p className="absolute font-inter font-bold left-[16px] top-[13px]" data-node-id="468:2829">
                What we track
              </p>
              <p className="absolute font-inter font-normal left-[143px] top-[13px]" data-node-id="468:2830">
                Search rankings and the visibility of priority treatment pages.
              </p>
            </div>
          </div>
        </div>
      </div></div>
      <ServiceFaq slug="dental-seo" />
      <div className="relative w-full shrink-0 shrink-0"><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col items-center pt-[52px]" data-node-id="470:7977" data-name="Section:margin">
        <div className="bg-[#14271f] border border-[#203a2d] border-solid content-stretch flex flex-col items-start max-w-[1249px] pb-[44px] pt-[39px] px-[26px] relative rounded-[18px] shrink-0 w-[1249px]" data-node-id="470:7978" data-name="Section">
          <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="470:7979" data-name="Heading 2">
            <p className="[word-break:break-word] font-manrope font-medium leading-[51px] relative shrink-0 text-[44px] text-[color:var(--color-text-secondary,white)] text-center tracking-[-1.672px] whitespace-nowrap" data-node-id="470:7980">
              See where your practice stands.
            </p>
          </div>
          <div className="content-stretch flex flex-col h-[35px] items-center pt-[9px] relative shrink-0 w-[1195px]" data-node-id="470:7981" data-name="Paragraph">
            <p className="[word-break:break-word] font-inter font-normal leading-[26px] not-italic relative shrink-0 text-[#e5f0e9] text-[17px] text-center whitespace-nowrap" data-node-id="470:7982">
              Start with a free audit of how your practice appears on Google Search, Maps and AI platforms.
            </p>
          </div>
          <div className="content-stretch cursor-pointer flex gap-[9px] h-[63px] items-start justify-center pt-[20px] relative shrink-0 w-[1195px]" data-node-id="470:7983" data-name="Container">
            <Link href="/free-audit" className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[var(--color-action-secondary-stroke,white)] border-solid content-stretch flex h-full items-center justify-center px-[17px] py-[10px] relative rounded-[40px] shrink-0" data-node-id="470:7984" data-name="Text">
              <p className="[word-break:break-word] font-inter font-bold leading-[21px] not-italic relative shrink-0 text-[#214d39] text-[15px] text-center whitespace-nowrap" data-node-id="470:7985">
                Free Audit
              </p>
            </Link>
            <Link href="/contact" className="border border-[#668478] border-solid content-stretch flex h-full items-center justify-center min-h-[40px] px-[15px] py-[var(--spacing-2,8px)] relative rounded-[32px] shrink-0" data-node-id="478:8613" data-name="Text">
              <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#f8fcf9] text-[13px] text-left whitespace-nowrap" data-node-id="478:8614">
                Get in touch
              </p>
            </Link>
          </div>
        </div>
      </div></div>
      <div className="relative w-full shrink-0 bg-white shrink-0"><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col h-[503px] items-center justify-end" data-node-id="584:19381">
        <div className="bg-[#0f1a16] content-stretch flex flex-col h-[409px] items-start pb-[36px] pt-[56px] px-[76px] relative shrink-0 w-full [box-shadow:0_0_0_100vmax_#0f1a16] [clip-path:inset(0_-100vmax)]" data-node-id="584:19382" data-name="Main Content - Hyclinics footer (Hyclinics · Footer redesign)">
          <div className="gap-x-[53px] gap-y-[53px] grid grid-cols-[____310px_144px_304px_372px] grid-rows-[_237px] relative shrink-0 w-full" data-node-id="584:19383" data-name="Container">
            <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:19384" data-name="Container">
              <Link href="/" className="content-stretch cursor-pointer flex items-start py-[8px] relative shrink-0 w-[160px]" data-node-id="584:19385" aria-label="HyClinics home">
                <div className="h-[28.24px] mr-[-75px] relative shrink-0 w-[124px]" data-node-id="584:19386" data-name="HyClinics · Home">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHyClinicsHome} />
                </div>
                <p className="[word-break:break-word] font-manrope font-bold leading-[normal] relative shrink-0 text-[20px] text-[color:var(--hyclinics-white,white)] text-left whitespace-nowrap" data-node-id="584:19387">
                  HyClinics
                </p>
              </Link>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19388" data-name="Content column">
                <p className="[word-break:break-word] font-inter font-normal leading-[24px] not-italic relative shrink-0 text-[#d4e8e4] text-[17px] w-[390px]" data-node-id="584:19389">
                  Good care deserves to be found.
                </p>
              </div>
              <div className="content-stretch cursor-pointer flex gap-[9px] h-[64px] items-start pt-[var(--spacing-6,24px)] relative shrink-0 w-[310px]" data-node-id="584:19390" data-name="Container">
                <Link href="/free-audit" className="bg-[#fbfdfc] border border-[#fbfdfc] border-solid content-stretch flex h-full items-center justify-center min-h-[40px] px-[15px] py-[var(--spacing-2,8px)] relative rounded-[32px] shrink-0" data-node-id="584:19391" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-bold leading-[20px] not-italic relative shrink-0 text-[13px] text-[color:var(--hyclinics-forest,#0f1a16)] text-left whitespace-nowrap" data-node-id="584:19392">
                    Free Audit
                  </p>
                </Link>
                <Link href="/contact" className="border border-[#668478] border-solid content-stretch flex h-full items-center justify-center min-h-[40px] px-[15px] py-[var(--spacing-2,8px)] relative rounded-[32px] shrink-0" data-node-id="584:19393" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#f8fcf9] text-[13px] text-left whitespace-nowrap" data-node-id="584:19394">
                    Get in touch
                  </p>
                </Link>
              </div>
            </div>
            <div className="col-2 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:19395" data-name="Section">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19396" data-name="Heading 2">
                <p className="[word-break:break-word] font-manrope font-medium leading-[23px] relative shrink-0 text-[#f7fcf9] text-[17px] whitespace-nowrap" data-node-id="584:19397">
                  Explore
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[10px] h-[154px] items-start pt-[14px] relative shrink-0 w-[144px]" data-node-id="584:19398" data-name="List">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19399" data-name="List Item">
                  <Link href="/services" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19400">
                    <p className="leading-[20px]">Services</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19401" data-name="List Item">
                  <Link href="/about" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19402">
                    <p className="leading-[20px]">About Us</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19403" data-name="List Item">
                  <Link href="/faq" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19404">
                    <p className="leading-[20px]">FAQs</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19405" data-name="List Item">
                  <Link href="/free-audit" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19406">
                    <p className="leading-[20px]">Free Audit</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19407" data-name="List Item">
                  <Link href="/leixir" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19408">
                    <p className="leading-[20px]">Leixir</p>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-3 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:19409" data-name="Section">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19410" data-name="Heading 2">
                <Link href="/services" className="[word-break:break-word] block cursor-pointer font-manrope font-medium leading-[0] relative shrink-0 text-[#f7fcf9] text-[17px] whitespace-nowrap" data-node-id="584:19411">
                  <p className="leading-[23px]">Services</p>
                </Link>
              </div>
              <div className="content-stretch flex flex-col gap-[10px] h-[214px] items-start pt-[14px] relative shrink-0 w-[304px]" data-node-id="584:19412" data-name="List">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19413" data-name="List Item">
                  <Link href="/services/dental-seo" className="contents"><p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19414">
                    Dental SEO
                  </p></Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19415" data-name="List Item">
                  <Link href="/services/google-business-profile-management" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19416">
                    <p className="leading-[20px]">Google Business Profile Management</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19417" data-name="List Item">
                  <Link href="/services/website-design-development" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19418">
                    <p className="leading-[20px]">{`Website Design & Development`}</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19419" data-name="List Item">
                  <Link href="/services/ai-search-visibility" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19420">
                    <p className="leading-[20px]">AI Search Visibility</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19421" data-name="List Item">
                  <Link href="/services/local-listings-visibility" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19422">
                    <p className="leading-[20px]">{`Local Listings & Visibility`}</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19423" data-name="List Item">
                  <Link href="/services/social-media-management" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19424">
                    <p className="leading-[20px]">Social Media Management</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19425" data-name="List Item">
                  <Link href="/services/monthly-performance-reports" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19426">
                    <p className="leading-[20px]">Monthly Performance Reports</p>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-4 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:19427" data-name="Section">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19428" data-name="Heading 2">
                <p className="[word-break:break-word] font-manrope font-medium leading-[23px] relative shrink-0 text-[#f7fcf9] text-[17px] whitespace-nowrap" data-node-id="584:19429">
                  Specialty Marketing
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[10px] h-[184px] items-start pt-[14px] relative shrink-0 w-[372px]" data-node-id="584:19430" data-name="List">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19431" data-name="List Item">
                  <Link href="/specialties/orthodontic-digital-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19432">
                    <p className="leading-[20px]">Orthodontic Digital Marketing</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19433" data-name="List Item">
                  <Link href="/specialties/endodontist-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19434">
                    <p className="leading-[20px]">Endodontist Marketing</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19435" data-name="List Item">
                  <Link href="/specialties/periodontist-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19436">
                    <p className="leading-[20px]">Periodontist Marketing</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19437" data-name="List Item">
                  <Link href="/specialties/oral-surgeon-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19438">
                    <p className="leading-[20px]">Oral Surgeon Marketing</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19439" data-name="List Item">
                  <Link href="/specialties/pediatric-dentist-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19440">
                    <p className="leading-[20px]">Pediatric Dentist Marketing</p>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-center pt-[37px] relative shrink-0 w-full" data-node-id="584:19441" data-name="Container:margin">
            <div className="border-[#4e6358] border-solid border-t content-stretch flex items-center justify-between pt-[22px] relative shrink-0 w-full" data-node-id="584:19442" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="584:19443" data-name="Paragraph">
                <a className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#cddfd5] text-[13px] whitespace-nowrap" data-node-id="584:19444">
                  <p className="leading-[20px]">© 2026 HyClinics</p>
                </a>
              </div>
              <div className="content-stretch flex gap-[25px] h-[20px] items-start relative shrink-0" data-node-id="584:19445" data-name="Container">
                <div className="content-stretch flex gap-[var(--spacing-6,24px)] h-full items-start relative shrink-0" data-node-id="584:19446" data-name="List - Social media">
                  <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:19447" data-name="List Item">
                    <a href="https://www.instagram.com/hyclinics/" target="_blank" rel="noreferrer" className="contents"><p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19448">
                      Instagram
                    </p></a>
                  </div>
                  <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:19449" data-name="List Item">
                    <a href="http://facebook.com/people/HyClinics/61595463295738/" target="_blank" rel="noreferrer" className="contents"><p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19450">
                      Facebook
                    </p></a>
                  </div>
                </div>
                <div className="border-[#4e6358] border-l border-solid content-stretch flex gap-[var(--spacing-6,24px)] h-full items-start pl-[25px] relative shrink-0" data-node-id="584:19451" data-name="List - Policies">
                  <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:19452" data-name="List Item">
                    <Link href="/privacy" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19453">
                      <p className="leading-[20px]">Privacy Policy</p>
                    </Link>
                  </div>
                  <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:19454" data-name="List Item">
                    <Link href="/terms" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19455">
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
      <DentalSeo />
    </div>;
}