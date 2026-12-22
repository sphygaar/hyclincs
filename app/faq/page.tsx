import Link from "next/link";
import { Icon } from "@/components/Icons";
import FaqInteractive from "@/components/FaqInteractive";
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
function FaqPage() {
  return <div className="bg-[var(--color-action-secondary-hover-bg,white)] content-stretch flex flex-col items-start relative w-full" data-node-id="511:73" data-name="FAQ page">
      <div className="relative w-full shrink-0 shrink-0" style={{
      backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1441 374' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(6.5 -27.063 -104.27 -9.8288 656 270.63)'><stop stop-color='rgba(51,120,92,1)' offset='0.02'/><stop stop-color='rgba(87,147,111,1)' offset='0.43'/><stop stop-color='rgba(119,180,164,1)' offset='0.77'/><stop stop-color='rgba(158,199,188,1)' offset='0.88002'/><stop stop-color='rgba(196,217,212,1)' offset='0.99003'/></radialGradient></defs></svg>\")"
    }}><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col items-start pb-[91px] pt-[23px] px-[96px]" data-node-id="511:74" data-name="Header">
        <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="511:103" data-name="Container:margin">
          <NavPill />
        </div>
        <div className="content-stretch flex flex-col h-[198px] items-start pt-[57px] relative shrink-0 w-[1249px]" data-node-id="511:91" data-name="Container">
          <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="511:92" data-name="Paragraph">
            <p className="[word-break:break-word] font-inter font-bold leading-[19.2px] not-italic relative shrink-0 text-[#d6ebdf] text-[24px] text-center uppercase whitespace-nowrap" data-node-id="511:93">
              Help center
            </p>
          </div>
          <div className="content-stretch flex flex-col h-[78px] items-center pt-[10px] relative shrink-0 w-[1249px]" data-node-id="511:95" data-name="Heading 1">
            <p className="[word-break:break-word] font-manrope font-medium leading-[50px] relative shrink-0 text-[62px] text-[color:var(--color-text-secondary,white)] text-center whitespace-nowrap" data-node-id="511:96">
              Frequently asked questions
            </p>
          </div>
          <div className="content-stretch flex flex-col h-[43px] items-center pt-[14px] relative shrink-0 w-[1249px]" data-node-id="511:98" data-name="Paragraph">
            <p className="[word-break:break-word] font-inter font-normal leading-[28.8px] not-italic relative shrink-0 text-[#eff6f1] text-[18px] text-center whitespace-nowrap" data-node-id="511:99">
              Find answers about HyClinics, our work, and what you get with a free audit.
            </p>
          </div>
        </div>
      </div></div>
      <div className="relative w-full shrink-0 overflow-clip shrink-0"><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col items-center" data-node-id="512:16858" data-name="FAQ content · 1249 px">
        <div className="content-stretch flex flex-col gap-[48px] items-start overflow-clip pb-[64px] pt-[56px] relative shrink-0 w-[1249px]" data-node-id="512:16603" data-name="FAQ content · 1249 px">
          <div className="[word-break:break-word] content-stretch flex gap-[20px] items-start not-italic overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="512:16604" data-name="Search and topic controls">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip relative" data-node-id="512:16605" data-name="Search questions">
              <p className="font-inter font-bold leading-[20px] relative shrink-0 text-[#245842] text-[14px]" data-node-id="512:16606">
                Search questions
              </p>
              <div className="bg-[#f4f8f5] border border-[#dde8e0] border-solid content-stretch flex font-inter font-normal gap-[11px] items-center leading-[24px] overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-full" data-node-id="512:16607" data-name="Search questions…">
                <p className="relative shrink-0 text-[#245842] text-[19px]" data-node-id="512:16608">
                  <Icon name="seo" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                </p>
                <input id="faq-search" type="text" autoComplete="off" aria-label="Search questions" placeholder="Search questions…" className="min-w-0 flex-1 bg-transparent font-inter text-[16px] text-[#42594e] outline-none placeholder:text-[#42594e]" />
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-[320px]" data-node-id="512:16610" data-name="Browse by topic">
              <p className="font-inter font-bold leading-[20px] relative shrink-0 text-[#245842] text-[14px]" data-node-id="512:16611">
                Browse by topic
              </p>
              <div className="bg-[#f4f8f5] border border-[#dde8e0] border-solid content-stretch flex font-inter font-normal items-center justify-between leading-[24px] overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-full" data-node-id="512:16612" data-name="All topics">
                <select id="faq-topic" aria-label="Browse by topic" defaultValue="all" className="min-w-0 flex-1 cursor-pointer appearance-none bg-transparent font-inter text-[16px] text-[#42594e] outline-none"><option value="all">All topics</option></select>
                <p className="pointer-events-none relative shrink-0 text-[#245842] text-[19px]" data-node-id="512:16613">
                  <Icon name="chevR" className="inline-block h-[1em] w-[1em] rotate-90 align-[-0.14em]" />
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[16px] items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16615" data-name="Why it matters: how patients find a dentist today">
            <div className="content-stretch flex gap-[14px] items-center overflow-clip relative shrink-0 w-full" data-node-id="512:16616" data-name="Topic heading">
              <p className="[word-break:break-word] font-manrope font-bold leading-[39px] relative shrink-0 text-[#162622] text-[30px] whitespace-nowrap" data-node-id="512:16617">
                Why it matters: how patients find a dentist today
              </p>
              <div className="bg-[#e6f1e9] content-stretch flex items-start overflow-clip px-[12px] py-[5px] relative rounded-[16px] shrink-0" data-node-id="512:16618" data-name="Question count">
                <p className="[word-break:break-word] font-inter font-bold leading-[19px] not-italic relative shrink-0 text-[#245842] text-[13px] whitespace-nowrap" data-node-id="512:16619">
                  5 questions
                </p>
              </div>
            </div>
            <div className="bg-[#edf4ee] border border-[#bed6c9] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[28px] py-[24px] relative rounded-[18px] shrink-0 w-full" data-node-id="512:16620" data-name="How do patients find a new dentist today?">
              <div className="content-stretch flex gap-[18px] items-center overflow-clip relative shrink-0 w-full" data-node-id="512:16621" data-name="Question">
                <p className="[word-break:break-word] flex-[1_0_0] font-manrope font-bold leading-[31px] min-w-px relative text-[#162622] text-[23px]" data-node-id="512:16622">
                  How do patients find a new dentist today?
                </p>
                <div className="bg-[#fcfdfc] border border-[#cbded1] border-solid content-stretch flex items-center justify-center relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="554:12813" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[16px] not-italic relative shrink-0 text-[#366e55] text-[16px] whitespace-nowrap" data-node-id="554:12814">
                    <Icon name="minus" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16624" data-name="Answer">
                <p className="[word-break:break-word] font-inter font-normal leading-[29px] not-italic relative shrink-0 text-[#42594e] text-[18px] w-full" data-node-id="512:16625">
                  Most start with a search on Google, Google Maps or an AI assistant. Typical searches are “dentist near me”, “emergency dentist open now” or “recommend a good dentist near me”. If your practice doesn’t show up in those results, nearby patients may book with another clinic without ever seeing yours.
                </p>
              </div>
            </div>
            <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[28px] py-[24px] relative rounded-[18px] shrink-0 w-full" data-node-id="512:16626" data-name="Why does my practice need to show up on Google Maps?">
              <div className="content-stretch flex gap-[18px] items-center overflow-clip relative shrink-0 w-full" data-node-id="512:16627" data-name="Question">
                <p className="[word-break:break-word] flex-[1_0_0] font-manrope font-bold leading-[31px] min-w-px relative text-[#162622] text-[23px]" data-node-id="512:16628">
                  Why does my practice need to show up on Google Maps?
                </p>
                <div className="border border-[#c5dacc] border-solid grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="525:82" data-name="Text">
                  <p className="[word-break:break-word] col-1 font-inter font-normal h-[22px] justify-self-center leading-[18px] not-italic relative row-1 self-center shrink-0 text-[#28694c] text-[18px] w-[12px]" data-node-id="525:83">
                    +
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16630" data-name="Answer">
                <p className="[word-break:break-word] font-inter font-normal leading-[29px] not-italic relative shrink-0 text-[#42594e] text-[18px] w-full" data-node-id="512:16631">
                  Patients want a dentist close to home, and Google Maps is where they compare nearby clinics. The top three Maps results get the most attention, so being in them makes your practice easy to find and choose.
                </p>
              </div>
            </div>
            <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[28px] py-[24px] relative rounded-[18px] shrink-0 w-full" data-node-id="512:16632" data-name="What is AI search visibility, and why does it matter for dentists?">
              <div className="content-stretch flex gap-[18px] items-center overflow-clip relative shrink-0 w-full" data-node-id="512:16633" data-name="Question">
                <p className="[word-break:break-word] flex-[1_0_0] font-manrope font-bold leading-[31px] min-w-px relative text-[#162622] text-[23px]" data-node-id="512:16634">
                  What is AI search visibility, and why does it matter for dentists?
                </p>
                <div className="border border-[#c5dacc] border-solid grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="525:85" data-name="Text">
                  <p className="[word-break:break-word] col-1 font-inter font-normal h-[22px] justify-self-center leading-[18px] not-italic relative row-1 self-center shrink-0 text-[#28694c] text-[18px] w-[12px]" data-node-id="525:86">
                    +
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16636" data-name="Answer">
                <p className="[word-break:break-word] font-inter font-normal leading-[29px] not-italic relative shrink-0 text-[#42594e] text-[18px] w-full" data-node-id="512:16637">
                  AI search visibility is how often tools like ChatGPT, Gemini and Claude name your practice when patients ask for a dentist. More patients now ask AI for recommendations instead of scrolling search results. It is becoming a new front door to your practice, and most clinics aren’t ready for it yet.
                </p>
              </div>
            </div>
            <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[28px] py-[24px] relative rounded-[18px] shrink-0 w-full" data-node-id="512:16638" data-name="What are patients actually searching for when they look for a dentist?">
              <div className="content-stretch flex gap-[18px] items-center overflow-clip relative shrink-0 w-full" data-node-id="512:16639" data-name="Question">
                <p className="[word-break:break-word] flex-[1_0_0] font-manrope font-bold leading-[31px] min-w-px relative text-[#162622] text-[23px]" data-node-id="512:16640">
                  What are patients actually searching for when they look for a dentist?
                </p>
                <div className="border border-[#c5dacc] border-solid grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="525:88" data-name="Text">
                  <p className="[word-break:break-word] col-1 font-inter font-normal h-[22px] justify-self-center leading-[18px] not-italic relative row-1 self-center shrink-0 text-[#28694c] text-[18px] w-[12px]" data-node-id="525:89">
                    +
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16642" data-name="Answer">
                <p className="[word-break:break-word] font-inter font-normal leading-[29px] not-italic relative shrink-0 text-[#42594e] text-[18px] w-full" data-node-id="512:16643">
                  Simple, local, urgent searches: “dentist near me”, “best dentist near me”, “dental clinic open now”, plus treatment searches like implants or Invisalign. We map these searches to your services so your practice shows up for the treatments you want to grow.
                </p>
              </div>
            </div>
            <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[28px] py-[24px] relative rounded-[18px] shrink-0 w-full" data-node-id="512:16644" data-name="My practice gets referrals. Do I still need local SEO?">
              <div className="content-stretch flex gap-[18px] items-center overflow-clip relative shrink-0 w-full" data-node-id="512:16645" data-name="Question">
                <p className="[word-break:break-word] flex-[1_0_0] font-manrope font-bold leading-[31px] min-w-px relative text-[#162622] text-[23px]" data-node-id="512:16646">
                  My practice gets referrals. Do I still need local SEO?
                </p>
                <div className="border border-[#c5dacc] border-solid grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="525:91" data-name="Text">
                  <p className="[word-break:break-word] col-1 font-inter font-normal h-[22px] justify-self-center leading-[18px] not-italic relative row-1 self-center shrink-0 text-[#28694c] text-[18px] w-[12px]" data-node-id="525:92">
                    +
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16648" data-name="Answer">
                <p className="[word-break:break-word] font-inter font-normal leading-[29px] not-italic relative shrink-0 text-[#42594e] text-[18px] w-full" data-node-id="512:16649">
                  Yes. Even referred patients look you up online before they call. An incomplete Google profile, an outdated website or no AI presence can lose you a patient who was already sent your way.
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[16px] items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16650" data-name="What HyClinics does and how it works">
            <div className="content-stretch flex gap-[14px] items-center overflow-clip relative shrink-0 w-full" data-node-id="512:16651" data-name="Topic heading">
              <p className="[word-break:break-word] font-manrope font-bold leading-[39px] relative shrink-0 text-[#162622] text-[30px] whitespace-nowrap" data-node-id="512:16652">
                What HyClinics does and how it works
              </p>
              <div className="bg-[#e6f1e9] content-stretch flex items-start overflow-clip px-[12px] py-[5px] relative rounded-[16px] shrink-0" data-node-id="512:16653" data-name="Question count">
                <p className="[word-break:break-word] font-inter font-bold leading-[19px] not-italic relative shrink-0 text-[#245842] text-[13px] whitespace-nowrap" data-node-id="512:16654">
                  5 questions
                </p>
              </div>
            </div>
            <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[28px] py-[24px] relative rounded-[18px] shrink-0 w-full" data-node-id="512:16655" data-name="What is HyClinics?">
              <div className="content-stretch flex gap-[18px] items-center overflow-clip relative shrink-0 w-full" data-node-id="512:16656" data-name="Question">
                <p className="[word-break:break-word] flex-[1_0_0] font-manrope font-bold leading-[31px] min-w-px relative text-[#162622] text-[23px]" data-node-id="512:16657">
                  What is HyClinics?
                </p>
                <div className="border border-[#c5dacc] border-solid grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="525:94" data-name="Text">
                  <p className="[word-break:break-word] col-1 font-inter font-normal h-[22px] justify-self-center leading-[18px] not-italic relative row-1 self-center shrink-0 text-[#28694c] text-[18px] w-[12px]" data-node-id="525:95">
                    +
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16659" data-name="Answer">
                <p className="[word-break:break-word] font-inter font-normal leading-[29px] not-italic relative shrink-0 text-[#42594e] text-[18px] w-full" data-node-id="512:16660">
                  HyClinics is a one-stop dental marketing partner. We help nearby patients find and choose your practice on Google Search, Google Maps and AI platforms, and we run your social media so patients get to know your team and treatments before their first visit. We look after your practice online; you look after your patients.
                </p>
              </div>
            </div>
            <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[28px] py-[24px] relative rounded-[18px] shrink-0 w-full" data-node-id="512:16661" data-name="What dental marketing services does HyClinics offer?">
              <div className="content-stretch flex gap-[18px] items-center overflow-clip relative shrink-0 w-full" data-node-id="512:16662" data-name="Question">
                <p className="[word-break:break-word] flex-[1_0_0] font-manrope font-bold leading-[31px] min-w-px relative text-[#162622] text-[23px]" data-node-id="512:16663">
                  What dental marketing services does HyClinics offer?
                </p>
                <div className="border border-[#c5dacc] border-solid grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="525:97" data-name="Text">
                  <p className="[word-break:break-word] col-1 font-inter font-normal h-[22px] justify-self-center leading-[18px] not-italic relative row-1 self-center shrink-0 text-[#28694c] text-[18px] w-[12px]" data-node-id="525:98">
                    +
                  </p>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col font-inter font-normal gap-[4px] items-start leading-[29px] not-italic overflow-clip relative shrink-0 text-[18px] w-full" data-node-id="512:16665" data-name="Answer">
                <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16666" data-name="List item">
                  <p className="relative shrink-0 text-[#245842] whitespace-nowrap" data-node-id="512:16667">
                    •
                  </p>
                  <Link href="/services/dental-seo" className="contents"><p className="flex-[1_0_0] min-w-px relative text-[#42594e]" data-node-id="512:16668">
                    Dental SEO
                  </p></Link>
                </div>
                <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16669" data-name="List item">
                  <p className="relative shrink-0 text-[#245842] whitespace-nowrap" data-node-id="512:16670">
                    •
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative text-[#42594e]" data-node-id="512:16671">
                    Google Business Profile management
                  </p>
                </div>
                <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16672" data-name="List item">
                  <p className="relative shrink-0 text-[#245842] whitespace-nowrap" data-node-id="512:16673">
                    •
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative text-[#42594e]" data-node-id="512:16674">
                    Website design and development
                  </p>
                </div>
                <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16675" data-name="List item">
                  <p className="relative shrink-0 text-[#245842] whitespace-nowrap" data-node-id="512:16676">
                    •
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative text-[#42594e]" data-node-id="512:16677">
                    AI search visibility
                  </p>
                </div>
                <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16678" data-name="List item">
                  <p className="relative shrink-0 text-[#245842] whitespace-nowrap" data-node-id="512:16679">
                    •
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative text-[#42594e]" data-node-id="512:16680">
                    Local listings
                  </p>
                </div>
                <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16681" data-name="List item">
                  <p className="relative shrink-0 text-[#245842] whitespace-nowrap" data-node-id="512:16682">
                    •
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative text-[#42594e]" data-node-id="512:16683">
                    Social media management
                  </p>
                </div>
                <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16684" data-name="List item">
                  <p className="relative shrink-0 text-[#245842] whitespace-nowrap" data-node-id="512:16685">
                    •
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative text-[#42594e]" data-node-id="512:16686">
                    Monthly performance reports
                  </p>
                </div>
                <p className="relative shrink-0 text-[#42594e] w-full" data-node-id="512:16687">
                  All handled by one team.
                </p>
              </div>
            </div>
            <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[28px] py-[24px] relative rounded-[18px] shrink-0 w-full" data-node-id="512:16688" data-name="How does HyClinics work?">
              <div className="content-stretch flex gap-[18px] items-center overflow-clip relative shrink-0 w-full" data-node-id="512:16689" data-name="Question">
                <p className="[word-break:break-word] flex-[1_0_0] font-manrope font-bold leading-[31px] min-w-px relative text-[#162622] text-[23px]" data-node-id="512:16690">
                  How does HyClinics work?
                </p>
                <div className="border border-[#c5dacc] border-solid grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="525:100" data-name="Text">
                  <p className="[word-break:break-word] col-1 font-inter font-normal h-[22px] justify-self-center leading-[18px] not-italic relative row-1 self-center shrink-0 text-[#28694c] text-[18px] w-[12px]" data-node-id="525:101">
                    +
                  </p>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col font-inter font-normal gap-[4px] items-start leading-[29px] not-italic overflow-clip relative shrink-0 text-[18px] w-full" data-node-id="512:16692" data-name="Answer">
                <p className="relative shrink-0 text-[#42594e] w-full" data-node-id="512:16693">
                  Four simple steps:
                </p>
                <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16694" data-name="List item">
                  <p className="relative shrink-0 text-[#245842] whitespace-nowrap" data-node-id="512:16695">
                    •
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative text-[#42594e]" data-node-id="512:16696">
                    We check: we audit your online visibility.
                  </p>
                </div>
                <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16697" data-name="List item">
                  <p className="relative shrink-0 text-[#245842] whitespace-nowrap" data-node-id="512:16698">
                    •
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative text-[#42594e]" data-node-id="512:16699">
                    We talk: a 30-minute brief call about your practice and goals.
                  </p>
                </div>
                <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16700" data-name="List item">
                  <p className="relative shrink-0 text-[#245842] whitespace-nowrap" data-node-id="512:16701">
                    •
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative text-[#42594e]" data-node-id="512:16702">
                    We create: content made with AI and polished by our team.
                  </p>
                </div>
                <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16703" data-name="List item">
                  <p className="relative shrink-0 text-[#245842] whitespace-nowrap" data-node-id="512:16704">
                    •
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative text-[#42594e]" data-node-id="512:16705">
                    You approve: nothing publishes without your go-ahead. Once you approve, posts go live automatically on your Instagram and Facebook pages.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[28px] py-[24px] relative rounded-[18px] shrink-0 w-full" data-node-id="512:16706" data-name="How is HyClinics different from a dental marketing agency or software tool?">
              <div className="content-stretch flex gap-[18px] items-center overflow-clip relative shrink-0 w-full" data-node-id="512:16707" data-name="Question">
                <p className="[word-break:break-word] flex-[1_0_0] font-manrope font-bold leading-[31px] min-w-px relative text-[#162622] text-[23px]" data-node-id="512:16708">
                  How is HyClinics different from a dental marketing agency or software tool?
                </p>
                <div className="border border-[#c5dacc] border-solid grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="525:103" data-name="Text">
                  <p className="[word-break:break-word] col-1 font-inter font-normal h-[22px] justify-self-center leading-[18px] not-italic relative row-1 self-center shrink-0 text-[#28694c] text-[18px] w-[12px]" data-node-id="525:104">
                    +
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16710" data-name="Answer">
                <p className="[word-break:break-word] font-inter font-normal leading-[29px] not-italic relative shrink-0 text-[#42594e] text-[18px] w-full" data-node-id="512:16711">
                  Agencies often handle websites, social media, blogs and reports as separate services. Software tools leave the work to you. HyClinics includes all of it, done for you: Maps, Search, AI visibility, website, social media, content and reporting.
                </p>
              </div>
            </div>
            <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[28px] py-[24px] relative rounded-[18px] shrink-0 w-full" data-node-id="512:16712" data-name="Do you use AI to create content? Will it sound generic?">
              <div className="content-stretch flex gap-[18px] items-center overflow-clip relative shrink-0 w-full" data-node-id="512:16713" data-name="Question">
                <p className="[word-break:break-word] flex-[1_0_0] font-manrope font-bold leading-[31px] min-w-px relative text-[#162622] text-[23px]" data-node-id="512:16714">
                  Do you use AI to create content? Will it sound generic?
                </p>
                <div className="border border-[#c5dacc] border-solid grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="525:106" data-name="Text">
                  <p className="[word-break:break-word] col-1 font-inter font-normal h-[22px] justify-self-center leading-[18px] not-italic relative row-1 self-center shrink-0 text-[#28694c] text-[18px] w-[12px]" data-node-id="525:107">
                    +
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16716" data-name="Answer">
                <p className="[word-break:break-word] font-inter font-normal leading-[29px] not-italic relative shrink-0 text-[#42594e] text-[18px] w-full" data-node-id="512:16717">
                  We use AI for speed and our team for quality. Every post, blog and treatment page is planned around your practice, checked by a person, and approved by you before it goes live.
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[16px] items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16718" data-name="Getting started: the first month and first 3 months">
            <div className="content-stretch flex gap-[14px] items-center overflow-clip relative shrink-0 w-full" data-node-id="512:16719" data-name="Topic heading">
              <p className="[word-break:break-word] font-manrope font-bold leading-[39px] relative shrink-0 text-[#162622] text-[30px] whitespace-nowrap" data-node-id="512:16720">
                Getting started: the first month and first 3 months
              </p>
              <div className="bg-[#e6f1e9] content-stretch flex items-start overflow-clip px-[12px] py-[5px] relative rounded-[16px] shrink-0" data-node-id="512:16721" data-name="Question count">
                <p className="[word-break:break-word] font-inter font-bold leading-[19px] not-italic relative shrink-0 text-[#245842] text-[13px] whitespace-nowrap" data-node-id="512:16722">
                  5 questions
                </p>
              </div>
            </div>
            <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[28px] py-[24px] relative rounded-[18px] shrink-0 w-full" data-node-id="512:16723" data-name="What’s included in the free visibility audit?">
              <div className="content-stretch flex gap-[18px] items-center overflow-clip relative shrink-0 w-full" data-node-id="512:16724" data-name="Question">
                <p className="[word-break:break-word] flex-[1_0_0] font-manrope font-bold leading-[31px] min-w-px relative text-[#162622] text-[23px]" data-node-id="512:16725">
                  What’s included in the free visibility audit?
                </p>
                <div className="border border-[#c5dacc] border-solid grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="525:109" data-name="Text">
                  <p className="[word-break:break-word] col-1 font-inter font-normal h-[22px] justify-self-center leading-[18px] not-italic relative row-1 self-center shrink-0 text-[#28694c] text-[18px] w-[12px]" data-node-id="525:110">
                    +
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16727" data-name="Answer">
                <p className="[word-break:break-word] font-inter font-normal leading-[29px] not-italic relative shrink-0 text-[#42594e] text-[18px] w-full" data-node-id="512:16728">
                  We review how your practice appears on Google Search, Google Maps and AI assistants, and compare you with nearby competitors. You get the report within three business days, with no obligation.
                </p>
              </div>
            </div>
            <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[28px] py-[24px] relative rounded-[18px] shrink-0 w-full" data-node-id="512:16729" data-name="What happens in the first month?">
              <div className="content-stretch flex gap-[18px] items-center overflow-clip relative shrink-0 w-full" data-node-id="512:16730" data-name="Question">
                <p className="[word-break:break-word] flex-[1_0_0] font-manrope font-bold leading-[31px] min-w-px relative text-[#162622] text-[23px]" data-node-id="512:16731">
                  What happens in the first month?
                </p>
                <div className="border border-[#c5dacc] border-solid grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="525:112" data-name="Text">
                  <p className="[word-break:break-word] col-1 font-inter font-normal h-[22px] justify-self-center leading-[18px] not-italic relative row-1 self-center shrink-0 text-[#28694c] text-[18px] w-[12px]" data-node-id="525:113">
                    +
                  </p>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col font-inter font-normal gap-[4px] items-start leading-[29px] not-italic overflow-clip relative shrink-0 text-[18px] w-full" data-node-id="512:16733" data-name="Answer">
                <p className="relative shrink-0 text-[#42594e] w-full" data-node-id="512:16734">
                  We get the basics right:
                </p>
                <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16735" data-name="List item">
                  <p className="relative shrink-0 text-[#245842] whitespace-nowrap" data-node-id="512:16736">
                    •
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative text-[#42594e]" data-node-id="512:16737">
                    Visibility audit
                  </p>
                </div>
                <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16738" data-name="List item">
                  <p className="relative shrink-0 text-[#245842] whitespace-nowrap" data-node-id="512:16739">
                    •
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative text-[#42594e]" data-node-id="512:16740">
                    Google Business Profile updated with services and photos
                  </p>
                </div>
                <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16741" data-name="List item">
                  <p className="relative shrink-0 text-[#245842] whitespace-nowrap" data-node-id="512:16742">
                    •
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative text-[#42594e]" data-node-id="512:16743">
                    Consistent details across directories
                  </p>
                </div>
                <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16744" data-name="List item">
                  <p className="relative shrink-0 text-[#245842] whitespace-nowrap" data-node-id="512:16745">
                    •
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative text-[#42594e]" data-node-id="512:16746">
                    Website built or optimised for Google and AI
                  </p>
                </div>
                <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16747" data-name="List item">
                  <p className="relative shrink-0 text-[#245842] whitespace-nowrap" data-node-id="512:16748">
                    •
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative text-[#42594e]" data-node-id="512:16749">
                    First social media posts live
                  </p>
                </div>
                <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16750" data-name="List item">
                  <p className="relative shrink-0 text-[#245842] whitespace-nowrap" data-node-id="512:16751">
                    •
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative text-[#42594e]" data-node-id="512:16752">
                    A starting-point report
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[28px] py-[24px] relative rounded-[18px] shrink-0 w-full" data-node-id="512:16753" data-name="What results can I expect in the first 3 months?">
              <div className="content-stretch flex gap-[18px] items-center overflow-clip relative shrink-0 w-full" data-node-id="512:16754" data-name="Question">
                <p className="[word-break:break-word] flex-[1_0_0] font-manrope font-bold leading-[31px] min-w-px relative text-[#162622] text-[23px]" data-node-id="512:16755">
                  What results can I expect in the first 3 months?
                </p>
                <div className="border border-[#c5dacc] border-solid grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="525:115" data-name="Text">
                  <p className="[word-break:break-word] col-1 font-inter font-normal h-[22px] justify-self-center leading-[18px] not-italic relative row-1 self-center shrink-0 text-[#28694c] text-[18px] w-[12px]" data-node-id="525:116">
                    +
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16757" data-name="Answer">
                <p className="[word-break:break-word] font-inter font-normal leading-[29px] not-italic relative shrink-0 text-[#42594e] text-[18px] w-full" data-node-id="512:16758">
                  We work toward three visibility goals: Top 3 on Google Maps, Page 1 on Google Search, and being recommended by AI platforms. Your monthly report shows your progress toward each one.
                </p>
              </div>
            </div>
            <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[28px] py-[24px] relative rounded-[18px] shrink-0 w-full" data-node-id="512:16759" data-name="How long does dental SEO take to work?">
              <div className="content-stretch flex gap-[18px] items-center overflow-clip relative shrink-0 w-full" data-node-id="512:16760" data-name="Question">
                <p className="[word-break:break-word] flex-[1_0_0] font-manrope font-bold leading-[31px] min-w-px relative text-[#162622] text-[23px]" data-node-id="512:16761">
                  How long does dental SEO take to work?
                </p>
                <div className="border border-[#c5dacc] border-solid grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="525:118" data-name="Text">
                  <p className="[word-break:break-word] col-1 font-inter font-normal h-[22px] justify-self-center leading-[18px] not-italic relative row-1 self-center shrink-0 text-[#28694c] text-[18px] w-[12px]" data-node-id="525:119">
                    +
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16763" data-name="Answer">
                <p className="[word-break:break-word] font-inter font-normal leading-[29px] not-italic relative shrink-0 text-[#42594e] text-[18px] w-full" data-node-id="512:16764">
                  Profile and listing fixes can show movement within weeks. Search rankings and AI recommendations usually take around three months to build, then grow stronger with regular monthly work.
                </p>
              </div>
            </div>
            <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[28px] py-[24px] relative rounded-[18px] shrink-0 w-full" data-node-id="512:16765" data-name="How much of my time will this take?">
              <div className="content-stretch flex gap-[18px] items-center overflow-clip relative shrink-0 w-full" data-node-id="512:16766" data-name="Question">
                <p className="[word-break:break-word] flex-[1_0_0] font-manrope font-bold leading-[31px] min-w-px relative text-[#162622] text-[23px]" data-node-id="512:16767">
                  How much of my time will this take?
                </p>
                <div className="border border-[#c5dacc] border-solid grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="525:121" data-name="Text">
                  <p className="[word-break:break-word] col-1 font-inter font-normal h-[22px] justify-self-center leading-[18px] not-italic relative row-1 self-center shrink-0 text-[#28694c] text-[18px] w-[12px]" data-node-id="525:122">
                    +
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16769" data-name="Answer">
                <p className="[word-break:break-word] font-inter font-normal leading-[29px] not-italic relative shrink-0 text-[#42594e] text-[18px] w-full" data-node-id="512:16770">
                  Very little: a 30-minute brief call to start, a short monthly brief about 15 days before each month, and approving content in the HyClinics console. Approved posts publish automatically, so we do the rest.
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[16px] items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16771" data-name="Ongoing work and results">
            <div className="content-stretch flex gap-[14px] items-center overflow-clip relative shrink-0 w-full" data-node-id="512:16772" data-name="Topic heading">
              <p className="[word-break:break-word] font-manrope font-bold leading-[39px] relative shrink-0 text-[#162622] text-[30px] whitespace-nowrap" data-node-id="512:16773">
                Ongoing work and results
              </p>
              <div className="bg-[#e6f1e9] content-stretch flex items-start overflow-clip px-[12px] py-[5px] relative rounded-[16px] shrink-0" data-node-id="512:16774" data-name="Question count">
                <p className="[word-break:break-word] font-inter font-bold leading-[19px] not-italic relative shrink-0 text-[#245842] text-[13px] whitespace-nowrap" data-node-id="512:16775">
                  5 questions
                </p>
              </div>
            </div>
            <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[28px] py-[24px] relative rounded-[18px] shrink-0 w-full" data-node-id="512:16776" data-name="What do you do every month after setup?">
              <div className="content-stretch flex gap-[18px] items-center overflow-clip relative shrink-0 w-full" data-node-id="512:16777" data-name="Question">
                <p className="[word-break:break-word] flex-[1_0_0] font-manrope font-bold leading-[31px] min-w-px relative text-[#162622] text-[23px]" data-node-id="512:16778">
                  What do you do every month after setup?
                </p>
                <div className="border border-[#c5dacc] border-solid grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="525:124" data-name="Text">
                  <p className="[word-break:break-word] col-1 font-inter font-normal h-[22px] justify-self-center leading-[18px] not-italic relative row-1 self-center shrink-0 text-[#28694c] text-[18px] w-[12px]" data-node-id="525:125">
                    +
                  </p>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col font-inter font-normal gap-[4px] items-start leading-[29px] not-italic overflow-clip relative shrink-0 text-[18px] w-full" data-node-id="512:16780" data-name="Answer">
                <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16781" data-name="List item">
                  <p className="relative shrink-0 text-[#245842] whitespace-nowrap" data-node-id="512:16782">
                    •
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative text-[#42594e]" data-node-id="512:16783">
                    Google Business Profile: 4 posts plus fresh photos
                  </p>
                </div>
                <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16784" data-name="List item">
                  <p className="relative shrink-0 text-[#245842] whitespace-nowrap" data-node-id="512:16785">
                    •
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative text-[#42594e]" data-node-id="512:16786">
                    Website content: updated treatment pages and blogs
                  </p>
                </div>
                <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16787" data-name="List item">
                  <p className="relative shrink-0 text-[#245842] whitespace-nowrap" data-node-id="512:16788">
                    •
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative text-[#42594e]" data-node-id="512:16789">
                    Website performance: speed checks and fixes
                  </p>
                </div>
                <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16790" data-name="List item">
                  <p className="relative shrink-0 text-[#245842] whitespace-nowrap" data-node-id="512:16791">
                    •
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative text-[#42594e]" data-node-id="512:16792">
                    Local SEO: 5 new backlinks
                  </p>
                </div>
                <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16793" data-name="List item">
                  <p className="relative shrink-0 text-[#245842] whitespace-nowrap" data-node-id="512:16794">
                    •
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative text-[#42594e]" data-node-id="512:16795">
                    AI visibility: recommendation tracking
                  </p>
                </div>
                <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16796" data-name="List item">
                  <p className="relative shrink-0 text-[#245842] whitespace-nowrap" data-node-id="512:16797">
                    •
                  </p>
                  <p className="flex-[1_0_0] min-w-px relative text-[#42594e]" data-node-id="512:16798">
                    Social media: 10 posts plus 2 videos
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[28px] py-[24px] relative rounded-[18px] shrink-0 w-full" data-node-id="512:16799" data-name="Why do I need ongoing marketing once my profile is set up?">
              <div className="content-stretch flex gap-[18px] items-center overflow-clip relative shrink-0 w-full" data-node-id="512:16800" data-name="Question">
                <p className="[word-break:break-word] flex-[1_0_0] font-manrope font-bold leading-[31px] min-w-px relative text-[#162622] text-[23px]" data-node-id="512:16801">
                  Why do I need ongoing marketing once my profile is set up?
                </p>
                <div className="border border-[#c5dacc] border-solid grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="525:127" data-name="Text">
                  <p className="[word-break:break-word] col-1 font-inter font-normal h-[22px] justify-self-center leading-[18px] not-italic relative row-1 self-center shrink-0 text-[#28694c] text-[18px] w-[12px]" data-node-id="525:128">
                    +
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16803" data-name="Answer">
                <p className="[word-break:break-word] font-inter font-normal leading-[29px] not-italic relative shrink-0 text-[#42594e] text-[18px] w-full" data-node-id="512:16804">
                  Search visibility isn’t one-and-done. Competitors keep posting, Google favours active and up-to-date profiles, and AI answers shift as new content appears. Monthly work keeps your practice easy to find and hard to overlook.
                </p>
              </div>
            </div>
            <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[28px] py-[24px] relative rounded-[18px] shrink-0 w-full" data-node-id="512:16805" data-name="What will I see in my monthly report?">
              <div className="content-stretch flex gap-[18px] items-center overflow-clip relative shrink-0 w-full" data-node-id="512:16806" data-name="Question">
                <p className="[word-break:break-word] flex-[1_0_0] font-manrope font-bold leading-[31px] min-w-px relative text-[#162622] text-[23px]" data-node-id="512:16807">
                  What will I see in my monthly report?
                </p>
                <div className="border border-[#c5dacc] border-solid grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="525:130" data-name="Text">
                  <p className="[word-break:break-word] col-1 font-inter font-normal h-[22px] justify-self-center leading-[18px] not-italic relative row-1 self-center shrink-0 text-[#28694c] text-[18px] w-[12px]" data-node-id="525:131">
                    +
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16809" data-name="Answer">
                <p className="[word-break:break-word] font-inter font-normal leading-[29px] not-italic relative shrink-0 text-[#42594e] text-[18px] w-full" data-node-id="512:16810">
                  One simple report showing your Google Maps and Search rankings, how often ChatGPT and Gemini mention you, visits to your Google profile, website and Instagram performance, and how you compare with local competitors.
                </p>
              </div>
            </div>
            <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[28px] py-[24px] relative rounded-[18px] shrink-0 w-full" data-node-id="512:16811" data-name="How do you track whether AI recommends my practice?">
              <div className="content-stretch flex gap-[18px] items-center overflow-clip relative shrink-0 w-full" data-node-id="512:16812" data-name="Question">
                <p className="[word-break:break-word] flex-[1_0_0] font-manrope font-bold leading-[31px] min-w-px relative text-[#162622] text-[23px]" data-node-id="512:16813">
                  How do you track whether AI recommends my practice?
                </p>
                <div className="border border-[#c5dacc] border-solid grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="525:133" data-name="Text">
                  <p className="[word-break:break-word] col-1 font-inter font-normal h-[22px] justify-self-center leading-[18px] not-italic relative row-1 self-center shrink-0 text-[#28694c] text-[18px] w-[12px]" data-node-id="525:134">
                    +
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16815" data-name="Answer">
                <p className="[word-break:break-word] font-inter font-normal leading-[29px] not-italic relative shrink-0 text-[#42594e] text-[18px] w-full" data-node-id="512:16816">
                  We regularly ask ChatGPT, Gemini and Claude the questions your patients ask, such as “best implant dentist near me”. We track how often your practice is named and report the trend every month.
                </p>
              </div>
            </div>
            <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[28px] py-[24px] relative rounded-[18px] shrink-0 w-full" data-node-id="512:16817" data-name="Can you guarantee a #1 ranking on Google?">
              <div className="content-stretch flex gap-[18px] items-center overflow-clip relative shrink-0 w-full" data-node-id="512:16818" data-name="Question">
                <p className="[word-break:break-word] flex-[1_0_0] font-manrope font-bold leading-[31px] min-w-px relative text-[#162622] text-[23px]" data-node-id="512:16819">
                  Can you guarantee a #1 ranking on Google?
                </p>
                <div className="border border-[#c5dacc] border-solid grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="525:136" data-name="Text">
                  <p className="[word-break:break-word] col-1 font-inter font-normal h-[22px] justify-self-center leading-[18px] not-italic relative row-1 self-center shrink-0 text-[#28694c] text-[18px] w-[12px]" data-node-id="525:137">
                    +
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16821" data-name="Answer">
                <p className="[word-break:break-word] font-inter font-normal leading-[29px] not-italic relative shrink-0 text-[#42594e] text-[18px] w-full" data-node-id="512:16822">
                  No honest provider can, because Google and AI platforms set their own rankings. What we commit to is clear visibility goals, consistent monthly work and transparent reporting, so you can see your progress.
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[16px] items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16823" data-name="Website, approvals and practicalities">
            <div className="content-stretch flex gap-[14px] items-center overflow-clip relative shrink-0 w-full" data-node-id="512:16824" data-name="Topic heading">
              <p className="[word-break:break-word] font-manrope font-bold leading-[39px] relative shrink-0 text-[#162622] text-[30px] whitespace-nowrap" data-node-id="512:16825">
                Website, approvals and practicalities
              </p>
              <div className="bg-[#e6f1e9] content-stretch flex items-start overflow-clip px-[12px] py-[5px] relative rounded-[16px] shrink-0" data-node-id="512:16826" data-name="Question count">
                <p className="[word-break:break-word] font-inter font-bold leading-[19px] not-italic relative shrink-0 text-[#245842] text-[13px] whitespace-nowrap" data-node-id="512:16827">
                  5 questions
                </p>
              </div>
            </div>
            <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[28px] py-[24px] relative rounded-[18px] shrink-0 w-full" data-node-id="512:16828" data-name="Do I need a new website?">
              <div className="content-stretch flex gap-[18px] items-center overflow-clip relative shrink-0 w-full" data-node-id="512:16829" data-name="Question">
                <p className="[word-break:break-word] flex-[1_0_0] font-manrope font-bold leading-[31px] min-w-px relative text-[#162622] text-[23px]" data-node-id="512:16830">
                  Do I need a new website?
                </p>
                <div className="border border-[#c5dacc] border-solid grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="525:139" data-name="Text">
                  <p className="[word-break:break-word] col-1 font-inter font-normal h-[22px] justify-self-center leading-[18px] not-italic relative row-1 self-center shrink-0 text-[#28694c] text-[18px] w-[12px]" data-node-id="525:140">
                    +
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16832" data-name="Answer">
                <p className="[word-break:break-word] font-inter font-normal leading-[29px] not-italic relative shrink-0 text-[#42594e] text-[18px] w-full" data-node-id="512:16833">
                  No. We can improve the website you already have, or build a mobile-friendly one with treatment pages and appointment booking if you need it.
                </p>
              </div>
            </div>
            <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[28px] py-[24px] relative rounded-[18px] shrink-0 w-full" data-node-id="512:16834" data-name="Will HyClinics post anything without my approval?">
              <div className="content-stretch flex gap-[18px] items-center overflow-clip relative shrink-0 w-full" data-node-id="512:16835" data-name="Question">
                <p className="[word-break:break-word] flex-[1_0_0] font-manrope font-bold leading-[31px] min-w-px relative text-[#162622] text-[23px]" data-node-id="512:16836">
                  Will HyClinics post anything without my approval?
                </p>
                <div className="border border-[#c5dacc] border-solid grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="525:142" data-name="Text">
                  <p className="[word-break:break-word] col-1 font-inter font-normal h-[22px] justify-self-center leading-[18px] not-italic relative row-1 self-center shrink-0 text-[#28694c] text-[18px] w-[12px]" data-node-id="525:143">
                    +
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16838" data-name="Answer">
                <p className="[word-break:break-word] font-inter font-normal leading-[29px] not-italic relative shrink-0 text-[#42594e] text-[18px] w-full" data-node-id="512:16839">
                  Never. Every post, blog and page goes to you for approval in the HyClinics console first. Once you approve a social post, it is published automatically to your Instagram and Facebook pages, so there is nothing more for you to do.
                </p>
              </div>
            </div>
            <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[28px] py-[24px] relative rounded-[18px] shrink-0 w-full" data-node-id="512:16840" data-name="Do you manage Instagram and Facebook for dental practices?">
              <div className="content-stretch flex gap-[18px] items-center overflow-clip relative shrink-0 w-full" data-node-id="512:16841" data-name="Question">
                <p className="[word-break:break-word] flex-[1_0_0] font-manrope font-bold leading-[31px] min-w-px relative text-[#162622] text-[23px]" data-node-id="512:16842">
                  Do you manage Instagram and Facebook for dental practices?
                </p>
                <div className="border border-[#c5dacc] border-solid grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="525:145" data-name="Text">
                  <p className="[word-break:break-word] col-1 font-inter font-normal h-[22px] justify-self-center leading-[18px] not-italic relative row-1 self-center shrink-0 text-[#28694c] text-[18px] w-[12px]" data-node-id="525:146">
                    +
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16844" data-name="Answer">
                <p className="[word-break:break-word] font-inter font-normal leading-[29px] not-italic relative shrink-0 text-[#42594e] text-[18px] w-full" data-node-id="512:16845">
                  Yes. We plan, create and publish 10 posts and 2 videos a month, such as treatment explainers, meet-the-team content and booking reminders. You approve everything first, and approved posts are published automatically to your pages.
                </p>
              </div>
            </div>
            <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[28px] py-[24px] relative rounded-[18px] shrink-0 w-full" data-node-id="512:16846" data-name="Do you work with orthodontists, endodontists and other dental specialists?">
              <div className="content-stretch flex gap-[18px] items-center overflow-clip relative shrink-0 w-full" data-node-id="512:16847" data-name="Question">
                <p className="[word-break:break-word] flex-[1_0_0] font-manrope font-bold leading-[31px] min-w-px relative text-[#162622] text-[23px]" data-node-id="512:16848">
                  Do you work with orthodontists, endodontists and other dental specialists?
                </p>
                <div className="border border-[#c5dacc] border-solid grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="525:148" data-name="Text">
                  <p className="[word-break:break-word] col-1 font-inter font-normal h-[22px] justify-self-center leading-[18px] not-italic relative row-1 self-center shrink-0 text-[#28694c] text-[18px] w-[12px]" data-node-id="525:149">
                    +
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16850" data-name="Answer">
                <p className="[word-break:break-word] font-inter font-normal leading-[29px] not-italic relative shrink-0 text-[#42594e] text-[18px] w-full" data-node-id="512:16851">
                  Yes. We offer specialty marketing for orthodontists, endodontists, periodontists, oral surgeons and pediatric dentists, with content shaped around each specialty’s treatments.
                </p>
              </div>
            </div>
            <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[28px] py-[24px] relative rounded-[18px] shrink-0 w-full" data-node-id="512:16852" data-name="What happens after I approve a post?">
              <div className="content-stretch flex gap-[18px] items-center overflow-clip relative shrink-0 w-full" data-node-id="512:16853" data-name="Question">
                <p className="[word-break:break-word] flex-[1_0_0] font-manrope font-bold leading-[31px] min-w-px relative text-[#162622] text-[23px]" data-node-id="512:16854">
                  What happens after I approve a post?
                </p>
                <div className="border border-[#c5dacc] border-solid grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="525:151" data-name="Text">
                  <p className="[word-break:break-word] col-1 font-inter font-normal h-[22px] justify-self-center leading-[18px] not-italic relative row-1 self-center shrink-0 text-[#28694c] text-[18px] w-[12px]" data-node-id="525:152">
                    +
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="512:16856" data-name="Answer">
                <p className="[word-break:break-word] font-inter font-normal leading-[29px] not-italic relative shrink-0 text-[#42594e] text-[18px] w-full" data-node-id="512:16857">
                  It is published automatically to your Instagram and Facebook pages. You don’t need to log in to Instagram or Facebook or post anything yourself.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div></div>
      <div className="relative w-full shrink-0 bg-white shrink-0"><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col items-center pt-[52px]" data-node-id="512:16443" data-name="Section:margin">
        <div className="bg-[#14271f] border border-[#203a2d] border-solid content-stretch flex flex-col items-start max-w-[1249px] pb-[44px] pt-[39px] px-[26px] relative rounded-[18px] shrink-0 w-[1249px]" data-node-id="512:16444" data-name="Section">
          <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="512:16445" data-name="Heading 2">
            <p className="[word-break:break-word] font-manrope font-medium leading-[51px] relative shrink-0 text-[44px] text-[color:var(--color-text-secondary,white)] text-center tracking-[-1.672px] whitespace-nowrap" data-node-id="512:16446">
              See where your practice stands.
            </p>
          </div>
          <div className="content-stretch flex flex-col h-[35px] items-center pt-[9px] relative shrink-0 w-[1195px]" data-node-id="512:16447" data-name="Paragraph">
            <p className="[word-break:break-word] font-inter font-normal leading-[26px] not-italic relative shrink-0 text-[#e5f0e9] text-[17px] text-center whitespace-nowrap" data-node-id="512:16448">
              Start with a free audit of how your practice appears on Google Search, Maps and AI platforms.
            </p>
          </div>
          <div className="content-stretch cursor-pointer flex gap-[9px] h-[63px] items-start justify-center pt-[20px] relative shrink-0 w-[1195px]" data-node-id="512:16449" data-name="Container">
            <Link href="/free-audit" className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[var(--color-action-secondary-stroke,white)] border-solid content-stretch flex h-full items-center justify-center px-[17px] py-[10px] relative rounded-[40px] shrink-0" data-node-id="512:16450" data-name="Text">
              <p className="[word-break:break-word] font-inter font-bold leading-[21px] not-italic relative shrink-0 text-[#214d39] text-[15px] text-center whitespace-nowrap" data-node-id="512:16451">
                Free Audit
              </p>
            </Link>
            <Link href="/contact" className="border border-[#668478] border-solid content-stretch flex h-full items-center justify-center min-h-[40px] px-[15px] py-[var(--spacing-2,8px)] relative rounded-[32px] shrink-0" data-node-id="512:16452" data-name="Text">
              <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#f8fcf9] text-[13px] text-left whitespace-nowrap" data-node-id="512:16453">
                Get in touch
              </p>
            </Link>
          </div>
        </div>
      </div></div>
      <div className="relative w-full shrink-0 bg-white shrink-0"><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col h-[503px] items-center justify-end" data-node-id="584:20005">
        <div className="bg-[#0f1a16] content-stretch flex flex-col h-[409px] items-start pb-[36px] pt-[56px] px-[76px] relative shrink-0 w-full [box-shadow:0_0_0_100vmax_#0f1a16] [clip-path:inset(0_-100vmax)]" data-node-id="584:20006" data-name="Main Content - Hyclinics footer (Hyclinics · Footer redesign)">
          <div className="gap-x-[53px] gap-y-[53px] grid grid-cols-[____310px_144px_304px_372px] grid-rows-[_237px] relative shrink-0 w-full" data-node-id="584:20007" data-name="Container">
            <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:20008" data-name="Container">
              <Link href="/" className="content-stretch cursor-pointer flex items-start py-[8px] relative shrink-0 w-[160px]" data-node-id="584:20009" aria-label="HyClinics home">
                <div className="h-[28.24px] mr-[-75px] relative shrink-0 w-[124px]" data-node-id="584:20010" data-name="HyClinics · Home">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHyClinicsHome} />
                </div>
                <p className="[word-break:break-word] font-manrope font-bold leading-[normal] relative shrink-0 text-[20px] text-[color:var(--hyclinics-white,white)] text-left whitespace-nowrap" data-node-id="584:20011">
                  HyClinics
                </p>
              </Link>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:20012" data-name="Content column">
                <p className="[word-break:break-word] font-inter font-normal leading-[24px] not-italic relative shrink-0 text-[#d4e8e4] text-[17px] w-[390px]" data-node-id="584:20013">
                  Good care deserves to be found.
                </p>
              </div>
              <div className="content-stretch cursor-pointer flex gap-[9px] h-[64px] items-start pt-[var(--spacing-6,24px)] relative shrink-0 w-[310px]" data-node-id="584:20014" data-name="Container">
                <Link href="/free-audit" className="bg-[#fbfdfc] border border-[#fbfdfc] border-solid content-stretch flex h-full items-center justify-center min-h-[40px] px-[15px] py-[var(--spacing-2,8px)] relative rounded-[32px] shrink-0" data-node-id="584:20015" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-bold leading-[20px] not-italic relative shrink-0 text-[13px] text-[color:var(--hyclinics-forest,#0f1a16)] text-left whitespace-nowrap" data-node-id="584:20016">
                    Free Audit
                  </p>
                </Link>
                <Link href="/contact" className="border border-[#668478] border-solid content-stretch flex h-full items-center justify-center min-h-[40px] px-[15px] py-[var(--spacing-2,8px)] relative rounded-[32px] shrink-0" data-node-id="584:20017" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#f8fcf9] text-[13px] text-left whitespace-nowrap" data-node-id="584:20018">
                    Get in touch
                  </p>
                </Link>
              </div>
            </div>
            <div className="col-2 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:20019" data-name="Section">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:20020" data-name="Heading 2">
                <p className="[word-break:break-word] font-manrope font-medium leading-[23px] relative shrink-0 text-[#f7fcf9] text-[17px] whitespace-nowrap" data-node-id="584:20021">
                  Explore
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[10px] h-[154px] items-start pt-[14px] relative shrink-0 w-[144px]" data-node-id="584:20022" data-name="List">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:20023" data-name="List Item">
                  <Link href="/services" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:20024">
                    <p className="leading-[20px]">Services</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:20025" data-name="List Item">
                  <Link href="/about" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:20026">
                    <p className="leading-[20px]">About Us</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:20027" data-name="List Item">
                  <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:20028">
                    FAQs
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:20029" data-name="List Item">
                  <Link href="/free-audit" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:20030">
                    <p className="leading-[20px]">Free Audit</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:20031" data-name="List Item">
                  <Link href="/leixir" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:20032">
                    <p className="leading-[20px]">Leixir</p>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-3 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:20033" data-name="Section">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:20034" data-name="Heading 2">
                <Link href="/services" className="[word-break:break-word] block cursor-pointer font-manrope font-medium leading-[0] relative shrink-0 text-[#f7fcf9] text-[17px] whitespace-nowrap" data-node-id="584:20035">
                  <p className="leading-[23px]">Services</p>
                </Link>
              </div>
              <div className="content-stretch flex flex-col gap-[10px] h-[214px] items-start pt-[14px] relative shrink-0 w-[304px]" data-node-id="584:20036" data-name="List">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:20037" data-name="List Item">
                  <Link href="/services/dental-seo" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:20038">
                    <p className="leading-[20px]">Dental SEO</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:20039" data-name="List Item">
                  <Link href="/services/google-business-profile-management" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:20040">
                    <p className="leading-[20px]">Google Business Profile Management</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:20041" data-name="List Item">
                  <Link href="/services/website-design-development" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:20042">
                    <p className="leading-[20px]">{`Website Design & Development`}</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:20043" data-name="List Item">
                  <Link href="/services/ai-search-visibility" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:20044">
                    <p className="leading-[20px]">AI Search Visibility</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:20045" data-name="List Item">
                  <Link href="/services/local-listings-visibility" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:20046">
                    <p className="leading-[20px]">{`Local Listings & Visibility`}</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:20047" data-name="List Item">
                  <Link href="/services/social-media-management" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:20048">
                    <p className="leading-[20px]">Social Media Management</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:20049" data-name="List Item">
                  <Link href="/services/monthly-performance-reports" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:20050">
                    <p className="leading-[20px]">Monthly Performance Reports</p>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-4 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:20051" data-name="Section">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:20052" data-name="Heading 2">
                <p className="[word-break:break-word] font-manrope font-medium leading-[23px] relative shrink-0 text-[#f7fcf9] text-[17px] whitespace-nowrap" data-node-id="584:20053">
                  Specialty Marketing
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[10px] h-[184px] items-start pt-[14px] relative shrink-0 w-[372px]" data-node-id="584:20054" data-name="List">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:20055" data-name="List Item">
                  <Link href="/specialties/orthodontic-digital-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:20056">
                    <p className="leading-[20px]">Orthodontic Digital Marketing</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:20057" data-name="List Item">
                  <Link href="/specialties/endodontist-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:20058">
                    <p className="leading-[20px]">Endodontist Marketing</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:20059" data-name="List Item">
                  <Link href="/specialties/periodontist-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:20060">
                    <p className="leading-[20px]">Periodontist Marketing</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:20061" data-name="List Item">
                  <Link href="/specialties/oral-surgeon-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:20062">
                    <p className="leading-[20px]">Oral Surgeon Marketing</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:20063" data-name="List Item">
                  <Link href="/specialties/pediatric-dentist-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:20064">
                    <p className="leading-[20px]">Pediatric Dentist Marketing</p>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-center pt-[37px] relative shrink-0 w-full" data-node-id="584:20065" data-name="Container:margin">
            <div className="border-[#4e6358] border-solid border-t content-stretch flex items-center justify-between pt-[22px] relative shrink-0 w-full" data-node-id="584:20066" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="584:20067" data-name="Paragraph">
                <a className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#cddfd5] text-[13px] whitespace-nowrap" data-node-id="584:20068">
                  <p className="leading-[20px]">© 2026 HyClinics</p>
                </a>
              </div>
              <div className="content-stretch flex gap-[25px] h-[20px] items-start relative shrink-0" data-node-id="584:20069" data-name="Container">
                <div className="content-stretch flex gap-[var(--spacing-6,24px)] h-full items-start relative shrink-0" data-node-id="584:20070" data-name="List - Social media">
                  <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:20071" data-name="List Item">
                    <a href="https://www.instagram.com/hyclinics/" target="_blank" rel="noreferrer" className="contents"><p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:20072">
                      Instagram
                    </p></a>
                  </div>
                  <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:20073" data-name="List Item">
                    <a href="http://facebook.com/people/HyClinics/61595463295738/" target="_blank" rel="noreferrer" className="contents"><p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:20074">
                      Facebook
                    </p></a>
                  </div>
                </div>
                <div className="border-[#4e6358] border-l border-solid content-stretch flex gap-[var(--spacing-6,24px)] h-full items-start pl-[25px] relative shrink-0" data-node-id="584:20075" data-name="List - Policies">
                  <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:20076" data-name="List Item">
                    <Link href="/privacy" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:20077">
                      <p className="leading-[20px]">Privacy Policy</p>
                    </Link>
                  </div>
                  <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:20078" data-name="List Item">
                    <Link href="/terms" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:20079">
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
      <FaqPage />
      <FaqInteractive />
    </div>;
}