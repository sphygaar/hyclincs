import Link from "next/link";
import { Icon } from "@/components/Icons";
import { NavPill } from "@/components/SiteNav";
/*fullbleed*/
const imgImageDentalClinicPracticePhoto = "/assets/f6c1b5d4463c0fd6.png";
const imgImageAPatientAtADentalPractice = "/assets/b6a5660efbe3b81b.png";
const imgContainer = "/assets/5155b09e4abbdcc7.png";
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
function ServicesPage() {
  return <div className="bg-[var(--color-action-secondary-hover-bg,white)] content-stretch flex flex-col items-start relative w-full" data-node-id="468:3267" data-name="Services Page">
      <div className="relative w-full shrink-0 shrink-0" style={{
      backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1441 479' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(6.5 -34.661 -104.27 -12.588 656 346.61)'><stop stop-color='rgba(51,120,92,1)' offset='0.02'/><stop stop-color='rgba(87,147,111,1)' offset='0.43'/><stop stop-color='rgba(119,180,164,1)' offset='0.77'/><stop stop-color='rgba(158,199,188,1)' offset='0.88002'/><stop stop-color='rgba(196,217,212,1)' offset='0.99003'/></radialGradient></defs></svg>\")"
    }}><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col items-start pt-[23px]" data-node-id="468:3268" data-name="Header">
        <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="468:3269" data-name="Navigation - Site navigation:margin">
          <NavPill />
        </div>
        <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="468:3284" data-name="Container:margin">
          <div className="content-stretch flex flex-col gap-[10px] items-start max-w-[1249px] pb-[91px] pt-[81px] relative shrink-0 w-[1249px]" data-node-id="468:3285" data-name="Container">
            <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="468:3286" data-name="Paragraph">
              <p className="[word-break:break-word] font-inter font-bold leading-[17px] not-italic relative shrink-0 text-[#e8f8ec] text-[24px] text-center tracking-[1.1px] uppercase whitespace-nowrap" data-node-id="468:3287">
                Services
              </p>
            </div>
            <div className="content-stretch flex flex-col items-center pt-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="468:3288" data-name="Heading 1:margin">
              <div className="content-stretch flex flex-col items-center max-w-[940px] relative shrink-0 w-[940px]" data-node-id="468:3289" data-name="Heading 1">
                <div className="[word-break:break-word] font-manrope font-medium leading-[0] relative shrink-0 text-[62px] text-[color:var(--color-text-secondary,white)] text-center whitespace-nowrap" data-node-id="468:3290">
                  <p className="leading-[50px] mb-0">How Hyclinics helps</p>
                  <p className="leading-[50px]">dental practices.</p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-center pt-[17px] relative shrink-0 w-full" data-node-id="468:3291" data-name="Paragraph:margin">
              <p className="[word-break:break-word] font-inter font-normal leading-[30px] not-italic relative shrink-0 text-[#f3faf5] text-[20px] text-center w-[630px]" data-node-id="468:3292">
                We help dental practices improve their online visibility, attract more patients, and grow their business.
              </p>
            </div>
          </div>
        </div>
      </div></div>
      <div className="relative w-full shrink-0 shrink-0"><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col gap-[66px] items-center pt-[62px]" data-node-id="468:6559" data-name="Container">
        <div className="content-stretch flex gap-[66px] items-center relative shrink-0" data-node-id="468:6560" data-name="Section">
          <div className="content-stretch flex gap-[18px] items-start relative shrink-0 w-[428px]" data-node-id="468:6561" data-name="Container">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-[28px]" data-node-id="468:6562" data-name="Text">
              <p className="[word-break:break-word] font-inter font-bold leading-[28px] not-italic relative shrink-0 text-[#24694d] text-[14px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6563">
                01
              </p>
            </div>
            <div className="content-stretch flex flex-[382_0_0] flex-col items-start min-w-px relative" data-node-id="468:6564" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6565" data-name="Heading 2">
                <Link href="/services/dental-seo" className="contents"><p className="[word-break:break-word] font-inter font-bold leading-[30px] not-italic relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6566">
                  Dental SEO
                </p></Link>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[11px] relative shrink-0 w-full" data-node-id="468:6567" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[17px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] w-[382px]" data-node-id="468:6568">
                  Help nearby patients find your practice on Google when they search for the treatments you offer.
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[43px] items-start pt-[15px] relative shrink-0 w-[382px]" data-node-id="468:6569" data-name="Heading 3">
                <p className="[word-break:break-word] font-inter font-bold leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6570">{`What's included`}</p>
              </div>
              <div className="content-stretch flex flex-col items-start pl-[20px] relative shrink-0 w-full" data-node-id="468:6571" data-name="List">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6572" data-name="List Item">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6573" data-name="Container">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6574">
                      Local keyword research
                    </p>
                  </div>
                  <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="468:6575" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6576">
                      •
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6577" data-name="List Item">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6578" data-name="Container">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6579">
                      Treatment page optimization
                    </p>
                  </div>
                  <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="468:6580" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6581">
                      •
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6582" data-name="List Item">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6583" data-name="Container">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6584">
                      Technical SEO checks
                    </p>
                  </div>
                  <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="468:6585" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6586">
                      •
                    </p>
                  </div>
                </div>
              </div>
              <Link href="/services/dental-seo" className="content-stretch cursor-pointer flex flex-col h-[41px] items-start pt-[13px] relative shrink-0 w-[382px]" data-node-id="468:6587" data-name="Paragraph">
                <div className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#24694d] text-[15px] text-left tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6588">
                  <p className="leading-[28px]">Explore service <Icon name="arrowRight" className="inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                </div>
              </Link>
            </div>
          </div>
          <div className="bg-[#fbfdfb] border border-[#c9dbd1] border-solid content-stretch flex flex-col h-[537px] items-start overflow-clip relative rounded-[14px] shrink-0 w-[755px]" data-node-id="468:6589" data-name="Dental SEO browser visual">
            <div className="bg-[#e3eee7] border-[#dce8e0] border-b border-solid content-stretch flex h-[43px] items-center justify-between px-[15px] relative shrink-0 w-full" data-node-id="468:6590" data-name="Container">
              <div className="bg-[#f5faf6] content-stretch flex flex-col items-start px-[13px] py-[5px] relative rounded-[5px] shrink-0" data-node-id="468:6591" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6592">
                  Your practice
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:6593" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[17px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="468:6594"><Icon name="minus" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="square" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="x" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
              </div>
            </div>
            <div className="bg-[#f5f9f6] border-[#dce8e0] border-b border-solid content-stretch flex gap-[12px] h-[43px] items-center px-[15px] relative shrink-0 w-[753px]" data-node-id="468:6595" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:6596" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="468:6597"><Icon name="arrowLeft" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="refresh" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
              </div>
              <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8e0] border-solid content-stretch flex flex-[651_0_0] flex-col items-start min-w-px px-[11px] py-[6px] relative rounded-[6px]" data-node-id="468:6598" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#52665b] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6599">
                  yourpractice.co.us
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start pb-[var(--spacing-6,24px)] pt-[20px] px-[25px] relative shrink-0 w-full" data-node-id="468:6600" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6601" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-bold leading-[18px] not-italic relative shrink-0 text-[#247052] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] uppercase whitespace-nowrap" data-node-id="468:6602">
                  Search visibility
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[40px] items-start pt-[3px] relative shrink-0 w-[703px]" data-node-id="468:6603" data-name="Heading 3">
                <Link href="/services/dental-seo" className="contents"><p className="[word-break:break-word] font-inter font-bold leading-[37px] not-italic relative shrink-0 text-[31px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6604">
                  Dental SEO
                </p></Link>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[13px] relative shrink-0 w-full" data-node-id="468:6605" data-name="Container:margin">
                <div className="gap-x-[13px] gap-y-[13px] grid grid-cols-[__392.58px_297.41px] grid-rows-[_297px] relative shrink-0 w-full" data-node-id="468:6606" data-name="Container">
                  <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8df] border-solid col-1 content-stretch flex flex-col items-start justify-self-stretch p-[15px] relative rounded-[11px] row-1 self-stretch shrink-0" data-node-id="468:6607" data-name="Container">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6608" data-name="Heading 4">
                      <p className="[word-break:break-word] font-inter font-bold leading-[22px] not-italic relative shrink-0 text-[16px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6609">
                        Local keyword research
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col items-start pt-[9px] relative shrink-0 w-full" data-node-id="468:6610" data-name="Container:margin">
                      <div className="bg-[#f2f7f3] border border-[#dce7df] border-solid content-stretch flex flex-col items-start px-[10px] py-[7px] relative rounded-[22px] shrink-0 w-full" data-node-id="468:6611" data-name="Container">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[13px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="468:6612"><Icon name="seo" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" />Dentist near me</p>
                      </div>
                    </div>
                    <div className="border-[#eaf0ea] border-b border-solid content-stretch flex flex-col items-start px-[2px] py-[9px] relative shrink-0 w-full" data-node-id="468:6613" data-name="Container">
                      <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[13px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6614">
                        Your Practice · Dental Care
                      </p>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6615" data-name="Small">
                        <p className="[word-break:break-word] font-inter font-normal leading-[17px] not-italic relative shrink-0 text-[#2c6b50] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6616">
                          yourpractice.co.us
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6617" data-name="Paragraph">
                        <p className="[word-break:break-word] font-inter font-normal leading-[17px] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6618">
                          Explore treatments, opening hours and appointments.
                        </p>
                      </div>
                    </div>
                    <div className="border-[#eaf0ea] border-b border-solid content-stretch flex flex-col items-start px-[2px] py-[9px] relative shrink-0 w-full" data-node-id="468:6619" data-name="Container">
                      <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[13px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6620">
                        Your Practice · Dental Implants
                      </p>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6621" data-name="Small">
                        <p className="[word-break:break-word] font-inter font-normal leading-[17px] not-italic relative shrink-0 text-[#2c6b50] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6622">
                          Treatment page
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start pt-[9px] px-[2px] relative shrink-0 w-full" data-node-id="468:6623" data-name="Container">
                      <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[13px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6624">
                        Your Practice · Emergency Dentistry
                      </p>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6625" data-name="Small">
                        <p className="[word-break:break-word] font-inter font-normal leading-[17px] not-italic relative shrink-0 text-[#2c6b50] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6626">
                          Treatment page
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8df] border-solid col-2 content-stretch flex flex-col items-start justify-self-stretch p-[15px] relative rounded-[11px] row-1 self-stretch shrink-0" data-node-id="468:6627" data-name="Container">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6628" data-name="Heading 4">
                      <p className="[word-break:break-word] font-inter font-bold leading-[22px] not-italic relative shrink-0 text-[16px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6629">
                        SEO checklist
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col items-start pt-[9px] relative shrink-0 w-full" data-node-id="468:6630" data-name="Container:margin">
                      <div className="bg-[#eaf4ed] content-stretch flex flex-col items-start px-[10px] py-[9px] relative rounded-[7px] shrink-0 w-full" data-node-id="468:6631" data-name="Container">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="468:6632"><Icon name="check" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" />Local intent mapped</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:6633" data-name="Container:margin">
                      <div className="bg-[#eaf4ed] content-stretch flex flex-col items-start px-[10px] py-[9px] relative rounded-[7px] shrink-0 w-full" data-node-id="468:6634" data-name="Container">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="468:6635"><Icon name="check" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" />Treatment pages optimized</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:6636" data-name="Container:margin">
                      <div className="bg-[#eaf4ed] content-stretch flex flex-col items-start px-[10px] py-[9px] relative rounded-[7px] shrink-0 w-full" data-node-id="468:6637" data-name="Container">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="468:6638"><Icon name="check" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" />Internal links reviewed</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:6639" data-name="Container:margin">
                      <div className="bg-[#eaf4ed] content-stretch flex flex-col items-start px-[10px] py-[9px] relative rounded-[7px] shrink-0 w-full" data-node-id="468:6640" data-name="Container">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="468:6641"><Icon name="check" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" />Technical health checked</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start pt-[12px] relative shrink-0 w-full" data-node-id="468:6642" data-name="Container:margin">
                      <div className="bg-[#eaf4ed] content-stretch flex flex-col items-start px-[10px] py-[9px] relative rounded-[7px] shrink-0 w-full" data-node-id="468:6643" data-name="Container">
                        <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6644">
                          Local discovery
                        </p>
                        <div className="content-stretch flex flex-col items-start pt-[2px] relative shrink-0 w-full" data-node-id="468:6645" data-name="Paragraph">
                          <p className="[word-break:break-word] font-inter font-normal leading-[17px] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] w-[245.406px]" data-node-id="468:6646">
                            Connect the treatments you offer with the terms patients search.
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
        <div className="border-[#e5ece7] border-solid border-t content-stretch flex gap-[66px] items-center pt-[48px] relative shrink-0" data-node-id="468:6647" data-name="Section">
          <div className="content-stretch flex gap-[18px] items-start relative shrink-0 w-[428px]" data-node-id="468:6648" data-name="Container">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-[28px]" data-node-id="468:6649" data-name="Text">
              <p className="[word-break:break-word] font-inter font-bold leading-[28px] not-italic relative shrink-0 text-[#24694d] text-[14px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6650">
                02
              </p>
            </div>
            <div className="content-stretch flex flex-[382_0_0] flex-col items-start min-w-px relative" data-node-id="468:6651" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6652" data-name="Heading 2">
                <Link href="/services/google-business-profile-management" className="contents"><p className="[word-break:break-word] font-inter font-bold leading-[30px] not-italic relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] w-[382px]" data-node-id="468:6653">
                  Google Business Profile Management
                </p></Link>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[11px] relative shrink-0 w-full" data-node-id="468:6654" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[17px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] w-[382px]" data-node-id="468:6655">
                  Make it easy for patients to find, contact and visit your practice through Google Search and Google Maps.
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[43px] items-start pt-[15px] relative shrink-0 w-[382px]" data-node-id="468:6656" data-name="Heading 3">
                <p className="[word-break:break-word] font-inter font-bold leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6657">{`What's included`}</p>
              </div>
              <div className="content-stretch flex flex-col items-start pl-[20px] relative shrink-0 w-full" data-node-id="468:6658" data-name="List">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6659" data-name="List Item">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6660" data-name="Container">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6661">
                      Profile setup and optimization
                    </p>
                  </div>
                  <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="468:6662" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6663">
                      •
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6664" data-name="List Item">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6665" data-name="Container">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6666">
                      4 Google posts per month
                    </p>
                  </div>
                  <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="468:6667" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6668">
                      •
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6669" data-name="List Item">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6670" data-name="Container">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6671">
                      Fresh practice photos
                    </p>
                  </div>
                  <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="468:6672" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6673">
                      •
                    </p>
                  </div>
                </div>
              </div>
              <Link href="/services/google-business-profile-management" className="content-stretch cursor-pointer flex flex-col h-[41px] items-start pt-[13px] relative shrink-0 w-[382px]" data-node-id="468:6674" data-name="Paragraph">
                <div className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#24694d] text-[15px] text-left tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6675">
                  <p className="leading-[28px]">Explore service <Icon name="arrowRight" className="inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                </div>
              </Link>
            </div>
          </div>
          <div className="bg-[#fbfdfb] border border-[#c9dbd1] border-solid content-stretch flex flex-col h-[537px] items-start overflow-clip relative rounded-[14px] shrink-0 w-[755px]" data-node-id="468:6676" data-name="Google Business Profile browser visual">
            <div className="bg-[#e3eee7] border-[#dce8e0] border-b border-solid content-stretch flex h-[43px] items-center justify-between px-[15px] relative shrink-0 w-full" data-node-id="468:6677" data-name="Container">
              <div className="bg-[#f5faf6] content-stretch flex flex-col items-start px-[13px] py-[5px] relative rounded-[5px] shrink-0" data-node-id="468:6678" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6679">
                  Your practice
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:6680" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[17px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="468:6681"><Icon name="minus" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="square" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="x" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
              </div>
            </div>
            <div className="bg-[#f5f9f6] border-[#dce8e0] border-b border-solid content-stretch flex gap-[12px] h-[43px] items-center px-[15px] relative shrink-0 w-[753px]" data-node-id="468:6682" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:6683" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="468:6684"><Icon name="arrowLeft" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="refresh" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
              </div>
              <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8e0] border-solid content-stretch flex flex-[651_0_0] flex-col items-start min-w-px px-[11px] py-[6px] relative rounded-[6px]" data-node-id="468:6685" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#52665b] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6686">
                  yourpractice.co.us
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start pb-[var(--spacing-6,24px)] pt-[20px] px-[25px] relative shrink-0 w-full" data-node-id="468:6687" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6688" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-bold leading-[18px] not-italic relative shrink-0 text-[#247052] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] uppercase whitespace-nowrap" data-node-id="468:6689">
                  Practice listing
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[40px] items-start pt-[3px] relative shrink-0 w-[703px]" data-node-id="468:6690" data-name="Heading 3">
                <p className="[word-break:break-word] font-inter font-bold leading-[37px] not-italic relative shrink-0 text-[31px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6691">
                  Google Business Profile
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[13px] relative shrink-0 w-full" data-node-id="468:6692" data-name="Container:margin">
                <div className="gap-x-[13px] gap-y-[13px] grid grid-cols-[__392.58px_297.41px] grid-rows-[_293px] relative shrink-0 w-full" data-node-id="468:6693" data-name="Container">
                  <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8df] border-solid col-1 content-stretch flex flex-col items-start justify-self-stretch p-[15px] relative rounded-[11px] row-1 self-stretch shrink-0" data-node-id="468:6694" data-name="Container">
                    <div className="h-[109px] relative rounded-[6px] shrink-0 w-full" data-node-id="468:6695" data-name="Image - Dental clinic practice photo">
                      <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                        <div className="absolute bg-[#d1e5d9] inset-0 rounded-[6px]" />
                        <div className="absolute inset-0 overflow-hidden rounded-[6px]">
                          <img alt="" className="absolute h-[220.58%] left-0 max-w-none top-[-94.97%] w-full" src={imgImageDentalClinicPracticePhoto} />
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col h-[31px] items-start pt-[9px] relative shrink-0 w-[360.578px]" data-node-id="468:6696" data-name="Heading 4">
                      <p className="[word-break:break-word] font-inter font-bold leading-[22px] not-italic relative shrink-0 text-[16px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6697">
                        Your Dental Clinic
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col h-[19px] items-start pt-[2px] relative shrink-0 w-[360.578px]" data-node-id="468:6698" data-name="Paragraph">
                      <p className="[word-break:break-word] font-inter font-normal leading-[17px] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6699">
                        Dental clinic · Local listing
                      </p>
                    </div>
                    <div className="content-stretch flex gap-[7px] h-[29px] items-start pt-[var(--spacing-2,8px)] relative shrink-0 w-[360.578px]" data-node-id="468:6700" data-name="Container">
                      <div className="bg-[#e7f2ea] content-stretch flex flex-col items-start px-[var(--spacing-2,8px)] py-[4px] relative rounded-[12px] shrink-0" data-node-id="468:6701" data-name="Text">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#235e44] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6702">
                          Call
                        </p>
                      </div>
                      <div className="bg-[#e7f2ea] content-stretch flex flex-col items-start px-[var(--spacing-2,8px)] py-[4px] relative rounded-[12px] shrink-0" data-node-id="468:6703" data-name="Text">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#235e44] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6704">
                          Directions
                        </p>
                      </div>
                      <div className="bg-[#e7f2ea] content-stretch flex flex-col items-start px-[var(--spacing-2,8px)] py-[4px] relative rounded-[12px] shrink-0" data-node-id="468:6705" data-name="Text">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#235e44] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6706">
                          Website
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-center pt-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="468:6707" data-name="Container:margin">
                      <div className="border-[#e6eee8] border-b border-solid content-stretch flex items-center justify-between py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="468:6708" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:6709" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6710">
                            Opening hours
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:6711" data-name="Bold Text">
                          <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#20362b] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6712">
                            Up to date
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="border-[#e6eee8] border-b border-solid content-stretch flex items-center justify-between py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="468:6713" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:6714" data-name="Text">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6715">
                          Practice information
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:6716" data-name="Bold Text">
                        <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#20362b] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6717">
                          Verified
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8df] border-solid col-2 content-stretch flex flex-col items-start justify-self-stretch p-[15px] relative rounded-[11px] row-1 self-stretch shrink-0" data-node-id="468:6718" data-name="Container">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6719" data-name="Heading 4">
                      <p className="[word-break:break-word] font-inter font-bold leading-[22px] not-italic relative shrink-0 text-[16px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6720">
                        Profile activity
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col items-start pt-[9px] relative shrink-0 w-full" data-node-id="468:6721" data-name="Container:margin">
                      <div className="bg-[#eaf4ed] content-stretch flex flex-col items-start px-[10px] py-[9px] relative rounded-[7px] shrink-0 w-full" data-node-id="468:6722" data-name="Container">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="468:6723"><Icon name="check" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" />Profile setup</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:6724" data-name="Container:margin">
                      <div className="bg-[#eaf4ed] content-stretch flex flex-col items-start px-[10px] py-[9px] relative rounded-[7px] shrink-0 w-full" data-node-id="468:6725" data-name="Container">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="468:6726"><Icon name="check" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" />Practice photos</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:6727" data-name="Container:margin">
                      <div className="bg-[#eaf4ed] content-stretch flex flex-col items-start px-[10px] py-[9px] relative rounded-[7px] shrink-0 w-full" data-node-id="468:6728" data-name="Container">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="468:6729"><Icon name="check" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" />Services and treatments</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start pt-[12px] relative shrink-0 w-full" data-node-id="468:6730" data-name="Container:margin">
                      <div className="bg-[#eaf4ed] content-stretch flex flex-col items-start px-[10px] py-[9px] relative rounded-[7px] shrink-0 w-full" data-node-id="468:6731" data-name="Container">
                        <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6732">
                          Monthly post plan
                        </p>
                        <div className="content-stretch flex flex-col h-[19px] items-start pt-[2px] relative shrink-0 w-[245.406px]" data-node-id="468:6733" data-name="Paragraph">
                          <p className="[word-break:break-word] font-inter font-normal leading-[17px] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6734">
                            4 Google posts
                          </p>
                        </div>
                        <div className="content-stretch flex gap-[7px] h-[37px] items-start py-[var(--spacing-2,8px)] relative shrink-0 w-[245.406px]" data-node-id="468:6735" data-name="Container">
                          <div className="bg-[#e7f2ea] content-stretch flex flex-col items-start px-[var(--spacing-2,8px)] py-[4px] relative rounded-[12px] shrink-0" data-node-id="468:6736" data-name="Text">
                            <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#235e44] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6737">
                              W1
                            </p>
                          </div>
                          <div className="bg-[#e7f2ea] content-stretch flex flex-col items-start px-[var(--spacing-2,8px)] py-[4px] relative rounded-[12px] shrink-0" data-node-id="468:6738" data-name="Text">
                            <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#235e44] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6739">
                              W2
                            </p>
                          </div>
                          <div className="bg-[#e7f2ea] content-stretch flex flex-col items-start px-[var(--spacing-2,8px)] py-[4px] relative rounded-[12px] shrink-0" data-node-id="468:6740" data-name="Text">
                            <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#235e44] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6741">
                              W3
                            </p>
                          </div>
                          <div className="bg-[#e7f2ea] content-stretch flex flex-col items-start px-[var(--spacing-2,8px)] py-[4px] relative rounded-[12px] shrink-0" data-node-id="468:6742" data-name="Text">
                            <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#235e44] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6743">
                              W4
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
        </div>
        <div className="border-[#e5ece7] border-solid border-t content-stretch flex gap-[66px] items-center pt-[48px] relative shrink-0" data-node-id="468:6744" data-name="Section">
          <div className="content-stretch flex gap-[18px] items-start relative shrink-0 w-[428px]" data-node-id="468:6745" data-name="Container">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-[28px]" data-node-id="468:6746" data-name="Text">
              <p className="[word-break:break-word] font-inter font-bold leading-[28px] not-italic relative shrink-0 text-[#24694d] text-[14px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6747">
                03
              </p>
            </div>
            <div className="content-stretch flex flex-[382_0_0] flex-col items-start min-w-px relative" data-node-id="468:6748" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6749" data-name="Heading 2">
                <p className="[word-break:break-word] font-inter font-bold leading-[30px] not-italic relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] w-[382px]" data-node-id="468:6750">{`Website Design & Development`}</p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[11px] relative shrink-0 w-full" data-node-id="468:6751" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[17px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] w-[382px]" data-node-id="468:6752">
                  We build or improve your website so patients can explore treatments and book appointments with ease.
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[43px] items-start pt-[15px] relative shrink-0 w-[382px]" data-node-id="468:6753" data-name="Heading 3">
                <p className="[word-break:break-word] font-inter font-bold leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6754">{`What's included`}</p>
              </div>
              <div className="content-stretch flex flex-col items-start pl-[20px] relative shrink-0 w-full" data-node-id="468:6755" data-name="List">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6756" data-name="List Item">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6757" data-name="Container">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6758">
                      Mobile-friendly design
                    </p>
                  </div>
                  <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="468:6759" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6760">
                      •
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6761" data-name="List Item">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6762" data-name="Container">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6763">
                      Treatment and contact pages
                    </p>
                  </div>
                  <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="468:6764" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6765">
                      •
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6766" data-name="List Item">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6767" data-name="Container">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6768">
                      Appointment booking and inquiries
                    </p>
                  </div>
                  <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="468:6769" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6770">
                      •
                    </p>
                  </div>
                </div>
              </div>
              <Link href="/services/website-design-development" className="content-stretch cursor-pointer flex flex-col h-[41px] items-start pt-[13px] relative shrink-0 w-[382px]" data-node-id="468:6771" data-name="Paragraph">
                <div className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#24694d] text-[15px] text-left tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6772">
                  <p className="leading-[28px]">Explore service <Icon name="arrowRight" className="inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                </div>
              </Link>
            </div>
          </div>
          <div className="bg-[#fbfdfb] border border-[#c9dbd1] border-solid content-stretch flex flex-col h-[537px] items-start overflow-clip relative rounded-[14px] shrink-0 w-[755px]" data-node-id="468:6773" data-name="Website Design & Development browser visual">
            <div className="bg-[#e3eee7] border-[#dce8e0] border-b border-solid content-stretch flex h-[43px] items-center justify-between px-[15px] relative shrink-0 w-full" data-node-id="468:6774" data-name="Container">
              <div className="bg-[#f5faf6] content-stretch flex flex-col items-start px-[13px] py-[5px] relative rounded-[5px] shrink-0" data-node-id="468:6775" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6776">
                  Your practice
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:6777" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[17px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="468:6778"><Icon name="minus" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="square" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="x" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
              </div>
            </div>
            <div className="bg-[#f5f9f6] border-[#dce8e0] border-b border-solid content-stretch flex gap-[12px] h-[43px] items-center px-[15px] relative shrink-0 w-[753px]" data-node-id="468:6779" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:6780" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="468:6781"><Icon name="arrowLeft" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="refresh" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
              </div>
              <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8e0] border-solid content-stretch flex flex-[651_0_0] flex-col items-start min-w-px px-[11px] py-[6px] relative rounded-[6px]" data-node-id="468:6782" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#52665b] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6783">
                  yourpractice.co.us
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start pb-[var(--spacing-6,24px)] pt-[20px] px-[25px] relative shrink-0 w-full" data-node-id="468:6784" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6785" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-bold leading-[18px] not-italic relative shrink-0 text-[#247052] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] uppercase whitespace-nowrap" data-node-id="468:6786">
                  Practice website
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[40px] items-start pt-[3px] relative shrink-0 w-[703px]" data-node-id="468:6787" data-name="Heading 3">
                <p className="[word-break:break-word] font-inter font-bold leading-[37px] not-italic relative shrink-0 text-[31px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6788">{`Website Design & Development`}</p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[13px] relative shrink-0 w-full" data-node-id="468:6789" data-name="Container:margin">
                <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8df] border-solid content-stretch flex flex-col items-start p-[12px] relative rounded-[11px] shrink-0 w-full" data-node-id="468:6790" data-name="Container">
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="468:6791" data-name="Container">
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:6792" data-name="Bold Text">
                      <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#3f574a] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6793">
                        Your Dental Clinic
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:6794" data-name="Text">
                      <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#3f574a] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="468:6795">{`Treatments   ·   Contact`}</p>
                    </div>
                    <div className="bg-[#255f45] content-stretch flex flex-col items-start px-[10px] py-[6px] relative rounded-[14px] shrink-0" data-node-id="468:6796" data-name="Text">
                      <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--color-text-secondary,white)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6797">
                        Book an appointment
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[10px] relative shrink-0 w-full" data-node-id="468:6798" data-name="Container:margin">
                    <div className="bg-[#e9f2ec] gap-x-[15px] gap-y-[15px] grid grid-cols-[__317px_317px] grid-rows-[_129px] p-[14px] relative rounded-[8px] shrink-0 w-full" data-node-id="468:6799" data-name="Container">
                      <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="468:6800" data-name="Container">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#32674f] text-[9px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6801">
                          YOUR LOCAL DENTAL TEAM
                        </p>
                        <div className="content-stretch flex flex-col items-start pb-[10px] pt-[4px] relative shrink-0 w-full" data-node-id="468:6802" data-name="Heading 4">
                          <p className="[word-break:break-word] font-inter font-bold leading-[26px] not-italic relative shrink-0 text-[24px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] w-[317px]" data-node-id="468:6803">
                            Dental care for a healthier smile.
                          </p>
                        </div>
                        <div className="h-[43px] relative shrink-0 w-full" data-node-id="468:6804" data-name="Container">
                          <div className="absolute bg-[#255f45] h-[26px] left-0 rounded-[14px] top-[-1px] w-[134px]" data-node-id="468:6805" data-name="Text">
                            <p className="[word-break:break-word] absolute font-inter font-normal leading-[normal] left-[10px] not-italic text-[11px] text-[color:var(--color-text-secondary,white)] top-[6px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6806">
                              Book an appointment
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="col-2 h-[129px] justify-self-stretch relative rounded-[6px] row-1 self-start shrink-0" data-node-id="468:6807" data-name="Image - A patient at a dental practice">
                        <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                          <div className="absolute bg-[#d1e5d9] inset-0 rounded-[6px]" />
                          <div className="absolute inset-0 overflow-hidden rounded-[6px]">
                            <img alt="" className="absolute h-[115.64%] left-0 max-w-none top-[-6.88%] w-full" src={imgImageAPatientAtADentalPractice} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="[word-break:break-word] font-inter font-normal h-[24px] leading-[normal] not-italic relative shrink-0 text-[#365743] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] w-full whitespace-nowrap" data-node-id="468:6808" data-name="Container">
                    <p className="absolute left-[70.16px] top-[10px]" data-node-id="468:6809">
                      Treatments
                    </p>
                    <p className="absolute left-[276.48px] top-[10px]" data-node-id="468:6810">
                      Practice information
                    </p>
                    <p className="absolute left-[530.83px] top-[10px]" data-node-id="468:6811">
                      Appointments
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[7px] h-[37px] items-start py-[var(--spacing-2,8px)] relative shrink-0 w-[703px]" data-node-id="468:6812" data-name="Container">
                <div className="bg-[#e7f2ea] content-stretch flex flex-col items-start px-[var(--spacing-2,8px)] py-[4px] relative rounded-[12px] shrink-0" data-node-id="468:6813" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#235e44] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6814">
                    <Icon name="check" className="inline-block h-[1em] w-[1em] align-[-0.14em]" /> Mobile-ready
                  </p>
                </div>
                <div className="bg-[#e7f2ea] content-stretch flex flex-col items-start px-[var(--spacing-2,8px)] py-[4px] relative rounded-[12px] shrink-0" data-node-id="468:6815" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#235e44] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6816">
                    <Icon name="check" className="inline-block h-[1em] w-[1em] align-[-0.14em]" /> Treatment pages
                  </p>
                </div>
                <div className="bg-[#e7f2ea] content-stretch flex flex-col items-start px-[var(--spacing-2,8px)] py-[4px] relative rounded-[12px] shrink-0" data-node-id="468:6817" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#235e44] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6818">
                    <Icon name="check" className="inline-block h-[1em] w-[1em] align-[-0.14em]" /> Appointment inquiries
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="border-[#e5ece7] border-solid border-t content-stretch flex gap-[66px] items-center pt-[48px] relative shrink-0" data-node-id="468:6819" data-name="Section">
          <div className="content-stretch flex gap-[18px] items-start relative shrink-0 w-[428px]" data-node-id="468:6820" data-name="Container">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-[28px]" data-node-id="468:6821" data-name="Text">
              <p className="[word-break:break-word] font-inter font-bold leading-[28px] not-italic relative shrink-0 text-[#24694d] text-[14px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6822">
                04
              </p>
            </div>
            <div className="content-stretch flex flex-[382_0_0] flex-col items-start min-w-px relative" data-node-id="468:6823" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6824" data-name="Heading 2">
                <Link href="/services/ai-search-visibility" className="contents"><p className="[word-break:break-word] font-inter font-bold leading-[30px] not-italic relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6825">
                  AI Search Visibility
                </p></Link>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[11px] relative shrink-0 w-full" data-node-id="468:6826" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[17px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] w-[382px]" data-node-id="468:6827">
                  Help patients discover your practice when they ask platforms like ChatGPT , Gemini or Claude for dental recommendations.
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[43px] items-start pt-[15px] relative shrink-0 w-[382px]" data-node-id="468:6828" data-name="Heading 3">
                <p className="[word-break:break-word] font-inter font-bold leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6829">{`What's included`}</p>
              </div>
              <div className="content-stretch flex flex-col items-start pl-[20px] relative shrink-0 w-full" data-node-id="468:6830" data-name="List">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6831" data-name="List Item">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6832" data-name="Container">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6833">
                      AI visibility assessment
                    </p>
                  </div>
                  <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="468:6834" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6835">
                      •
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6836" data-name="List Item">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6837" data-name="Container">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6838">
                      Content optimization for AI search
                    </p>
                  </div>
                  <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="468:6839" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6840">
                      •
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6841" data-name="List Item">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6842" data-name="Container">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6843">
                      Practice mention tracking
                    </p>
                  </div>
                  <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="468:6844" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6845">
                      •
                    </p>
                  </div>
                </div>
              </div>
              <Link href="/services/ai-search-visibility" className="content-stretch cursor-pointer flex flex-col h-[41px] items-start pt-[13px] relative shrink-0 w-[382px]" data-node-id="468:6846" data-name="Paragraph">
                <div className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#24694d] text-[15px] text-left tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6847">
                  <p className="leading-[28px]">Explore service <Icon name="arrowRight" className="inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                </div>
              </Link>
            </div>
          </div>
          <div className="bg-[#fbfdfb] border border-[#c9dbd1] border-solid content-stretch flex flex-col h-[537px] items-start overflow-clip relative rounded-[14px] shrink-0 w-[755px]" data-node-id="468:6848" data-name="AI Search Visibility browser visual">
            <div className="bg-[#e3eee7] border-[#dce8e0] border-b border-solid content-stretch flex h-[43px] items-center justify-between px-[15px] relative shrink-0 w-full" data-node-id="468:6849" data-name="Container">
              <div className="bg-[#f5faf6] content-stretch flex flex-col items-start px-[13px] py-[5px] relative rounded-[5px] shrink-0" data-node-id="468:6850" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6851">
                  Your practice
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:6852" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[17px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="468:6853"><Icon name="minus" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="square" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="x" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
              </div>
            </div>
            <div className="bg-[#f5f9f6] border-[#dce8e0] border-b border-solid content-stretch flex gap-[12px] h-[43px] items-center px-[15px] relative shrink-0 w-[753px]" data-node-id="468:6854" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:6855" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="468:6856"><Icon name="arrowLeft" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="refresh" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
              </div>
              <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8e0] border-solid content-stretch flex flex-[651_0_0] flex-col items-start min-w-px px-[11px] py-[6px] relative rounded-[6px]" data-node-id="468:6857" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#52665b] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6858">
                  yourpractice.co.us
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start pb-[var(--spacing-6,24px)] pt-[20px] px-[25px] relative shrink-0 w-full" data-node-id="468:6859" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6860" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-bold leading-[18px] not-italic relative shrink-0 text-[#247052] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] uppercase whitespace-nowrap" data-node-id="468:6861">
                  AI discovery
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[40px] items-start pt-[3px] relative shrink-0 w-[703px]" data-node-id="468:6862" data-name="Heading 3">
                <Link href="/services/ai-search-visibility" className="contents"><p className="[word-break:break-word] font-inter font-bold leading-[37px] not-italic relative shrink-0 text-[31px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6863">
                  AI Search Visibility
                </p></Link>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[13px] relative shrink-0 w-full" data-node-id="468:6864" data-name="Container:margin">
                <div className="gap-x-[13px] gap-y-[13px] grid grid-cols-[__392.58px_297.41px] grid-rows-[_240px] relative shrink-0 w-full" data-node-id="468:6865" data-name="Container">
                  <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8df] border-solid col-1 content-stretch flex flex-col items-start justify-self-stretch p-[15px] relative rounded-[11px] row-1 self-stretch shrink-0" data-node-id="468:6866" data-name="Container">
                    <div className="content-stretch flex gap-[var(--spacing-2,8px)] items-center relative shrink-0 w-full" data-node-id="468:6867" data-name="Container">
                      <div className="bg-[#d8eee0] grid grid-cols-[_27px] grid-rows-[_27px] relative rounded-[7px] shrink-0 size-[27px]" data-node-id="468:6868" data-name="Text">
                        <p className="[word-break:break-word] col-1 font-inter font-normal justify-self-center leading-[normal] not-italic relative row-1 self-center shrink-0 text-[#216548] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6869">
                          <Icon name="ai" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:6870" data-name="Bold Text">
                        <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[13px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6871">
                          AI assistant
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start pl-[35px] pt-[14px] relative shrink-0 w-full" data-node-id="468:6872" data-name="Container:margin">
                      <div className="bg-[#dff0e4] content-stretch flex flex-col items-start p-[9px] relative rounded-[12px] shrink-0 w-full" data-node-id="468:6873" data-name="Container">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#255640] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6874">
                          Which dental clinic offers implants near me?
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start pt-[12px] relative shrink-0 w-full" data-node-id="468:6875" data-name="Container:margin">
                      <div className="bg-[#f3f7f4] content-stretch flex flex-col items-start p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="468:6876" data-name="Container">
                        <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[13px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6877">
                          Illustrative answer
                        </p>
                        <div className="content-stretch flex flex-col items-start pt-[5px] relative shrink-0 w-full" data-node-id="468:6878" data-name="Paragraph">
                          <p className="[word-break:break-word] font-inter font-normal leading-[17px] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] w-[336.578px]" data-node-id="468:6879">
                            Your Dental Clinic is one option. Its treatment page explains implant consultations and how to book.
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:6880" data-name="Container:margin">
                          <div className="bg-[#eaf4ed] content-stretch flex flex-col items-start p-[7px] relative rounded-[7px] shrink-0 w-full" data-node-id="468:6881" data-name="Container">
                            <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[10px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="468:6882"><Icon name="arrow" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" />Your Dental Clinic · Implant treatment page</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8df] border-solid col-2 content-stretch flex flex-col items-start justify-self-stretch p-[15px] relative rounded-[11px] row-1 self-stretch shrink-0" data-node-id="468:6883" data-name="Container">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6884" data-name="Heading 4">
                      <p className="[word-break:break-word] font-inter font-bold leading-[22px] not-italic relative shrink-0 text-[16px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6885">
                        Visibility assessment
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col items-center pt-[9px] relative shrink-0 w-full" data-node-id="468:6886" data-name="Container:margin">
                      <div className="border-[#e6eee8] border-b border-solid content-stretch flex items-center justify-between py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="468:6887" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:6888" data-name="Bold Text">
                          <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#20362b] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6889">
                            ChatGPT
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:6890" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6891">
                            Mentions
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="border-[#e6eee8] border-b border-solid content-stretch flex items-center justify-between py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="468:6892" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:6893" data-name="Bold Text">
                        <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#20362b] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6894">
                          Gemini
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:6895" data-name="Text">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6896">
                          Mentions
                        </p>
                      </div>
                    </div>
                    <div className="border-[#e6eee8] border-b border-solid content-stretch flex items-center justify-between py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="468:6897" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:6898" data-name="Bold Text">
                        <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#20362b] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6899">
                          Claude
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:6900" data-name="Text">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6901">
                          Mentions
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start pt-[12px] relative shrink-0 w-full" data-node-id="468:6902" data-name="Container:margin">
                      <div className="bg-[#eaf4ed] content-stretch flex flex-col items-start px-[10px] py-[9px] relative rounded-[7px] shrink-0 w-full" data-node-id="468:6903" data-name="Container">
                        <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6904">
                          Content signals
                        </p>
                        <div className="content-stretch flex flex-col items-start pt-[2px] relative shrink-0 w-full" data-node-id="468:6905" data-name="Paragraph">
                          <p className="[word-break:break-word] font-inter font-normal leading-[17px] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] w-[245.406px]" data-node-id="468:6906">
                            Treatment details · Practice information · Sources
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
        <div className="border-[#e5ece7] border-solid border-t content-stretch flex gap-[66px] items-center pt-[48px] relative shrink-0" data-node-id="468:6907" data-name="Section">
          <div className="content-stretch flex gap-[18px] items-start relative shrink-0 w-[428px]" data-node-id="468:6908" data-name="Container">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-[28px]" data-node-id="468:6909" data-name="Text">
              <p className="[word-break:break-word] font-inter font-bold leading-[28px] not-italic relative shrink-0 text-[#24694d] text-[14px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6910">
                05
              </p>
            </div>
            <div className="content-stretch flex flex-[382_0_0] flex-col items-start min-w-px relative" data-node-id="468:6911" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6912" data-name="Heading 2">
                <p className="[word-break:break-word] font-inter font-bold leading-[30px] not-italic relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6913">{`Local Listings & Visibility`}</p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[11px] relative shrink-0 w-full" data-node-id="468:6914" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[17px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] w-[382px]" data-node-id="468:6915">
                  Keep your practice information accurate and consistent across online directories and local listings.
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[43px] items-start pt-[15px] relative shrink-0 w-[382px]" data-node-id="468:6916" data-name="Heading 3">
                <p className="[word-break:break-word] font-inter font-bold leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6917">{`What's included`}</p>
              </div>
              <div className="content-stretch flex flex-col items-start pl-[20px] relative shrink-0 w-full" data-node-id="468:6918" data-name="List">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6919" data-name="List Item">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6920" data-name="Container">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6921">
                      Directory listing updates
                    </p>
                  </div>
                  <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="468:6922" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6923">
                      •
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6924" data-name="List Item">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6925" data-name="Container">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6926">
                      Contact information checks
                    </p>
                  </div>
                  <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="468:6927" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6928">
                      •
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6929" data-name="List Item">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6930" data-name="Container">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6931">
                      Local link building
                    </p>
                  </div>
                  <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="468:6932" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6933">
                      •
                    </p>
                  </div>
                </div>
              </div>
              <Link href="/services/local-listings-visibility" className="content-stretch cursor-pointer flex flex-col h-[41px] items-start pt-[13px] relative shrink-0 w-[382px]" data-node-id="468:6934" data-name="Paragraph">
                <div className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#24694d] text-[15px] text-left tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6935">
                  <p className="leading-[28px]">Explore service <Icon name="arrowRight" className="inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                </div>
              </Link>
            </div>
          </div>
          <div className="bg-[#fbfdfb] border border-[#c9dbd1] border-solid content-stretch flex flex-col h-[537px] items-start overflow-clip relative rounded-[14px] shrink-0 w-[755px]" data-node-id="468:6936" data-name="Local Listings & Visibility browser visual">
            <div className="bg-[#e3eee7] border-[#dce8e0] border-b border-solid content-stretch flex h-[43px] items-center justify-between px-[15px] relative shrink-0 w-full" data-node-id="468:6937" data-name="Container">
              <div className="bg-[#f5faf6] content-stretch flex flex-col items-start px-[13px] py-[5px] relative rounded-[5px] shrink-0" data-node-id="468:6938" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6939">
                  Your practice
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:6940" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[17px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="468:6941"><Icon name="minus" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="square" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="x" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
              </div>
            </div>
            <div className="bg-[#f5f9f6] border-[#dce8e0] border-b border-solid content-stretch flex gap-[12px] h-[43px] items-center px-[15px] relative shrink-0 w-[753px]" data-node-id="468:6942" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:6943" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="468:6944"><Icon name="arrowLeft" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="refresh" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
              </div>
              <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8e0] border-solid content-stretch flex flex-[651_0_0] flex-col items-start min-w-px px-[11px] py-[6px] relative rounded-[6px]" data-node-id="468:6945" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#52665b] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6946">
                  yourpractice.co.us
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start pb-[var(--spacing-6,24px)] pt-[20px] px-[25px] relative shrink-0 w-full" data-node-id="468:6947" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6948" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-bold leading-[18px] not-italic relative shrink-0 text-[#247052] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] uppercase whitespace-nowrap" data-node-id="468:6949">
                  Directory coverage
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[40px] items-start pt-[3px] relative shrink-0 w-[703px]" data-node-id="468:6950" data-name="Heading 3">
                <p className="[word-break:break-word] font-inter font-bold leading-[37px] not-italic relative shrink-0 text-[31px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6951">{`Local Listings & Visibility`}</p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[13px] relative shrink-0 w-full" data-node-id="468:6952" data-name="Container:margin">
                <div className="gap-x-[13px] gap-y-[13px] grid grid-cols-[__392.58px_297.41px] grid-rows-[_283px] relative shrink-0 w-full" data-node-id="468:6953" data-name="Container">
                  <div className="bg-[#edf5ef] border border-[#dce8df] border-solid col-1 content-stretch flex flex-col items-start justify-self-stretch p-[15px] relative rounded-[11px] row-1 self-stretch shrink-0" data-node-id="468:6954" data-name="Container">
                    <div className="bg-[#d8eee0] grid grid-cols-[_44px] grid-rows-[_44px] relative rounded-[7px] shrink-0 size-[44px]" data-node-id="468:6955" data-name="Text">
                      <p className="[word-break:break-word] col-1 font-inter font-normal justify-self-center leading-[normal] not-italic relative row-1 self-center shrink-0 text-[#216548] text-[25px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6956">
                        ⌂
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col h-[35px] items-start pt-[13px] relative shrink-0 w-[360.578px]" data-node-id="468:6957" data-name="Heading 4">
                      <p className="[word-break:break-word] font-inter font-bold leading-[22px] not-italic relative shrink-0 text-[16px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6958">
                        Your Dental Clinic
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col h-[26px] items-start pt-[9px] relative shrink-0 w-[360.578px]" data-node-id="468:6959" data-name="Paragraph">
                      <p className="[word-break:break-word] font-inter font-normal leading-[17px] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6960">
                        Practice name, address and phone number
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:6961" data-name="Container:margin">
                      <div className="bg-[var(--color-action-secondary-hover-bg,white)] content-stretch flex flex-col items-start px-[10px] py-[9px] relative rounded-[7px] shrink-0 w-full" data-node-id="468:6962" data-name="Container">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="468:6963"><Icon name="check" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" />Contact details verified</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="468:6964" data-name="Container:margin">
                      <div className="bg-[var(--color-action-secondary-hover-bg,white)] content-stretch flex flex-col items-start px-[10px] py-[9px] relative rounded-[7px] shrink-0 w-full" data-node-id="468:6965" data-name="Container">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="468:6966"><Icon name="check" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" />Practice information synced</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8df] border-solid col-2 content-stretch flex flex-col items-start justify-self-stretch p-[15px] relative rounded-[11px] row-1 self-stretch shrink-0" data-node-id="468:6967" data-name="Container">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:6968" data-name="Heading 4">
                      <p className="[word-break:break-word] font-inter font-bold leading-[22px] not-italic relative shrink-0 text-[16px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6969">
                        Directory listing checks
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col items-center pt-[9px] relative shrink-0 w-full" data-node-id="468:6970" data-name="Container:margin">
                      <div className="border-[#e6eee8] border-b border-solid content-stretch flex items-center justify-between py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="468:6971" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:6972" data-name="Bold Text">
                          <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#20362b] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6973">
                            Google Maps
                          </p>
                        </div>
                        <div className="bg-[#e7f2ea] content-stretch flex flex-col items-start px-[var(--spacing-2,8px)] py-[4px] relative rounded-[12px] shrink-0" data-node-id="468:6974" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#235e44] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6975">
                            Consistent
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="border-[#e6eee8] border-b border-solid content-stretch flex items-center justify-between py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="468:6976" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:6977" data-name="Bold Text">
                        <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#20362b] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6978">
                          Apple Maps
                        </p>
                      </div>
                      <div className="bg-[#e7f2ea] content-stretch flex flex-col items-start px-[var(--spacing-2,8px)] py-[4px] relative rounded-[12px] shrink-0" data-node-id="468:6979" data-name="Text">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#235e44] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6980">
                          Consistent
                        </p>
                      </div>
                    </div>
                    <div className="border-[#e6eee8] border-b border-solid content-stretch flex items-center justify-between py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="468:6981" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:6982" data-name="Bold Text">
                        <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#20362b] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6983">
                          Healthgrades
                        </p>
                      </div>
                      <div className="bg-[#e7f2ea] content-stretch flex flex-col items-start px-[var(--spacing-2,8px)] py-[4px] relative rounded-[12px] shrink-0" data-node-id="468:6984" data-name="Text">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#235e44] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6985">
                          Consistent
                        </p>
                      </div>
                    </div>
                    <div className="border-[#e6eee8] border-b border-solid content-stretch flex items-center justify-between py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="468:6986" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:6987" data-name="Bold Text">
                        <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#20362b] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6988">
                          Local directory
                        </p>
                      </div>
                      <div className="bg-[#e7f2ea] content-stretch flex flex-col items-start px-[var(--spacing-2,8px)] py-[4px] relative rounded-[12px] shrink-0" data-node-id="468:6989" data-name="Text">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#235e44] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6990">
                          Consistent
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start pt-[12px] relative shrink-0 w-full" data-node-id="468:6991" data-name="Container:margin">
                      <div className="bg-[#eaf4ed] content-stretch flex flex-col items-start px-[10px] py-[9px] relative rounded-[7px] shrink-0 w-full" data-node-id="468:6992" data-name="Container">
                        <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6993">
                          Local link building
                        </p>
                        <div className="content-stretch flex flex-col h-[19px] items-start pt-[2px] relative shrink-0 w-[245.406px]" data-node-id="468:6994" data-name="Paragraph">
                          <p className="[word-break:break-word] font-inter font-normal leading-[17px] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6995">
                            Relevant directory and community listings.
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
        <div className="border-[#e5ece7] border-solid border-t content-stretch flex gap-[66px] items-center pt-[48px] relative shrink-0" data-node-id="468:6996" data-name="Section">
          <div className="content-stretch flex gap-[18px] items-start relative shrink-0 w-[428px]" data-node-id="468:6997" data-name="Container">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-[28px]" data-node-id="468:6998" data-name="Text">
              <p className="[word-break:break-word] font-inter font-bold leading-[28px] not-italic relative shrink-0 text-[#24694d] text-[14px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:6999">
                06
              </p>
            </div>
            <div className="content-stretch flex flex-[382_0_0] flex-col items-start min-w-px relative" data-node-id="468:7000" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:7001" data-name="Heading 2">
                <Link href="/services/social-media-management" className="contents"><p className="[word-break:break-word] font-inter font-bold leading-[30px] not-italic relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7002">
                  Social Media Management
                </p></Link>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[11px] relative shrink-0 w-full" data-node-id="468:7003" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[17px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] w-[382px]" data-node-id="468:7004">
                  Give patients a chance to get to know your team, your treatments and your practice before their first visit.
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[43px] items-start pt-[15px] relative shrink-0 w-[382px]" data-node-id="468:7005" data-name="Heading 3">
                <p className="[word-break:break-word] font-inter font-bold leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7006">{`What's included`}</p>
              </div>
              <div className="content-stretch flex flex-col items-start pl-[20px] relative shrink-0 w-full" data-node-id="468:7007" data-name="List">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:7008" data-name="List Item">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:7009" data-name="Container">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7010">
                      Content planning and creation
                    </p>
                  </div>
                  <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="468:7011" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7012">
                      •
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:7013" data-name="List Item">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:7014" data-name="Container">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7015">
                      Social media posts and videos
                    </p>
                  </div>
                  <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="468:7016" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7017">
                      •
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:7018" data-name="List Item">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:7019" data-name="Container">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7020">
                      Content approval and publishing
                    </p>
                  </div>
                  <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="468:7021" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7022">
                      •
                    </p>
                  </div>
                </div>
              </div>
              <Link href="/services/social-media-management" className="content-stretch cursor-pointer flex flex-col h-[41px] items-start pt-[13px] relative shrink-0 w-[382px]" data-node-id="468:7023" data-name="Paragraph">
                <div className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#24694d] text-[15px] text-left tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7024">
                  <p className="leading-[28px]">Explore service <Icon name="arrowRight" className="inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                </div>
              </Link>
            </div>
          </div>
          <div className="bg-[#fbfdfb] border border-[#c9dbd1] border-solid content-stretch flex flex-col h-[537px] items-start overflow-clip relative rounded-[14px] shrink-0 w-[755px]" data-node-id="468:7025" data-name="Social Media Management browser visual">
            <div className="bg-[#e3eee7] border-[#dce8e0] border-b border-solid content-stretch flex h-[43px] items-center justify-between px-[15px] relative shrink-0 w-full" data-node-id="468:7026" data-name="Container">
              <div className="bg-[#f5faf6] content-stretch flex flex-col items-start px-[13px] py-[5px] relative rounded-[5px] shrink-0" data-node-id="468:7027" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7028">
                  Your practice
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:7029" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[17px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="468:7030"><Icon name="minus" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="square" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="x" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
              </div>
            </div>
            <div className="bg-[#f5f9f6] border-[#dce8e0] border-b border-solid content-stretch flex gap-[12px] h-[43px] items-center px-[15px] relative shrink-0 w-[753px]" data-node-id="468:7031" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:7032" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="468:7033"><Icon name="arrowLeft" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="refresh" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
              </div>
              <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8e0] border-solid content-stretch flex flex-[651_0_0] flex-col items-start min-w-px px-[11px] py-[6px] relative rounded-[6px]" data-node-id="468:7034" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#52665b] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7035">
                  yourpractice.co.us
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start pb-[var(--spacing-6,24px)] pt-[20px] px-[25px] relative shrink-0 w-full" data-node-id="468:7036" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:7037" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-bold leading-[18px] not-italic relative shrink-0 text-[#247052] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] uppercase whitespace-nowrap" data-node-id="468:7038">
                  Social content
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[40px] items-start pt-[3px] relative shrink-0 w-[703px]" data-node-id="468:7039" data-name="Heading 3">
                <Link href="/services/social-media-management" className="contents"><p className="[word-break:break-word] font-inter font-bold leading-[37px] not-italic relative shrink-0 text-[31px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7040">
                  Social Media Management
                </p></Link>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[13px] relative shrink-0 w-full" data-node-id="468:7041" data-name="Container:margin">
                <div className="gap-x-[13px] gap-y-[13px] grid grid-cols-[__404.88px_285.11px] grid-rows-[_224px] relative shrink-0 w-full" data-node-id="468:7042" data-name="Container">
                  <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8df] border-solid col-1 content-stretch flex flex-col items-start justify-self-stretch p-[15px] relative rounded-[11px] row-1 self-stretch shrink-0" data-node-id="468:7043" data-name="Container">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:7044" data-name="Heading 4">
                      <p className="[word-break:break-word] font-inter font-bold leading-[22px] not-italic relative shrink-0 text-[16px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7045">
                        Monthly content plan
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col items-start pt-[12px] relative shrink-0 w-full" data-node-id="468:7046" data-name="Container:margin">
                      <div className="gap-x-[7px] gap-y-[7px] grid grid-cols-[___119.62px_119.62px_119.62px] grid-rows-[_113px] relative shrink-0 w-full" data-node-id="468:7047" data-name="Container">
                        <div className="col-1 content-stretch flex flex-col h-[113px] items-start justify-end justify-self-stretch p-[var(--spacing-2,8px)] relative rounded-[7px] row-1 self-start shrink-0" data-node-id="468:7048" data-name="Container">
                          <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[7px]">
                            <div className="absolute bg-[#bfd6c8] inset-0 rounded-[7px]" />
                            <img alt="" className="absolute max-w-none object-cover rounded-[7px] size-full" src={imgContainer} />
                          </div>
                          <div className="bg-[#f9fcf9] content-stretch flex flex-col items-start p-[4px] relative rounded-[3px] shrink-0 w-full" data-node-id="468:7049" data-name="Bold Text">
                            <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#1c3829] text-[12px] text-center tracking-[var(--static\/display-medium\/tracking,0px)] w-[94px]" data-node-id="468:7050">
                              Meet the team
                            </p>
                          </div>
                        </div>
                        <div className="bg-[#eff4e9] col-2 content-stretch flex flex-col gap-[3px] h-[113px] items-start justify-end justify-self-stretch p-[var(--spacing-2,8px)] relative rounded-[7px] row-1 self-start shrink-0" data-node-id="468:7051" data-name="Container">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:7052" data-name="Text">
                            <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#1c3829] text-[9px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7053">
                              VIDEO
                            </p>
                          </div>
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:7054" data-name="Bold Text">
                            <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#1c3829] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] w-[103.625px]" data-node-id="468:7055">
                              Dental cleaning FAQ
                            </p>
                          </div>
                        </div>
                        <div className="bg-[#dbece0] col-3 content-stretch flex flex-col gap-[3px] h-[113px] items-start justify-end justify-self-stretch p-[var(--spacing-2,8px)] relative rounded-[7px] row-1 self-start shrink-0" data-node-id="468:7056" data-name="Container">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:7057" data-name="Text">
                            <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#1c3829] text-[9px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7058">
                              POST
                            </p>
                          </div>
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:7059" data-name="Bold Text">
                            <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#1c3829] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] w-[103.625px]" data-node-id="468:7060">
                              Make time for your check-up
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start pt-[12px] relative shrink-0 w-full" data-node-id="468:7061" data-name="Container:margin">
                      <div className="bg-[#eaf4ed] content-stretch flex flex-col items-start px-[10px] py-[9px] relative rounded-[7px] shrink-0 w-full" data-node-id="468:7062" data-name="Container">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="468:7063"><Icon name="check" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" />Content calendar ready for review</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8df] border-solid col-2 content-stretch flex flex-col items-start justify-self-stretch p-[15px] relative rounded-[11px] row-1 self-stretch shrink-0" data-node-id="468:7064" data-name="Container">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:7065" data-name="Heading 4">
                      <p className="[word-break:break-word] font-inter font-bold leading-[22px] not-italic relative shrink-0 text-[16px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7066">
                        Publishing schedule
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col items-center pt-[9px] relative shrink-0 w-full" data-node-id="468:7067" data-name="Container:margin">
                      <div className="border-[#e6eee8] border-b border-solid content-stretch flex items-center justify-between py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="468:7068" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:7069" data-name="Bold Text">
                          <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#20362b] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7070">
                            Practice introduction
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:7071" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7072">
                            Post
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="border-[#e6eee8] border-b border-solid content-stretch flex items-center justify-between py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="468:7073" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:7074" data-name="Bold Text">
                        <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#20362b] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7075">
                          Treatment information
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:7076" data-name="Text">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7077">
                          Video
                        </p>
                      </div>
                    </div>
                    <div className="border-[#e6eee8] border-b border-solid content-stretch flex items-center justify-between py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="468:7078" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:7079" data-name="Bold Text">
                        <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#20362b] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7080">
                          Booking reminder
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:7081" data-name="Text">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7082">
                          Post
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start pt-[12px] relative shrink-0 w-full" data-node-id="468:7083" data-name="Container:margin">
                      <div className="bg-[#eaf4ed] content-stretch flex flex-col items-start px-[10px] py-[9px] relative rounded-[7px] shrink-0 w-full" data-node-id="468:7084" data-name="Container">
                        <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7085">
                          Approval flow
                        </p>
                        <div className="content-stretch flex flex-col h-[19px] items-start pt-[2px] relative shrink-0 w-[233.109px]" data-node-id="468:7086" data-name="Paragraph">
                          <p className="[word-break:break-word] font-inter font-normal leading-[17px] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7087">
                            Draft <Icon name="arrowRight" className="inline-block h-[1em] w-[1em] align-[-0.14em]" /> review <Icon name="arrowRight" className="inline-block h-[1em] w-[1em] align-[-0.14em]" /> publish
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
        <div className="border-[#e5ece7] border-solid border-t content-stretch flex gap-[66px] items-center pt-[48px] relative shrink-0" data-node-id="468:7088" data-name="Section">
          <div className="content-stretch flex gap-[18px] items-start relative shrink-0 w-[428px]" data-node-id="468:7089" data-name="Container">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-[28px]" data-node-id="468:7090" data-name="Text">
              <p className="[word-break:break-word] font-inter font-bold leading-[28px] not-italic relative shrink-0 text-[#24694d] text-[14px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7091">
                07
              </p>
            </div>
            <div className="content-stretch flex flex-[382_0_0] flex-col items-start min-w-px relative" data-node-id="468:7092" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:7093" data-name="Heading 2">
                <Link href="/services/monthly-performance-reports" className="contents"><p className="[word-break:break-word] font-inter font-bold leading-[30px] not-italic relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7094">
                  Monthly Performance Reports
                </p></Link>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[11px] relative shrink-0 w-full" data-node-id="468:7095" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[17px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] w-[382px]" data-node-id="468:7096">
                  See how your practice is performing online, what’s improving and where there’s room to grow.
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[43px] items-start pt-[15px] relative shrink-0 w-[382px]" data-node-id="468:7097" data-name="Heading 3">
                <p className="[word-break:break-word] font-inter font-bold leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7098">{`What's included`}</p>
              </div>
              <div className="content-stretch flex flex-col items-start pl-[20px] relative shrink-0 w-full" data-node-id="468:7099" data-name="List">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:7100" data-name="List Item">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:7101" data-name="Container">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7102">
                      Google Search and Maps rankings
                    </p>
                  </div>
                  <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="468:7103" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7104">
                      •
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:7105" data-name="List Item">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:7106" data-name="Container">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7107">
                      AI visibility and competitor insights
                    </p>
                  </div>
                  <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="468:7108" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7109">
                      •
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:7110" data-name="List Item">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:7111" data-name="Container">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7112">
                      Website and social media performance
                    </p>
                  </div>
                  <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="468:7113" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7114">
                      •
                    </p>
                  </div>
                </div>
              </div>
              <Link href="/services/monthly-performance-reports" className="content-stretch cursor-pointer flex flex-col h-[41px] items-start pt-[13px] relative shrink-0 w-[382px]" data-node-id="468:7115" data-name="Paragraph">
                <div className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#24694d] text-[15px] text-left tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7116">
                  <p className="leading-[28px]">Explore service <Icon name="arrowRight" className="inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                </div>
              </Link>
            </div>
          </div>
          <div className="bg-[#fbfdfb] border border-[#c9dbd1] border-solid content-stretch flex flex-col h-[537px] items-start overflow-clip relative rounded-[14px] shrink-0 w-[755px]" data-node-id="468:7117" data-name="Monthly Performance Reports browser visual">
            <div className="bg-[#e3eee7] border-[#dce8e0] border-b border-solid content-stretch flex h-[43px] items-center justify-between px-[15px] relative shrink-0 w-full" data-node-id="468:7118" data-name="Container">
              <div className="bg-[#f5faf6] content-stretch flex flex-col items-start px-[13px] py-[5px] relative rounded-[5px] shrink-0" data-node-id="468:7119" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7120">
                  Your practice
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:7121" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[17px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="468:7122"><Icon name="minus" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="square" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="x" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
              </div>
            </div>
            <div className="bg-[#f5f9f6] border-[#dce8e0] border-b border-solid content-stretch flex gap-[12px] h-[43px] items-center px-[15px] relative shrink-0 w-[753px]" data-node-id="468:7123" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:7124" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="468:7125"><Icon name="arrowLeft" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="refresh" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
              </div>
              <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8e0] border-solid content-stretch flex flex-[651_0_0] flex-col items-start min-w-px px-[11px] py-[6px] relative rounded-[6px]" data-node-id="468:7126" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#52665b] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7127">
                  yourpractice.co.us
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start pb-[var(--spacing-6,24px)] pt-[20px] px-[25px] relative shrink-0 w-full" data-node-id="468:7128" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:7129" data-name="Paragraph">
                <p className="[word-break:break-word] font-inter font-bold leading-[18px] not-italic relative shrink-0 text-[#247052] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] uppercase whitespace-nowrap" data-node-id="468:7130">
                  Monthly reporting
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[40px] items-start pt-[3px] relative shrink-0 w-[703px]" data-node-id="468:7131" data-name="Heading 3">
                <Link href="/services/monthly-performance-reports" className="contents"><p className="[word-break:break-word] font-inter font-bold leading-[37px] not-italic relative shrink-0 text-[31px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7132">
                  Monthly Performance Reports
                </p></Link>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[13px] relative shrink-0 w-full" data-node-id="468:7133" data-name="Container:margin">
                <div className="gap-x-[10px] gap-y-[10px] grid grid-cols-[___227.66px_227.67px_227.67px] grid-rows-[_60px] relative shrink-0 w-full" data-node-id="468:7134" data-name="Container">
                  <div className="bg-[#e9f4ed] col-1 content-stretch flex flex-col gap-[3px] items-start justify-self-stretch px-[11px] py-[9px] relative rounded-[7px] row-1 self-stretch shrink-0" data-node-id="468:7135" data-name="Container">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:7136" data-name="Text">
                      <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#326047] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7137">
                        Google Search
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:7138" data-name="Bold Text">
                      <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#174a34] text-[0px] whitespace-nowrap" data-node-id="468:7139">
                        <span className="leading-[normal] text-[21px]">{`7 `}</span>
                        <span className="font-inter font-normal leading-[normal] text-[10px]">rank</span>
                      </p>
                    </div>
                  </div>
                  <div className="bg-[#e9f4ed] col-2 content-stretch flex flex-col gap-[3px] items-start justify-self-stretch px-[11px] py-[9px] relative rounded-[7px] row-1 self-stretch shrink-0" data-node-id="468:7140" data-name="Container">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:7141" data-name="Text">
                      <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#326047] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7142">
                        Google Maps
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:7143" data-name="Bold Text">
                      <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#174a34] text-[0px] whitespace-nowrap" data-node-id="468:7144">
                        <span className="leading-[normal] text-[21px]">{`3 `}</span>
                        <span className="font-inter font-normal leading-[normal] text-[10px]">rank</span>
                      </p>
                    </div>
                  </div>
                  <div className="bg-[#e9f4ed] col-3 content-stretch flex flex-col gap-[3px] items-start justify-self-stretch px-[11px] py-[9px] relative rounded-[7px] row-1 self-stretch shrink-0" data-node-id="468:7145" data-name="Container">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:7146" data-name="Text">
                      <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#326047] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7147">
                        AI visibility
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:7148" data-name="Bold Text">
                      <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#174a34] text-[0px] whitespace-nowrap" data-node-id="468:7149">
                        <span className="leading-[normal] text-[21px]">{`12 `}</span>
                        <span className="font-inter font-normal leading-[normal] text-[10px]">mentions</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[10px] relative shrink-0 w-full" data-node-id="468:7150" data-name="Container:margin">
                <div className="gap-x-[13px] gap-y-[13px] grid grid-cols-[__392.58px_297.41px] grid-rows-[_168px] relative shrink-0 w-full" data-node-id="468:7151" data-name="Container">
                  <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8df] border-solid col-1 content-stretch flex flex-col items-start justify-self-stretch px-[13px] py-[11px] relative rounded-[11px] row-1 self-stretch shrink-0" data-node-id="468:7152" data-name="Container">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:7153" data-name="Heading 4">
                      <p className="[word-break:break-word] font-inter font-bold leading-[22px] not-italic relative shrink-0 text-[16px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7154">
                        Visibility over time
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col items-start pt-[2px] relative shrink-0 w-full" data-node-id="468:7155" data-name="Container:margin">
                      <div className="border-[#c9dfd1] border-b border-solid content-stretch flex h-[91px] items-end px-[7px] relative shrink-0 w-full" data-node-id="468:7156" data-name="Container">
                        <div className="bg-[#68a889] h-[25.188px] relative rounded-tl-[4px] rounded-tr-[4px] shrink-0 w-[35.047px]" data-node-id="468:7157" data-name="Italic Text" />
                        <div className="bg-[#9fc6af] h-[34.188px] relative rounded-tl-[4px] rounded-tr-[4px] shrink-0 w-[35.047px]" data-node-id="468:7158" data-name="Italic Text" />
                        <div className="bg-[#68a889] h-[40.5px] relative rounded-tl-[4px] rounded-tr-[4px] shrink-0 w-[35.047px]" data-node-id="468:7159" data-name="Italic Text" />
                        <div className="bg-[#9fc6af] h-[52.188px] relative rounded-tl-[4px] rounded-tr-[4px] shrink-0 w-[35.047px]" data-node-id="468:7160" data-name="Italic Text" />
                        <div className="bg-[#68a889] h-[61.188px] relative rounded-tl-[4px] rounded-tr-[4px] shrink-0 w-[35.047px]" data-node-id="468:7161" data-name="Italic Text" />
                        <div className="bg-[#9fc6af] h-[73.797px] relative rounded-tl-[4px] rounded-tr-[4px] shrink-0 w-[35.047px]" data-node-id="468:7162" data-name="Italic Text" />
                      </div>
                    </div>
                    <div className="content-stretch flex items-start justify-between pt-[5px] relative shrink-0 w-full" data-node-id="468:7163" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:7164" data-name="Text">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#52665b] text-[9px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7165">
                          Month 1
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:7166" data-name="Text">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#52665b] text-[9px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7167">
                          Month 2
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:7168" data-name="Text">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#52665b] text-[9px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7169">
                          Month 3
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8df] border-solid col-2 content-stretch flex flex-col items-start justify-self-stretch px-[13px] py-[11px] relative rounded-[11px] row-1 self-stretch shrink-0" data-node-id="468:7170" data-name="Container">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="468:7171" data-name="Heading 4">
                      <p className="[word-break:break-word] font-inter font-bold leading-[22px] not-italic relative shrink-0 text-[16px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7172">
                        Performance overview
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col items-center pt-[2px] relative shrink-0 w-full" data-node-id="468:7173" data-name="Container:margin">
                      <div className="border-[#e6eee8] border-b border-solid content-stretch flex items-center justify-between py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="468:7174" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:7175" data-name="Bold Text">
                          <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#20362b] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7176">
                            Website
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:7177" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7178">
                            Traffic
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="border-[#e6eee8] border-b border-solid content-stretch flex items-center justify-between py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="468:7179" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:7180" data-name="Bold Text">
                        <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#20362b] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7181">
                          Social media
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:7182" data-name="Text">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7183">
                          Engagement
                        </p>
                      </div>
                    </div>
                    <div className="border-[#e6eee8] border-b border-solid content-stretch flex items-center justify-between py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="468:7184" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:7185" data-name="Bold Text">
                        <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#20362b] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7186">
                          Competitors
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="468:7187" data-name="Text">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7188">
                          Insights
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col h-[24px] items-start pt-[7px] relative shrink-0 w-[269.406px]" data-node-id="468:7189" data-name="Paragraph">
                      <p className="[word-break:break-word] font-inter font-normal leading-[17px] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="468:7190">
                        Illustrative data
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div></div>
      <div className="relative w-full shrink-0 shrink-0"><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col items-center pt-[52px]" data-node-id="468:3723" data-name="Section:margin">
        <div className="bg-[#14271f] border border-[#203a2d] border-solid content-stretch flex flex-col items-start max-w-[1249px] pb-[44px] pt-[39px] px-[26px] relative rounded-[18px] shrink-0 w-[1249px]" data-node-id="468:3724" data-name="Section">
          <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="468:3725" data-name="Heading 2">
            <p className="[word-break:break-word] font-manrope font-medium leading-[51px] relative shrink-0 text-[44px] text-[color:var(--color-text-secondary,white)] text-center tracking-[-1.672px] whitespace-nowrap" data-node-id="468:3726">
              See where your practice stands.
            </p>
          </div>
          <div className="content-stretch flex flex-col h-[35px] items-center pt-[9px] relative shrink-0 w-[1195px]" data-node-id="468:3727" data-name="Paragraph">
            <p className="[word-break:break-word] font-inter font-normal leading-[26px] not-italic relative shrink-0 text-[#e5f0e9] text-[17px] text-center whitespace-nowrap" data-node-id="468:3728">
              Start with a free audit of how your practice appears on Google Search, Maps and AI platforms.
            </p>
          </div>
          <div className="content-stretch cursor-pointer flex gap-[9px] h-[63px] items-start justify-center pt-[20px] relative shrink-0 w-[1195px]" data-node-id="468:3729" data-name="Container">
            <Link href="/free-audit" className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[var(--color-action-secondary-stroke,white)] border-solid content-stretch flex h-full items-center justify-center px-[17px] py-[10px] relative rounded-[40px] shrink-0" data-node-id="468:3730" data-name="Text">
              <p className="[word-break:break-word] font-inter font-bold leading-[21px] not-italic relative shrink-0 text-[#214d39] text-[15px] text-center whitespace-nowrap" data-node-id="468:3731">
                Free Audit
              </p>
            </Link>
            <Link href="/contact" className="border border-[#668478] border-solid content-stretch flex h-full items-center justify-center min-h-[40px] px-[15px] py-[var(--spacing-2,8px)] relative rounded-[32px] shrink-0" data-node-id="478:8616" data-name="Text">
              <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#f8fcf9] text-[13px] text-left whitespace-nowrap" data-node-id="478:8617">
                Get in touch
              </p>
            </Link>
          </div>
        </div>
      </div></div>
      <div className="relative w-full shrink-0 bg-white shrink-0"><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col h-[503px] items-center justify-end" data-node-id="584:19303">
        <div className="bg-[#0f1a16] content-stretch flex flex-col h-[409px] items-start pb-[36px] pt-[56px] px-[76px] relative shrink-0 w-full [box-shadow:0_0_0_100vmax_#0f1a16] [clip-path:inset(0_-100vmax)]" data-node-id="584:19304" data-name="Main Content - Hyclinics footer (Hyclinics · Footer redesign)">
          <div className="gap-x-[53px] gap-y-[53px] grid grid-cols-[____310px_144px_304px_372px] grid-rows-[_237px] relative shrink-0 w-full" data-node-id="584:19305" data-name="Container">
            <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:19306" data-name="Container">
              <Link href="/" className="content-stretch cursor-pointer flex items-start py-[8px] relative shrink-0 w-[160px]" data-node-id="584:19307" aria-label="HyClinics home">
                <div className="h-[28.24px] mr-[-75px] relative shrink-0 w-[124px]" data-node-id="584:19308" data-name="HyClinics · Home">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHyClinicsHome} />
                </div>
                <p className="[word-break:break-word] font-manrope font-bold leading-[normal] relative shrink-0 text-[20px] text-[color:var(--hyclinics-white,white)] text-left whitespace-nowrap" data-node-id="584:19309">
                  HyClinics
                </p>
              </Link>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19310" data-name="Content column">
                <p className="[word-break:break-word] font-inter font-normal leading-[24px] not-italic relative shrink-0 text-[#d4e8e4] text-[17px] w-[390px]" data-node-id="584:19311">
                  Good care deserves to be found.
                </p>
              </div>
              <div className="content-stretch cursor-pointer flex gap-[9px] h-[64px] items-start pt-[var(--spacing-6,24px)] relative shrink-0 w-[310px]" data-node-id="584:19312" data-name="Container">
                <Link href="/free-audit" className="bg-[#fbfdfc] border border-[#fbfdfc] border-solid content-stretch flex h-full items-center justify-center min-h-[40px] px-[15px] py-[var(--spacing-2,8px)] relative rounded-[32px] shrink-0" data-node-id="584:19313" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-bold leading-[20px] not-italic relative shrink-0 text-[13px] text-[color:var(--hyclinics-forest,#0f1a16)] text-left whitespace-nowrap" data-node-id="584:19314">
                    Free Audit
                  </p>
                </Link>
                <Link href="/contact" className="border border-[#668478] border-solid content-stretch flex h-full items-center justify-center min-h-[40px] px-[15px] py-[var(--spacing-2,8px)] relative rounded-[32px] shrink-0" data-node-id="584:19315" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#f8fcf9] text-[13px] text-left whitespace-nowrap" data-node-id="584:19316">
                    Get in touch
                  </p>
                </Link>
              </div>
            </div>
            <div className="col-2 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:19317" data-name="Section">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19318" data-name="Heading 2">
                <p className="[word-break:break-word] font-manrope font-medium leading-[23px] relative shrink-0 text-[#f7fcf9] text-[17px] whitespace-nowrap" data-node-id="584:19319">
                  Explore
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[10px] h-[154px] items-start pt-[14px] relative shrink-0 w-[144px]" data-node-id="584:19320" data-name="List">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19321" data-name="List Item">
                  <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19322">
                    Services
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19323" data-name="List Item">
                  <Link href="/about" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19324">
                    <p className="leading-[20px]">About Us</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19325" data-name="List Item">
                  <Link href="/faq" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19326">
                    <p className="leading-[20px]">FAQs</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19327" data-name="List Item">
                  <Link href="/free-audit" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19328">
                    <p className="leading-[20px]">Free Audit</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19329" data-name="List Item">
                  <Link href="/leixir" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19330">
                    <p className="leading-[20px]">Leixir</p>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-3 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:19331" data-name="Section">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19332" data-name="Heading 2">
                <p className="[word-break:break-word] font-manrope font-medium leading-[23px] relative shrink-0 text-[#f7fcf9] text-[17px] whitespace-nowrap" data-node-id="584:19333">
                  Services
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[10px] h-[214px] items-start pt-[14px] relative shrink-0 w-[304px]" data-node-id="584:19334" data-name="List">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19335" data-name="List Item">
                  <Link href="/services/dental-seo" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19336">
                    <p className="leading-[20px]">Dental SEO</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19337" data-name="List Item">
                  <Link href="/services/google-business-profile-management" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19338">
                    <p className="leading-[20px]">Google Business Profile Management</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19339" data-name="List Item">
                  <Link href="/services/website-design-development" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19340">
                    <p className="leading-[20px]">{`Website Design & Development`}</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19341" data-name="List Item">
                  <Link href="/services/ai-search-visibility" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19342">
                    <p className="leading-[20px]">AI Search Visibility</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19343" data-name="List Item">
                  <Link href="/services/local-listings-visibility" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19344">
                    <p className="leading-[20px]">{`Local Listings & Visibility`}</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19345" data-name="List Item">
                  <Link href="/services/social-media-management" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19346">
                    <p className="leading-[20px]">Social Media Management</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19347" data-name="List Item">
                  <Link href="/services/monthly-performance-reports" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19348">
                    <p className="leading-[20px]">Monthly Performance Reports</p>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-4 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:19349" data-name="Section">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19350" data-name="Heading 2">
                <p className="[word-break:break-word] font-manrope font-medium leading-[23px] relative shrink-0 text-[#f7fcf9] text-[17px] whitespace-nowrap" data-node-id="584:19351">
                  Specialty Marketing
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[10px] h-[184px] items-start pt-[14px] relative shrink-0 w-[372px]" data-node-id="584:19352" data-name="List">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19353" data-name="List Item">
                  <Link href="/specialties/orthodontic-digital-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19354">
                    <p className="leading-[20px]">Orthodontic Digital Marketing</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19355" data-name="List Item">
                  <Link href="/specialties/endodontist-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19356">
                    <p className="leading-[20px]">Endodontist Marketing</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19357" data-name="List Item">
                  <Link href="/specialties/periodontist-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19358">
                    <p className="leading-[20px]">Periodontist Marketing</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19359" data-name="List Item">
                  <Link href="/specialties/oral-surgeon-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19360">
                    <p className="leading-[20px]">Oral Surgeon Marketing</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19361" data-name="List Item">
                  <Link href="/specialties/pediatric-dentist-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19362">
                    <p className="leading-[20px]">Pediatric Dentist Marketing</p>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-center pt-[37px] relative shrink-0 w-full" data-node-id="584:19363" data-name="Container:margin">
            <div className="border-[#4e6358] border-solid border-t content-stretch flex items-center justify-between pt-[22px] relative shrink-0 w-full" data-node-id="584:19364" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="584:19365" data-name="Paragraph">
                <a className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#cddfd5] text-[13px] whitespace-nowrap" data-node-id="584:19366">
                  <p className="leading-[20px]">© 2026 HyClinics</p>
                </a>
              </div>
              <div className="content-stretch flex gap-[25px] h-[20px] items-start relative shrink-0" data-node-id="584:19367" data-name="Container">
                <div className="content-stretch flex gap-[var(--spacing-6,24px)] h-full items-start relative shrink-0" data-node-id="584:19368" data-name="List - Social media">
                  <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:19369" data-name="List Item">
                    <a href="https://www.instagram.com/hyclinics/" target="_blank" rel="noreferrer" className="contents"><p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19370">
                      Instagram
                    </p></a>
                  </div>
                  <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:19371" data-name="List Item">
                    <a href="http://facebook.com/people/HyClinics/61595463295738/" target="_blank" rel="noreferrer" className="contents"><p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19372">
                      Facebook
                    </p></a>
                  </div>
                </div>
                <div className="border-[#4e6358] border-l border-solid content-stretch flex gap-[var(--spacing-6,24px)] h-full items-start pl-[25px] relative shrink-0" data-node-id="584:19373" data-name="List - Policies">
                  <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:19374" data-name="List Item">
                    <Link href="/privacy" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19375">
                      <p className="leading-[20px]">Privacy Policy</p>
                    </Link>
                  </div>
                  <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:19376" data-name="List Item">
                    <Link href="/terms" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19377">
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
      <ServicesPage />
    </div>;
}