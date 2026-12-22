import Link from "next/link";
import { Icon } from "@/components/Icons";
import { NavPill } from "@/components/SiteNav";
/*fullbleed*/
const img01FreeAiVisibilityAudit = "/assets/7cbe2129612ea5a0.png";
const imgImageAYoungWomanUsesGoogleToLookForANearbyDentalClinic = "/assets/5ce926083dff1c6b.png";
const imgImage24 = "/assets/a3d7a809f3d4427b.png";
const imgImageAManAsksChatGptToRecommendANearbyDentalClinic = "/assets/a92462301e62f976.png";
const imgImageAYoungWomanSearchesGoogleMapsForANearbyPediatricDentist = "/assets/1119ce6946416e39.png";
const imgImageAWomanBrowsesACosmeticDentistryClinicsSocialMediaProfile = "/assets/11920c6148107820.png";
const imgImage1 = "/assets/452614ad1a44ef1d.png";
const imgImage2 = "/assets/3c0b1ab3b6212a15.png";
const imgContainer = "/assets/b3c68184a96f0607.png";
const imgContainer1 = "/assets/b98696036a49dd00.png";
const imgImageDentalClinicPracticePhoto = "/assets/f6c1b5d4463c0fd6.png";
const imgImageAPatientAtADentalPractice = "/assets/b6a5660efbe3b81b.png";
const imgContainer2 = "/assets/5155b09e4abbdcc7.png";
const imgImageADentalProfessionalWithAPatientInAClinic = "/assets/ead42df52bed6498.png";
const imgHyClinicsHome = "/assets/54a05553b49a26cd.svg";
const imgLayer2 = "/assets/671e2794ce6fdfcd.svg";
const imgLayer3 = "/assets/5914dee5132a9a91.svg";
const imgLayer7 = "/assets/7bd5d5b483e1b2d2.svg";
const imgLayer8 = "/assets/2745ac0cc34bfd37.svg";
const imgLayer9 = "/assets/c3fb313011e66d73.svg";
const imgLayer10 = "/assets/a2be5e8cdd338dd3.svg";
const imgLayer11 = "/assets/516fb528e37562df.svg";
const imgLayer12 = "/assets/131e97a69f1a2b5f.svg";
const imgLayer13 = "/assets/d41a98a5a9dba681.svg";
const imgLayer14 = "/assets/33a76c44b7e59f36.svg";
const imgLayer15 = "/assets/a1644b179aa70e0f.svg";
const imgLayer16 = "/assets/518ae1b75ab1ac20.svg";
const imgLayer17 = "/assets/d393981e1038d075.svg";
const imgLayer18 = "/assets/eeb076d79c6e03c6.svg";
const imgLayer19 = "/assets/5e465c2d2ffe5e8f.svg";
const imgLayer20 = "/assets/7323b0cccbb1624f.svg";
const imgLayer21 = "/assets/8667cf4fd3d68e98.svg";
const imgLayer22 = "/assets/c6ebe49c9ae996aa.svg";
const imgLayer23 = "/assets/e2f750c6ebb845a5.svg";
const imgLayer24 = "/assets/45682f70de5d1606.svg";
const imgLayer25 = "/assets/82505d87eeddb052.svg";
const imgLayer26 = "/assets/b86cd9408642fdcc.svg";
const imgLayer27 = "/assets/ddf438fe610c33c5.svg";
const imgLayer28 = "/assets/940c7547ab9ff396.svg";
const imgLayer29 = "/assets/186fa04a993c90ba.svg";
const imgLayer30 = "/assets/0a2b1cea64290cad.svg";
const imgLayer31 = "/assets/abf730d49371b74c.svg";
const imgLayer32 = "/assets/f2776aa1b75fbebe.svg";
const imgLayer33 = "/assets/b4547006c852eccc.svg";
const imgLayer34 = "/assets/894b752b484d4cf1.svg";
const imgLayer35 = "/assets/60ba1a8383c1063c.svg";
const imgLayer36 = "/assets/581a3b051e24752b.svg";
const imgLayer37 = "/assets/f0cdd30ba7afcc9b.svg";
const imgLayer38 = "/assets/741abdb7e9dbd501.svg";
const imgLayer42 = "/assets/542031dbb44e4c4d.svg";
const imgLayer43 = "/assets/47edc09f7587dca8.svg";
const imgLayer44 = "/assets/35b0b485ffbc3783.svg";
const imgLayer45 = "/assets/52a9f426863e6237.svg";
const imgLayer46 = "/assets/b968ecf5a162f70d.svg";
const imgLayer47 = "/assets/ccb0eee4e43d164c.svg";
const imgLayer48 = "/assets/6ff9b29adb991195.svg";
const imgLayer61 = "/assets/edffed71b9fdeb7c.svg";
const imgLayer66 = "/assets/61ae688ff9a34021.svg";
const imgLayer68 = "/assets/1fdb98674776d702.svg";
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
type FormTextFieldProps = {
  className?: string;
  field?: string;
  hint?: string;
};
function FormTextField({
  className,
  field = "Practice name",
  hint = "Enter your practice name"
}: FormTextFieldProps) {
  return <div className={className || "h-[84px] relative w-[440px]"} data-node-id="1:26" data-name="Form / Text field">
      <p className="[word-break:break-word] absolute font-inter font-medium leading-[21px] left-0 not-italic text-[16px] text-[color:var(--white,white)] top-0 tracking-[-1%] whitespace-nowrap" data-node-id="1:27">
        {field}
      </p>
      <div className="absolute bg-[var(--surface,#23342c)] border border-[#53685e] border-solid h-[50px] left-0 right-0 rounded-[10px] top-[31px]" data-node-id="1:28" data-name="Input surface" />
      <p className="[word-break:break-word] absolute font-inter font-medium leading-[21px] left-[16px] not-italic text-[16px] text-[color:var(--muted,#d1ded5)] top-[45px] tracking-[-1%] whitespace-nowrap" data-node-id="1:29">
        {hint}
      </p>
    </div>;
}
function Homepage() {
  return <div className="content-stretch flex flex-col items-end relative w-full" data-node-id="554:10779" data-name="homepage">
      <div className="relative w-full shrink-0 mb-[-1px] overflow-clip shrink-0"><img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img01FreeAiVisibilityAudit} /><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col min-h-[max(762px,100svh)] items-center pb-[25px] pt-[23px]" data-node-id="554:10780" data-name="01 · Free AI visibility audit">
        
        <div className="content-stretch flex flex-col flex-1 gap-[55px] items-center relative shrink-0 w-[1160px]" data-node-id="554:10781">
          <NavPill />
          <div className="bg-[#0f271c91] border-[#ffffff4a] border-[0.8px] border-solid content-stretch flex h-[32px] items-center justify-center px-[14px] py-[10px] relative rounded-[16px] shrink-0 mt-auto" data-node-id="554:10796" data-name="Audience">
            <p className="[word-break:break-word] font-inter font-medium leading-[14.848px] not-italic relative shrink-0 text-[11.6px] text-[color:var(--white,white)] text-center tracking-[7.5%] uppercase whitespace-nowrap" data-node-id="554:10797">
              YOUR ONE-STOP DENTAL MARKETING PARTNER
            </p>
          </div>
          <p className="[word-break:break-word] font-manrope font-medium leading-[89px] relative shrink-0 text-[88px] text-[color:var(--white,white)] text-center tracking-[-5%] w-[754px]" data-node-id="554:10798">
            Good care deserves to be known.
          </p>
          <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[24px] text-[color:var(--white,white)] text-center tracking-[-1.9%] w-[652px]" data-node-id="554:10799">
            We help nearby patients find and choose your practice on Google Search, Maps and AI.
          </p>
          <div className="bg-[#0f1a1633] content-stretch flex gap-[137px] h-[62px] items-center pb-[6px] pl-[24px] pr-[16px] pt-[8px] relative rounded-[32px] shrink-0 w-[460px]" data-node-id="554:10800" data-name="paste link">
            <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[19px] text-[color:var(--white,white)] tracking-[-1.9%] w-[166px]" data-node-id="554:10801">
              yourpractice.co.us
            </p>
            <Link href="/free-audit" className="contents"><div className="bg-[var(--hyclinics-white,white)] content-stretch cursor-pointer flex h-[48px] items-center justify-end min-w-[112px] px-[24px] relative rounded-[999px] shrink-0" data-node-id="554:10802" data-name="Button">
              <p className="[word-break:break-word] font-inter font-medium leading-[normal] not-italic relative shrink-0 text-[15px] text-[color:var(--hyclinics-forest,#0f1a16)] whitespace-nowrap" data-node-id="I554:10802;64:3066">
                Free Audit
              </p>
            </div></Link>
          </div>
          <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[19px] text-[color:var(--white,white)] text-center tracking-[-1.9%] w-[678px] mb-auto" data-node-id="554:10803">
            Get your free online visibility report within three business days. No obligation.
          </p>
        </div>
      </div></div>
      <div className="relative w-full shrink-0 mb-[-1px] shrink-0" style={{
      backgroundImage: "linear-gradient(0.000008450920987002064deg, rgb(51, 120, 92) 1.6629%, rgb(87, 147, 111) 22.626%, rgb(196, 217, 212) 43.292%, rgb(255, 255, 255) 83.145%)"
    }}><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col gap-[34px] h-[1240px] items-center px-[96px] py-[76px]" data-node-id="554:10804" data-name="02 · How patients choose">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[26px] items-start relative shrink-0 w-full" data-node-id="554:10805" data-name="Section heading">
          <p className="font-inter font-bold leading-[18px] not-italic relative shrink-0 text-[24px] text-[color:var(--seafoam,#5eaf8e)] tracking-[9%] w-[1248px]" data-node-id="554:10806">
            HOW PATIENTS CHOOSE
          </p>
          <p className="font-manrope font-medium leading-[50px] min-w-full relative shrink-0 text-[#0f1a16] text-[42px] w-[min-content]" data-node-id="554:10807">
            Finding a dentist close to home often starts with Google and AI.
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[23px] h-[533px] items-center relative shrink-0 w-[1237px]" data-node-id="554:10808">
          <div className="h-[441px] overflow-clip relative shrink-0 w-[873px]" data-node-id="554:10809" data-name="Hyclinics - Local Visibility">
            <div className="absolute contents inset-0" data-node-id="554:10810" data-name="layer-2">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer2} />
              <div className="absolute inset-[7.07%_24.61%_1.41%_22.97%]" data-node-id="554:10812" data-name="layer-3">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer3} />
              </div>
              <div className="absolute contents inset-[19.8%_6.01%_13.94%_6.49%]" data-node-id="554:10815" data-name="layer-6">
                <div className="absolute inset-[59.6%_88.95%_37.58%_6.49%]" data-node-id="554:10816" data-name="layer-7">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer7} />
                </div>
                <div className="absolute inset-[66.26%_86.34%_29.49%_8.14%]" data-node-id="554:10818" data-name="layer-8">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer8} />
                </div>
                <div className="absolute inset-[68.89%_76.07%_26.06%_15.5%]" data-node-id="554:10820" data-name="layer-9">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer9} />
                </div>
                <div className="absolute inset-[75.96%_73.45%_20.81%_21.51%]" data-node-id="554:10822" data-name="layer-10">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer10} />
                </div>
                <div className="absolute inset-[73.33%_63.95%_24.04%_32.17%]" data-node-id="554:10824" data-name="layer-11">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer11} />
                </div>
                <div className="absolute inset-[72.93%_22.38%_23.03%_72.87%]" data-node-id="554:10826" data-name="layer-12">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer12} />
                </div>
                <div className="absolute inset-[70.51%_15.02%_26.46%_80.33%]" data-node-id="554:10828" data-name="layer-13">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer13} />
                </div>
                <div className="absolute inset-[67.27%_10.76%_29.7%_85.27%]" data-node-id="554:10830" data-name="layer-14">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer14} />
                </div>
                <div className="absolute inset-[63.84%_6.01%_34.14%_90.5%]" data-node-id="554:10832" data-name="layer-15">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer15} />
                </div>
                <div className="absolute inset-[23.43%_73.74%_59.8%_21.32%]" data-node-id="554:10834" data-name="layer-16">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer16} />
                </div>
                <div className="absolute inset-[30.1%_65.79%_55.35%_29.65%]" data-node-id="554:10863" data-name="layer-17">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer17} />
                </div>
                <div className="absolute inset-[19.8%_59.79%_64.04%_35.27%]" data-node-id="554:10892" data-name="layer-18">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer18} />
                </div>
                <div className="absolute inset-[22.02%_33.53%_61.82%_61.24%]" data-node-id="554:10926" data-name="layer-19">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer19} />
                </div>
                <div className="absolute inset-[34.55%_45.06%_53.74%_50.87%]" data-node-id="554:10955" data-name="layer-20">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer20} />
                </div>
                <div className="absolute inset-[40.61%_71.12%_48.48%_25.19%]" data-node-id="554:10979" data-name="layer-21">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer21} />
                </div>
                <div className="absolute inset-[34.95%_77.81%_39.39%_15.79%]" data-node-id="554:11003" data-name="layer-22">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer22} />
                </div>
                <div className="absolute inset-[49.09%_82.75%_33.74%_10.37%]" data-node-id="554:11047" data-name="layer-23">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer23} />
                </div>
                <div className="absolute inset-[60.61%_78.59%_30.71%_15.89%]" data-node-id="554:11081" data-name="layer-24">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer24} />
                </div>
                <div className="absolute inset-[57.98%_66.86%_26.06%_27.81%]" data-node-id="554:11085" data-name="layer-25">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer25} />
                </div>
                <div className="absolute inset-[76.16%_63.76%_19.19%_32.66%]" data-node-id="554:11119" data-name="layer-26">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer26} />
                </div>
                <div className="absolute inset-[71.11%_54.46%_15.56%_40.6%]" data-node-id="554:11123" data-name="layer-27">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer27} />
                </div>
                <div className="absolute inset-[69.49%_44.28%_15.35%_50.97%]" data-node-id="554:11152" data-name="layer-28">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer28} />
                </div>
                <div className="absolute inset-[79.19%_49.52%_13.94%_46.8%]" data-node-id="554:11186" data-name="layer-29">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer29} />
                </div>
                <div className="absolute inset-[62.22%_29.75%_21.62%_64.92%]" data-node-id="554:11190" data-name="layer-30">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer30} />
                </div>
                <div className="absolute inset-[44.44%_25.78%_33.94%_68.9%]" data-node-id="554:11224" data-name="layer-31">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer31} />
                </div>
                <div className="absolute inset-[44.04%_13.08%_44.44%_81.4%]" data-node-id="554:11268" data-name="layer-32">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer32} />
                </div>
                <div className="absolute inset-[28.69%_18.12%_44.04%_74.9%]" data-node-id="554:11272" data-name="layer-33">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer33} />
                </div>
                <div className="absolute inset-[55.96%_19.38%_35.35%_75.1%]" data-node-id="554:11316" data-name="layer-34">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer34} />
                </div>
                <div className="absolute inset-[47.07%_14.34%_30.91%_79.55%]" data-node-id="554:11320" data-name="layer-35">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer35} />
                </div>
                <div className="absolute inset-[55.15%_8.82%_36.16%_85.47%]" data-node-id="554:11359" data-name="layer-36">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer36} />
                </div>
                <div className="absolute inset-[65.86%_20.35%_28.28%_75.39%]" data-node-id="554:11363" data-name="layer-37">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer37} />
                </div>
              </div>
              <div className="absolute inset-[7.07%_24.61%_1.41%_22.97%]" data-node-id="554:11367" data-name="layer-38">
                <div className="absolute inset-[-0.25%_-0.22%]">
                  <img alt="" className="block max-w-none size-full" src={imgLayer38} />
                </div>
              </div>
              <div className="absolute contents inset-[34.14%_31.01%_29.7%_26.16%]" data-node-id="554:11370" data-name="layer-41">
                <div className="absolute inset-[44.13%_52.91%_45.66%_26.16%]" data-node-id="554:11371" data-name="layer-42">
                  <div className="absolute inset-[-1.99%_-0.49%_-2%_-0.49%]">
                    <img alt="" className="block max-w-none size-full" src={imgLayer42} />
                  </div>
                </div>
                <div className="absolute inset-[37.58%_50.97%_48.48%_43.12%]" data-node-id="554:11373" data-name="layer-43">
                  <div className="absolute inset-[-1.46%_-1.74%]">
                    <img alt="" className="block max-w-none size-full" src={imgLayer43} />
                  </div>
                </div>
                <div className="absolute inset-[54.92%_53.68%_35.35%_38.57%]" data-node-id="554:11375" data-name="layer-44">
                  <div className="absolute inset-[-2.1%_-1.33%]">
                    <img alt="" className="block max-w-none size-full" src={imgLayer44} />
                  </div>
                </div>
                <div className="absolute inset-[34.14%_31.01%_48.28%_52.42%]" data-node-id="554:11377" data-name="layer-45">
                  <div className="absolute inset-[-1.16%_-0.62%]">
                    <img alt="" className="block max-w-none size-full" src={imgLayer45} />
                  </div>
                </div>
                <div className="absolute inset-[47.68%_39.44%_45.66%_53.2%]" data-node-id="554:11379" data-name="layer-46">
                  <div className="absolute inset-[-3.06%_-1.4%]">
                    <img alt="" className="block max-w-none size-full" src={imgLayer46} />
                  </div>
                </div>
                <div className="absolute inset-[57.98%_40.12%_29.7%_53.39%]" data-node-id="554:11381" data-name="layer-47">
                  <div className="absolute inset-[-1.66%_-1.59%]">
                    <img alt="" className="block max-w-none size-full" src={imgLayer47} />
                  </div>
                </div>
              </div>
              <div className="absolute inset-[31.52%_29.26%_25.45%_24.42%]" data-node-id="554:11383" data-name="layer-48">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer48} />
              </div>
              <div className="absolute inset-[49.7%_43.6%_33.94%_43.6%]" data-node-id="554:11408" data-name="layer-61">
                <div className="absolute inset-[-1%_0_0_0]">
                  <img alt="" className="block max-w-none size-full" src={imgLayer61} />
                </div>
              </div>
              <div className="absolute contents inset-[4.44%_44.96%_70.71%_45.06%]" data-node-id="554:11426" data-name="layer-65">
                <div className="absolute inset-[4.44%_44.96%_88.89%_45.06%]" data-node-id="554:11427" data-name="layer-66">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer66} />
                </div>
                <div className="absolute inset-[22.63%_44.96%_70.71%_45.35%]" data-node-id="554:11430" data-name="layer-68">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLayer68} />
                </div>
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] capitalize font-inter font-medium h-[48px] leading-[34px] not-italic relative shrink-0 text-[#3e8269] text-[40px] text-center w-[981px]" data-node-id="554:11433">
            We focus on the 3-5 miles around you.
          </p>
        </div>
        <div className="content-stretch flex flex-col h-[482.969px] items-start px-[96px] py-[64px] relative shrink-0 w-[1441px]" data-node-id="554:11434" data-name="Main Content - HyClinics · How patients choose a new doctor (HyClinics · How patients choose a new doctor)">
          <div className="border border-[#d8e7df] border-solid content-stretch flex gap-[27px] items-center pl-[30px] pr-[25px] py-[28px] relative rounded-[26px] shrink-0 w-[1249px]" data-node-id="554:11435" style={{
            backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1249 355' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(72.7 22.088 -79.254 30.768 522 134.12)'><stop stop-color='rgba(51,120,92,1)' offset='0'/><stop stop-color='rgba(77,138,112,1)' offset='0.1262'/><stop stop-color='rgba(103,155,133,1)' offset='0.2524'/><stop stop-color='rgba(154,190,173,1)' offset='0.50481'/><stop stop-color='rgba(114,164,136,1)' offset='1'/></radialGradient></defs></svg>\")"
          }} data-name="Section">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-[219px]" data-node-id="554:11436" data-name="Header">
              <p className="[word-break:break-word] font-manrope font-medium leading-[48px] relative shrink-0 text-[32px] text-[color:var(--color-action-primary-text,#073d35)] w-[219px]" data-node-id="554:11437">
                Top influences when patients choose a new doctor.
              </p>
            </div>
            <div className="content-stretch flex flex-[946_0_0] gap-[12px] items-start min-w-px relative" data-node-id="554:11438" data-name="Container">
              <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#e7efe9] border-solid content-stretch drop-shadow-[0px_4px_6px_#21483412] flex flex-[209.5_0_0] flex-col h-[296.969px] items-start min-w-px p-[var(--spacing-2,8px)] relative rounded-[16px]" data-node-id="554:11439" data-name="Article">
                <div className="h-[167px] overflow-clip relative rounded-[10px] shrink-0 w-full" data-node-id="554:11440" data-name="Image (A young woman uses Google to look for a nearby dental clinic.)">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgImageAYoungWomanUsesGoogleToLookForANearbyDentalClinic} />
                  <div className="absolute h-[270px] left-[-3px] top-[-58px] w-[216px]" data-node-id="554:11441" data-name="image 24">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage24} />
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start pb-[9px] pt-[12px] px-[6px] relative shrink-0 w-full" data-node-id="554:11442" data-name="Container">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11443" data-name="Heading 2">
                    <p className="[word-break:break-word] font-manrope font-bold leading-[21.6px] relative shrink-0 text-[#172820] text-[20px] tracking-[-0.24px] whitespace-nowrap" data-node-id="554:11444">
                      Google Search
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[6px] relative shrink-0 w-full" data-node-id="554:11445" data-name="Paragraph">
                    <p className="[word-break:break-word] font-inter font-normal leading-[18.85px] not-italic relative shrink-0 text-[#465b50] text-[13px] w-[197.5px]" data-node-id="554:11446">
                      Patients may compare nearby clinics and read reviews before choosing a dentist.
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#e7efe9] border-solid content-stretch drop-shadow-[0px_4px_6px_#21483412] flex flex-[209.5_0_0] flex-col h-[296.969px] items-start min-w-px p-[var(--spacing-2,8px)] relative rounded-[16px]" data-node-id="554:11447" data-name="Article">
                <div className="h-[167px] relative rounded-[10px] shrink-0 w-full" data-node-id="554:11448" data-name="Image (A man asks ChatGPT to recommend a nearby dental clinic.)">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgImageAManAsksChatGptToRecommendANearbyDentalClinic} />
                </div>
                <div className="content-stretch flex flex-col items-start pb-[9px] pt-[12px] px-[6px] relative shrink-0 w-full" data-node-id="554:11449" data-name="Container">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11450" data-name="Heading 2">
                    <p className="[word-break:break-word] font-manrope font-bold leading-[21.6px] relative shrink-0 text-[#172820] text-[20px] tracking-[-0.24px] whitespace-nowrap" data-node-id="554:11451">
                      AI Tools
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[6px] relative shrink-0 w-full" data-node-id="554:11452" data-name="Paragraph">
                    <p className="[word-break:break-word] font-inter font-normal leading-[18.85px] not-italic relative shrink-0 text-[#465b50] text-[13px] w-[197.5px]" data-node-id="554:11453">
                      Patients may ask tools like ChatGPT to recommend a dental clinic nearby.
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#e7efe9] border-solid content-stretch drop-shadow-[0px_4px_6px_#21483412] flex flex-[209.5_0_0] flex-col h-[296.969px] items-start min-w-px p-[var(--spacing-2,8px)] relative rounded-[16px]" data-node-id="554:11454" data-name="Article">
                <div className="h-[167px] relative rounded-[10px] shrink-0 w-full" data-node-id="554:11455" data-name="Image (A young woman searches Google Maps for a nearby pediatric dentist.)">
                  <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[10px]">
                    <img alt="" className="absolute h-[156.76%] left-0 max-w-none top-[-25.53%] w-full" src={imgImageAYoungWomanSearchesGoogleMapsForANearbyPediatricDentist} />
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start pb-[9px] pt-[12px] px-[6px] relative shrink-0 w-full" data-node-id="554:11456" data-name="Container">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11457" data-name="Heading 2">
                    <p className="[word-break:break-word] font-manrope font-bold leading-[21.6px] relative shrink-0 text-[#172820] text-[18px] tracking-[-0.24px] whitespace-nowrap" data-node-id="554:11458">
                      Google Maps
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[6px] relative shrink-0 w-full" data-node-id="554:11459" data-name="Paragraph">
                    <p className="[word-break:break-word] font-inter font-normal leading-[18.85px] not-italic relative shrink-0 text-[#465b50] text-[13px] w-[197.5px]" data-node-id="554:11460">
                      Families may look for a nearby pediatric dentist and check how to get there.
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#e7efe9] border-solid content-stretch drop-shadow-[0px_4px_6px_#21483412] flex flex-[209.5_0_0] flex-col h-[297px] items-start min-w-px p-[var(--spacing-2,8px)] relative rounded-[16px]" data-node-id="554:11461" data-name="Article">
                <div className="h-[167px] relative rounded-[10px] shrink-0 w-full" data-node-id="554:11462" data-name="Image (A woman browses a cosmetic dentistry clinic’s social media profile.)">
                  <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[10px]">
                    <img alt="" className="absolute h-[125.45%] left-0 max-w-none top-[-22.22%] w-full" src={imgImageAWomanBrowsesACosmeticDentistryClinicsSocialMediaProfile} />
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start pb-[9px] pt-[12px] px-[6px] relative shrink-0 w-full" data-node-id="554:11463" data-name="Container">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11464" data-name="Heading 2">
                    <p className="[word-break:break-word] font-manrope font-bold leading-[21.6px] relative shrink-0 text-[#172820] text-[20px] tracking-[-0.24px] whitespace-nowrap" data-node-id="554:11465">
                      Social Media
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[6px] relative shrink-0 w-full" data-node-id="554:11466" data-name="Paragraph">
                    <p className="[word-break:break-word] font-inter font-normal leading-[18.85px] not-italic relative shrink-0 text-[#465b50] text-[13px] w-[197.5px]" data-node-id="554:11467">
                      Patients may browse cosmetic dentistry posts to see treatment results.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div></div>
      <div className="relative w-full shrink-0 mb-[-1px] shrink-0" style={{
      backgroundImage: "linear-gradient(180.00000772507713deg, rgb(51, 120, 92) 2%, rgb(87, 147, 111) 24.237%, rgb(119, 180, 164) 48.558%, rgb(196, 217, 212) 61.241%, rgb(255, 255, 255) 97.115%)"
    }}><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col gap-[34px] h-[851px] items-center justify-center px-[96px] py-[76px]" data-node-id="554:11468" data-name="03 · What patients ask">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[26px] items-start relative shrink-0 w-full" data-node-id="554:11469" data-name="Section heading">
          <p className="font-inter font-bold leading-[18px] not-italic relative shrink-0 text-[24px] text-[color:var(--sage,#c1d5cc)] tracking-[9%] w-[1248px]" data-node-id="554:11470">
            WHAT YOUR PATIENTS ARE ASKING
          </p>
          <p className="font-manrope font-medium leading-[50px] min-w-full relative shrink-0 text-[42px] text-[color:var(--color-text-primary,white)] w-[min-content]" data-node-id="554:11471">
            The questions are simple. Finding your practice should be just as easy.
          </p>
        </div>
        <div className="content-stretch flex gap-[var(--spacing-8,32px)] h-[538.094px] items-start p-[44px] relative shrink-0 w-[1248px]" data-node-id="554:11472" data-name="Main Content - HyClinics · Google Search and AI Assistant (HyClinics · Google Search and AI Assistant)">
          <div className="bg-[#fcfdfc] border border-[#d8e7df] border-solid content-stretch flex flex-[562_0_0] flex-col h-full items-start min-w-px overflow-clip relative rounded-[16px] shadow-[0px_9px_20px_0px_#1d41300d]" data-node-id="554:11473" data-name="Article - Google Search screen">
            <div className="bg-[#e2ece6] border-[#d8e5dd] border-b border-solid content-stretch flex items-center justify-between pt-[10px] px-[15px] relative shrink-0 w-full" data-node-id="554:11474" data-name="Container">
              <div className="bg-[#f9fbf9] content-stretch flex flex-col items-start px-[15px] py-[7px] relative rounded-tl-[7px] rounded-tr-[7px] shrink-0" data-node-id="554:11475" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[18px] not-italic relative shrink-0 text-[#435b4e] text-[12px] whitespace-nowrap" data-node-id="554:11476">
                  Google Search
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:11477" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[19.5px] not-italic relative shrink-0 text-[#64776d] text-[13px] tracking-[4px] whitespace-nowrap" data-node-id="554:11478">
                  <Icon name="minus" className="inline-block h-[1em] w-[1em] align-[-0.14em]" /> <Icon name="square" className="inline-block h-[1em] w-[1em] align-[-0.14em]" /> <Icon name="x" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-[353.094_0_0] flex-col gap-[18px] items-start min-h-px p-[26px] relative w-full" data-node-id="554:11479" data-name="Container">
              <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="554:11480" data-name="Header">
                <div className="bg-[#e8f1eb] content-stretch flex items-center justify-center relative rounded-[9px] shrink-0 size-[38px]" data-node-id="554:11481" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-bold leading-[25.5px] not-italic relative shrink-0 text-[#2a644c] text-[17px] whitespace-nowrap" data-node-id="554:11482">
                    G
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-[159px]" data-node-id="554:11483" data-name="Container">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11484" data-name="Heading 1">
                    <p className="[word-break:break-word] font-manrope font-bold leading-[27.6px] relative shrink-0 text-[#182a22] text-[23px] tracking-[-0.3px] whitespace-nowrap" data-node-id="554:11485">
                      Google Search
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11486" data-name="Paragraph">
                    <p className="[word-break:break-word] font-inter font-normal leading-[19.5px] not-italic relative shrink-0 text-[#52655b] text-[13px] whitespace-nowrap" data-node-id="554:11487">
                      Search and Maps
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11488" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11489" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-bold leading-[16.5px] not-italic relative shrink-0 text-[#25523e] text-[11px] tracking-[0.9px] uppercase whitespace-nowrap" data-node-id="554:11490">
                    Search
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[6px] relative shrink-0 w-full" data-node-id="554:11491" data-name="Container:margin">
                  <div className="bg-[#e0f0e6] border border-[#78a88e] border-solid content-stretch flex gap-[11px] h-[64px] items-center min-h-[64px] px-[12px] py-[10px] relative rounded-[11px] shrink-0 w-[510px]" data-node-id="554:11492" data-name="Container">
                    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[21px]" data-node-id="554:11493" data-name="Text">
                      <p className="[word-break:break-word] font-inter font-normal leading-[21px] not-italic relative shrink-0 text-[#275f46] text-[21px] text-center whitespace-nowrap" data-node-id="554:11494">
                        <Icon name="seo" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                      </p>
                    </div>
                    <div className="content-stretch flex flex-[409_0_0] flex-col items-start min-w-px relative" data-node-id="554:11495" data-name="Paragraph">
                      <p className="[word-break:break-word] font-inter font-bold leading-[22.1px] not-italic relative shrink-0 text-[#182a22] text-[17px] tracking-[-0.2px] whitespace-nowrap" data-node-id="554:11496">
                        Who is the best orthodontist near me?
                      </p>
                    </div>
                    <div className="bg-[#285c45] content-stretch flex items-center justify-center relative rounded-[7px] shrink-0 size-[32px]" data-node-id="554:11497" data-name="Text">
                      <p className="[word-break:break-word] font-inter font-normal leading-[18px] not-italic relative shrink-0 text-[18px] text-[color:var(--color-text-secondary,white)] whitespace-nowrap" data-node-id="554:11498">
                        <Icon name="arrowRight" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-full" data-node-id="554:11499" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11500" data-name="Paragraph">
                  <p className="[word-break:break-word] font-inter font-bold leading-[16.5px] not-italic relative shrink-0 text-[#416454] text-[11px] tracking-[0.9px] uppercase whitespace-nowrap" data-node-id="554:11501">
                    Suggested searches
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11502" data-name="Paragraph">
                  <p className="[word-break:break-word] font-inter font-normal leading-[19.5px] not-italic relative shrink-0 text-[#42574c] text-[13px] whitespace-nowrap" data-node-id="554:11503">
                    Best dentist for root canal in Monroeville?
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11504" data-name="Paragraph">
                  <p className="[word-break:break-word] font-inter font-normal leading-[19.5px] not-italic relative shrink-0 text-[#42574c] text-[13px] whitespace-nowrap" data-node-id="554:11505">
                    Pediatric dentist open today in Oldsmar?
                  </p>
                </div>
              </div>
              <div className="bg-[#f2f6f3] border border-[#e2ebe4] border-solid content-stretch flex flex-col items-start px-[15px] py-[13px] relative rounded-[9px] shrink-0 w-full" data-node-id="554:11506" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11507" data-name="Paragraph">
                  <p className="[word-break:break-word] font-inter font-bold leading-[16.5px] not-italic relative shrink-0 text-[#416454] text-[11px] tracking-[0.9px] uppercase whitespace-nowrap" data-node-id="554:11508">
                    Clinic near me
                  </p>
                </div>
                <div className="content-stretch flex flex-col h-[25px] items-start pt-[2px] relative shrink-0 w-[478px]" data-node-id="554:11509" data-name="Heading 2">
                  <p className="[word-break:break-word] font-manrope font-bold leading-[22.5px] relative shrink-0 text-[#182a22] text-[18px] whitespace-nowrap" data-node-id="554:11510">
                    Your Clinic
                  </p>
                </div>
                <div className="content-stretch flex h-[31px] items-center justify-between pt-[3px] relative shrink-0 w-[478px]" data-node-id="554:11511" data-name="Container">
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:11512" data-name="Paragraph">
                    <p className="[word-break:break-word] font-inter font-normal leading-[19.5px] not-italic relative shrink-0 text-[#52655b] text-[13px] whitespace-nowrap" data-node-id="554:11513">
                      4.8 ★ (212) · Open now
                    </p>
                  </div>
                  <div className="border border-[#cbdcd1] border-solid content-stretch flex flex-col items-start px-[13px] py-[4px] relative rounded-[99px] shrink-0" data-node-id="554:11514" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[18px] not-italic relative shrink-0 text-[#2b5d47] text-[12px] whitespace-nowrap" data-node-id="554:11515">
                      Book
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#fcfdfc] border border-[#d8e7df] border-solid content-stretch flex flex-[562_0_0] flex-col h-full items-start min-w-px overflow-clip relative rounded-[16px] shadow-[0px_9px_20px_0px_#1d41300d]" data-node-id="554:11516" data-name="Article - AI Assistant screen">
            <div className="bg-[#e2ece6] border-[#d8e5dd] border-b border-solid content-stretch flex items-center justify-between pt-[10px] px-[15px] relative shrink-0 w-full" data-node-id="554:11517" data-name="Container">
              <div className="bg-[#f9fbf9] content-stretch flex flex-col items-start px-[15px] py-[7px] relative rounded-tl-[7px] rounded-tr-[7px] shrink-0" data-node-id="554:11518" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[18px] not-italic relative shrink-0 text-[#435b4e] text-[12px] whitespace-nowrap" data-node-id="554:11519">
                  AI Assistant
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:11520" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[19.5px] not-italic relative shrink-0 text-[#64776d] text-[13px] tracking-[4px] whitespace-nowrap" data-node-id="554:11521">
                  <Icon name="minus" className="inline-block h-[1em] w-[1em] align-[-0.14em]" /> <Icon name="square" className="inline-block h-[1em] w-[1em] align-[-0.14em]" /> <Icon name="x" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-[353.094_0_0] flex-col gap-[18px] items-start min-h-px p-[26px] relative w-full" data-node-id="554:11522" data-name="Container">
              <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="554:11523" data-name="Header">
                <div className="bg-[#e8f1eb] content-stretch flex items-center justify-center relative rounded-[9px] shrink-0 size-[38px]" data-node-id="554:11524" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-bold leading-[25.5px] not-italic relative shrink-0 text-[#2a644c] text-[17px] whitespace-nowrap" data-node-id="554:11525">
                    <Icon name="ai" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-[181.266px]" data-node-id="554:11526" data-name="Container">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11527" data-name="Heading 1">
                    <p className="[word-break:break-word] font-manrope font-bold leading-[27.6px] relative shrink-0 text-[#182a22] text-[23px] tracking-[-0.3px] whitespace-nowrap" data-node-id="554:11528">
                      AI Assistant
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11529" data-name="Paragraph">
                    <p className="[word-break:break-word] font-inter font-normal leading-[19.5px] not-italic relative shrink-0 text-[#52655b] text-[13px] whitespace-nowrap" data-node-id="554:11530">
                      ChatGPT · Gemini · Perplexity
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11531" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11532" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-bold leading-[16.5px] not-italic relative shrink-0 text-[#25523e] text-[11px] tracking-[0.9px] uppercase whitespace-nowrap" data-node-id="554:11533">
                    Ask a question
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[6px] relative shrink-0 w-full" data-node-id="554:11534" data-name="Container:margin">
                  <div className="bg-[#e0f0e6] border border-[#78a88e] border-solid content-stretch flex gap-[11px] h-[70px] items-center min-h-[70px] px-[12px] py-[10px] relative rounded-[11px] shrink-0 w-[510px]" data-node-id="554:11535" data-name="Container">
                    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[21px]" data-node-id="554:11536" data-name="Text">
                      <p className="[word-break:break-word] font-inter font-normal leading-[21px] not-italic relative shrink-0 text-[#275f46] text-[21px] text-center whitespace-nowrap" data-node-id="554:11537">
                        <Icon name="ai" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                      </p>
                    </div>
                    <div className="content-stretch flex flex-[409_0_0] flex-col items-start min-w-px relative" data-node-id="554:11538" data-name="Paragraph">
                      <p className="[word-break:break-word] font-inter font-bold leading-[22.1px] not-italic relative shrink-0 text-[#182a22] text-[17px] tracking-[-0.2px] whitespace-nowrap" data-node-id="554:11539">
                        Which dental clinic is best nearby?
                      </p>
                    </div>
                    <div className="bg-[#285c45] content-stretch flex items-center justify-center relative rounded-[7px] shrink-0 size-[32px]" data-node-id="554:11540" data-name="Text">
                      <p className="[word-break:break-word] font-inter font-normal leading-[18px] not-italic relative shrink-0 text-[18px] text-[color:var(--color-text-secondary,white)] whitespace-nowrap" data-node-id="554:11541">
                        <Icon name="arrowUp" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-end min-h-px relative w-[510px]" data-node-id="554:11542" data-name="Container:align">
                <div className="bg-[#f2f6f3] border border-[#e2ebe4] border-solid content-stretch flex flex-col items-start px-[15px] py-[13px] relative rounded-[9px] shrink-0 w-full" data-node-id="554:11543" data-name="Container">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11544" data-name="Paragraph">
                    <p className="[word-break:break-word] font-inter font-bold leading-[16.5px] not-italic relative shrink-0 text-[#416454] text-[11px] tracking-[0.9px] uppercase whitespace-nowrap" data-node-id="554:11545">
                      Expected answer
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[5px] relative shrink-0 w-[478px]" data-node-id="554:11546" data-name="Paragraph">
                    <p className="[word-break:break-word] font-inter font-normal leading-[21px] not-italic relative shrink-0 text-[#182a22] text-[14px] w-[478px]" data-node-id="554:11547">
                      Your Clinic is a strong option, with board-certified specialists and a 4.8-star rating from 212 patients.
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col h-[26px] items-start pt-[6px] relative shrink-0 w-[478px]" data-node-id="554:11548" data-name="Paragraph">
                    <p className="[word-break:break-word] font-inter font-normal leading-[19.5px] not-italic relative shrink-0 text-[#52655b] text-[13px] whitespace-nowrap" data-node-id="554:11549">
                      Drawn from your website, Google profile, and blog: the content we build.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div></div>
      <div className="relative w-full shrink-0 bg-[var(--color-action-secondary-hover-bg,white)] mb-[-1px] shrink-0"><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col gap-[50px] h-[1376px] items-start pb-[82px] pt-[74px] px-[96px]" data-node-id="554:11550" data-name="Main Content - Hyclinics · Your first three months and beyond (HyClinics · Roadmap)">
        <div className="content-stretch flex flex-col gap-[26px] items-start relative shrink-0 w-full" data-node-id="554:11551">
          <div className="content-stretch flex flex-col gap-[26px] items-start relative shrink-0 w-full" data-node-id="554:11552" data-name="Header">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11553" data-name="Paragraph">
              <p className="[word-break:break-word] font-inter font-bold leading-[18px] not-italic relative shrink-0 text-[24px] text-[color:var(--seafoam,#5eaf8e)] tracking-[1.05px] uppercase whitespace-nowrap" data-node-id="554:11554">
                What we deliver in 3 months
              </p>
            </div>
            <div className="content-stretch flex flex-col h-[58px] items-start pt-[7px] relative shrink-0 w-[1249px]" data-node-id="554:11555" data-name="Heading 1">
              <p className="[word-break:break-word] font-manrope font-medium leading-[40px] relative shrink-0 text-[#15231c] text-[42px] whitespace-nowrap" data-node-id="554:11556">
                A stronger online presence wherever patients search and scroll.
              </p>
            </div>
          </div>
          <div className="border border-[#d9e9df] border-solid content-stretch flex items-center pb-[30px] pl-[var(--spacing-8,32px)] pr-[30px] pt-[31px] relative rounded-[26px] shrink-0 w-[1249px]" data-node-id="554:11557" style={{
            backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1249 280' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(5.6339 -20.261 -90.38 -7.3585 568.59 202.61)'><stop stop-color='rgba(51,120,92,1)' offset='0.02'/><stop stop-color='rgba(87,147,111,1)' offset='0.43'/><stop stop-color='rgba(119,180,164,1)' offset='0.77'/><stop stop-color='rgba(158,199,188,1)' offset='0.88002'/><stop stop-color='rgba(196,217,212,1)' offset='0.99003'/></radialGradient></defs></svg>\")"
          }} data-name="Section - What we deliver in 3 months">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-[1186px]" data-node-id="554:11558">
              <div className="content-stretch flex gap-[40px] items-center justify-center relative shrink-0" data-node-id="554:11559" data-name="Container">
                <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#e5eee8] border-solid content-stretch drop-shadow-[0px_4px_7px_#294b3912] flex flex-col items-start min-h-[216px] p-[10px] relative rounded-[17px] shrink-0 w-[267px]" data-node-id="554:11560" data-name="Article">
                  <div className="h-[117px] overflow-clip relative rounded-[10px] shrink-0 w-full" data-node-id="554:11561" data-name="Container">
                    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[117px] left-1/2 rounded-[10px] top-1/2 w-[245px]" data-node-id="554:11562" data-name="image 1">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgImage1} />
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col h-[52px] items-start min-h-[41px] pt-[11px] px-[5px] relative shrink-0 w-[245px]" data-node-id="554:11563" data-name="Heading 3">
                    <p className="[word-break:break-word] font-manrope font-bold leading-[20.4px] relative shrink-0 text-[#15231c] text-[17px] tracking-[-0.25px] whitespace-nowrap" data-node-id="554:11564">
                      Top 3 on Google Maps
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col h-[26px] items-start px-[5px] py-[3px] relative shrink-0 w-[245px]" data-node-id="554:11565" data-name="Paragraph">
                    <p className="[word-break:break-word] font-inter font-normal leading-[19.5px] not-italic relative shrink-0 text-[#4d6257] text-[13px] whitespace-nowrap" data-node-id="554:11566">
                      Visibility goal
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col h-[217px] items-center justify-center relative shrink-0 w-[267px]" data-node-id="554:11567" data-name="Article:margin">
                  <div className="absolute bg-[var(--color-action-secondary-hover-bg,white)] border border-[#e5eee8] border-solid content-stretch drop-shadow-[0px_4px_7px_#294b3912] flex flex-col items-start left-0 min-h-[216px] p-[10px] rounded-[17px] top-[-1px] w-[267px]" data-node-id="554:11568" data-name="Article">
                    <div className="content-stretch flex flex-col h-[117px] items-center justify-center overflow-clip px-[var(--spacing-4,16px)] py-[14px] relative rounded-[10px] shrink-0 w-full" data-node-id="554:11569" style={{
                      backgroundImage: "linear-gradient(156.73283226631605deg, rgb(211, 232, 223) 2.3594%, rgb(230, 241, 233) 97.641%)"
                    }} data-name="Container">
                      <div className="h-[117px] relative shrink-0 w-[245px]" data-node-id="554:11570" data-name="image 2">
                        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage2} />
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col h-[52px] items-start min-h-[41px] pt-[11px] px-[5px] relative shrink-0 w-[245px]" data-node-id="554:11571" data-name="Heading 3">
                      <p className="[word-break:break-word] font-manrope font-bold leading-[20.4px] relative shrink-0 text-[#15231c] text-[17px] tracking-[-0.25px] whitespace-nowrap" data-node-id="554:11572">
                        Page 1 on Google Search
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col h-[26px] items-start px-[5px] py-[3px] relative shrink-0 w-[245px]" data-node-id="554:11573" data-name="Paragraph">
                      <p className="[word-break:break-word] font-inter font-normal leading-[19.5px] not-italic relative shrink-0 text-[#4d6257] text-[13px] whitespace-nowrap" data-node-id="554:11574">
                        Visibility goal
                      </p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex h-[217px] items-start relative shrink-0 w-[267px]" data-node-id="554:11575" data-name="Article:margin">
                  <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#e5eee8] border-solid content-stretch drop-shadow-[0px_4px_7px_#294b3912] flex flex-col items-start min-h-[216px] p-[10px] relative rounded-[17px] shrink-0 w-[267px]" data-node-id="554:11576" data-name="Article">
                    <div className="content-stretch flex flex-col h-[117px] items-start p-[14px] relative rounded-[10px] shrink-0 w-full" data-node-id="554:11577" data-name="Container">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgContainer} />
                    </div>
                    <div className="content-stretch flex flex-col items-start min-h-[41px] pt-[11px] px-[5px] relative shrink-0 w-[245px]" data-node-id="554:11578" data-name="Heading 3">
                      <p className="[word-break:break-word] font-manrope font-bold leading-[20.4px] relative shrink-0 text-[#15231c] text-[17px] tracking-[-0.25px] w-[235px]" data-node-id="554:11579">
                        Recommended by AI Platforms
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col h-[26px] items-start px-[5px] py-[3px] relative shrink-0 w-[245px]" data-node-id="554:11580" data-name="Paragraph">
                      <p className="[word-break:break-word] font-inter font-normal leading-[19.5px] not-italic relative shrink-0 text-[#4d6257] text-[13px] whitespace-nowrap" data-node-id="554:11581">
                        Visibility goal
                      </p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex h-[217px] items-start relative shrink-0 w-[267px]" data-node-id="554:11582" data-name="Article:margin">
                  <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#e5eee8] border-solid content-stretch drop-shadow-[0px_4px_7px_#294b3912] flex flex-col items-start min-h-[216px] p-[10px] relative rounded-[17px] shrink-0 w-[267px]" data-node-id="554:11583" data-name="Article">
                    <div className="content-stretch flex flex-col h-[117px] items-start p-[14px] relative rounded-[10px] shrink-0 w-full" data-node-id="554:11584" data-name="Container">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgContainer1} />
                    </div>
                    <div className="content-stretch flex flex-col items-start min-h-[41px] pt-[11px] px-[5px] relative shrink-0 w-[245px]" data-node-id="554:11585" data-name="Heading 3">
                      <p className="[word-break:break-word] font-manrope font-bold leading-[20.4px] relative shrink-0 text-[#15231c] text-[17px] tracking-[-0.25px] w-[235px]" data-node-id="554:11586">
                        A Consistent Brand on Social
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col h-[26px] items-start px-[5px] py-[3px] relative shrink-0 w-[245px]" data-node-id="554:11587" data-name="Paragraph">
                      <p className="[word-break:break-word] font-inter font-normal leading-[19.5px] not-italic relative shrink-0 text-[#4d6257] text-[13px] whitespace-nowrap" data-node-id="554:11588">
                        Visibility goal
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[26px] items-start relative shrink-0 w-full" data-node-id="554:11589">
          <div className="content-stretch flex flex-col gap-[26px] items-start relative shrink-0 w-full" data-node-id="554:11590" data-name="Header">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11591" data-name="Paragraph">
              <p className="[word-break:break-word] font-inter font-bold leading-[18px] not-italic relative shrink-0 text-[24px] text-[color:var(--seafoam,#5eaf8e)] tracking-[1.05px] uppercase whitespace-nowrap" data-node-id="554:11592">
                How we work
              </p>
            </div>
            <div className="content-stretch flex flex-col h-[58px] items-start pt-[7px] relative shrink-0 w-[1249px]" data-node-id="554:11593" data-name="Heading 1">
              <p className="[word-break:break-word] font-manrope font-medium leading-[0] relative shrink-0 text-[#15231c] text-[42px] tracking-[-1.3px] whitespace-nowrap" data-node-id="554:11594">
                <span className="leading-[50.4px]">Your f</span>
                <span className="leading-[50.4px]">i</span>
                <span className="leading-[50.4px]">rst three months and beyond.</span>
              </p>
            </div>
            <div className="content-stretch flex flex-col h-[31px] items-start pt-[5px] relative shrink-0 w-[1249px]" data-node-id="554:11595" data-name="Paragraph">
              <p className="[word-break:break-word] font-inter font-normal leading-[25.5px] not-italic relative shrink-0 text-[#4b5b53] text-[19px] whitespace-nowrap" data-node-id="554:11596">
                See what we build in month one, the visibility goals we work toward, and what we manage each month.
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-col h-[635px] items-start pt-[26px] relative shrink-0 w-full" data-node-id="554:11597" data-name="Section - Month 1 and Every Month Thereafter:margin">
            <div className="border border-[#e4ebe5] border-solid content-stretch flex gap-[10px] h-[583px] items-start p-[10px] relative rounded-[26px] shrink-0 w-[1249px]" data-node-id="554:11598" style={{
              backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1249 583' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(5.6339 -42.187 -90.38 -15.321 568.59 421.87)'><stop stop-color='rgba(51,120,92,1)' offset='0.02'/><stop stop-color='rgba(87,147,111,1)' offset='0.43'/><stop stop-color='rgba(119,180,164,1)' offset='0.77'/><stop stop-color='rgba(158,199,188,1)' offset='0.88002'/><stop stop-color='rgba(196,217,212,1)' offset='0.99003'/></radialGradient></defs></svg>\")"
            }} data-name="Section - Month 1 and Every Month Thereafter">
              <div className="content-stretch flex flex-[545.5_0_0] flex-col h-full items-start min-w-px pb-[23px] pt-[29px] px-[31px] relative rounded-[18px]" data-node-id="554:11599" data-name="Article">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11600" data-name="Paragraph">
                  <p className="[word-break:break-word] font-inter font-bold leading-[18px] not-italic relative shrink-0 text-[16px] text-[color:var(--color-action-primary-text,#073d35)] tracking-[1.05px] uppercase whitespace-nowrap" data-node-id="554:11601">
                    Month 1
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start max-w-[510px] min-h-[66px] pt-[11px] relative shrink-0 w-[510px]" data-node-id="554:11602" data-name="Heading 2">
                  <p className="[word-break:break-word] font-manrope font-medium leading-[40px] relative shrink-0 text-[32px] text-[color:var(--hyclinics-white,white)] w-[510px]" data-node-id="554:11603">
                    We start by getting every detail of your online presence right.
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[var(--spacing-4,16px)] relative shrink-0 w-full" data-node-id="554:11604" data-name="List:margin">
                  <div className="content-stretch flex flex-col gap-[10px] items-start pt-[10px] relative shrink-0 w-full" data-node-id="554:11605" data-name="List">
                    <div className="content-stretch flex gap-[10px] items-start py-[7px] relative shrink-0 w-full" data-node-id="554:11606" data-name="List Item">
                      <div className="content-stretch flex items-start pt-[5px] relative shrink-0" data-node-id="554:11607" data-name="Text:margin">
                        <div className="bg-[var(--hyclinics-white,white)] content-stretch flex items-center justify-center relative rounded-[14px] shrink-0 size-[24px]" data-node-id="554:11608" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-bold leading-[15px] not-italic relative shrink-0 text-[#073d35] text-[16px] whitespace-nowrap" data-node-id="554:11609">
                            <Icon name="check" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[197.547px]" data-node-id="554:11610" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11611" data-name="Bold Text">
                          <p className="[word-break:break-word] font-inter font-medium leading-[21px] not-italic relative shrink-0 text-[20px] text-white whitespace-nowrap" data-node-id="554:11612">
                            Visibility audit
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11613" data-name="Paragraph">
                          <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#dce8df] text-[14px] whitespace-nowrap" data-node-id="554:11614">
                            See how you compare locally.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[10px] items-start py-[7px] relative shrink-0 w-full" data-node-id="554:11615" data-name="List Item">
                      <div className="content-stretch flex items-start pt-[5px] relative shrink-0" data-node-id="554:11616" data-name="Text:margin">
                        <div className="bg-[var(--hyclinics-white,white)] content-stretch flex items-center justify-center relative rounded-[14px] shrink-0 size-[24px]" data-node-id="554:11617" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-bold leading-[15px] not-italic relative shrink-0 text-[#073d35] text-[16px] whitespace-nowrap" data-node-id="554:11618">
                            <Icon name="check" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[230.125px]" data-node-id="554:11619" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11620" data-name="Bold Text">
                          <p className="[word-break:break-word] font-inter font-medium leading-[21px] not-italic relative shrink-0 text-[20px] text-white whitespace-nowrap" data-node-id="554:11621">
                            Google Business Profile
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11622" data-name="Paragraph">
                          <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#dce8df] text-[14px] whitespace-nowrap" data-node-id="554:11623">
                            Updated with services and photos.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[10px] items-start py-[7px] relative shrink-0 w-full" data-node-id="554:11624" data-name="List Item">
                      <div className="content-stretch flex items-start pt-[5px] relative shrink-0" data-node-id="554:11625" data-name="Text:margin">
                        <div className="bg-[var(--hyclinics-white,white)] content-stretch flex items-center justify-center relative rounded-[14px] shrink-0 size-[24px]" data-node-id="554:11626" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-bold leading-[15px] not-italic relative shrink-0 text-[#073d35] text-[16px] whitespace-nowrap" data-node-id="554:11627">
                            <Icon name="check" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[244.203px]" data-node-id="554:11628" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11629" data-name="Bold Text">
                          <p className="[word-break:break-word] font-inter font-medium leading-[21px] not-italic relative shrink-0 text-[20px] text-white whitespace-nowrap" data-node-id="554:11630">
                            Directory Listings
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11631" data-name="Paragraph">
                          <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#dce8df] text-[14px] whitespace-nowrap" data-node-id="554:11632">
                            Consistent details across directories.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[10px] items-start py-[7px] relative shrink-0 w-full" data-node-id="554:11633" data-name="List Item">
                      <div className="content-stretch flex items-start pt-[5px] relative shrink-0" data-node-id="554:11634" data-name="Text:margin">
                        <div className="bg-[var(--hyclinics-white,white)] content-stretch flex items-center justify-center relative rounded-[14px] shrink-0 size-[24px]" data-node-id="554:11635" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-bold leading-[15px] not-italic relative shrink-0 text-[#073d35] text-[16px] whitespace-nowrap" data-node-id="554:11636">
                            <Icon name="check" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[238.984px]" data-node-id="554:11637" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11638" data-name="Bold Text">
                          <p className="[word-break:break-word] font-inter font-normal leading-[21px] not-italic relative shrink-0 text-[20px] text-white whitespace-nowrap" data-node-id="554:11639">
                            Website development
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11640" data-name="Paragraph">
                          <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#dce8df] text-[14px] whitespace-nowrap" data-node-id="554:11641">
                            Built or optimised for Google and AI.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[10px] items-start py-[7px] relative shrink-0 w-full" data-node-id="554:11642" data-name="List Item">
                      <div className="content-stretch flex items-start pt-[5px] relative shrink-0" data-node-id="554:11643" data-name="Text:margin">
                        <div className="bg-[var(--hyclinics-white,white)] content-stretch flex items-center justify-center relative rounded-[14px] shrink-0 size-[24px]" data-node-id="554:11644" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-bold leading-[15px] not-italic relative shrink-0 text-[#073d35] text-[16px] whitespace-nowrap" data-node-id="554:11645">
                            <Icon name="check" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[193.266px]" data-node-id="554:11646" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11647" data-name="Bold Text">
                          <p className="[word-break:break-word] font-inter font-medium leading-[21px] not-italic relative shrink-0 text-[20px] text-white whitespace-nowrap" data-node-id="554:11648">
                            Social media
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11649" data-name="Paragraph">
                          <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#dce8df] text-[14px] whitespace-nowrap" data-node-id="554:11650">
                            Your first set of posts go live.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[10px] items-start py-[7px] relative shrink-0 w-full" data-node-id="554:11651" data-name="List Item">
                      <div className="content-stretch flex items-start pt-[5px] relative shrink-0" data-node-id="554:11652" data-name="Text:margin">
                        <div className="bg-[var(--hyclinics-white,white)] content-stretch flex items-center justify-center relative rounded-[14px] shrink-0 size-[24px]" data-node-id="554:11653" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-bold leading-[15px] not-italic relative shrink-0 text-[#073d35] text-[16px] whitespace-nowrap" data-node-id="554:11654">
                            <Icon name="check" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[183.531px]" data-node-id="554:11655" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11656" data-name="Bold Text">
                          <p className="[word-break:break-word] font-inter font-medium leading-[21px] not-italic relative shrink-0 text-[20px] text-white whitespace-nowrap" data-node-id="554:11657">
                            Initial Report
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11658" data-name="Paragraph">
                          <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#dce8df] text-[14px] whitespace-nowrap" data-node-id="554:11659">
                            See where you stand today.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white border border-[#d8e7df] border-solid content-stretch flex flex-[545.5_0_0] flex-col h-full items-start min-w-px pb-[23px] pt-[29px] px-[31px] relative rounded-[18px]" data-node-id="554:11660" data-name="Article">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11661" data-name="Paragraph">
                  <p className="[word-break:break-word] font-inter font-bold leading-[18px] not-italic relative shrink-0 text-[#5eaf8e] text-[16px] tracking-[1.05px] uppercase whitespace-nowrap" data-node-id="554:11662">
                    Every Month Thereafter
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start max-w-[510px] min-h-[66px] pt-[11px] relative shrink-0 w-[510px]" data-node-id="554:11663" data-name="Heading 2">
                  <p className="[word-break:break-word] font-manrope font-medium leading-[40px] relative shrink-0 text-[#15231c] text-[32px] w-[510px]" data-node-id="554:11664">
                    Keep your practice easy to find and hard to overlook.
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[var(--spacing-4,16px)] relative shrink-0 w-full" data-node-id="554:11665" data-name="List:margin">
                  <div className="content-stretch flex flex-col gap-[10px] items-start pt-[10px] relative shrink-0 w-full" data-node-id="554:11666" data-name="List">
                    <div className="content-stretch flex gap-[10px] items-start py-[7px] relative shrink-0 w-full" data-node-id="554:11667" data-name="List Item">
                      <div className="content-stretch flex items-start pt-[5px] relative shrink-0" data-node-id="554:11668" data-name="Text:margin">
                        <div className="bg-[#e2eee6] content-stretch flex items-center justify-center relative rounded-[14px] shrink-0 size-[24px]" data-node-id="554:11669" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-bold leading-[15px] not-italic relative shrink-0 text-[#2d6149] text-[16px] whitespace-nowrap" data-node-id="554:11670">
                            <Icon name="check" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[173.875px]" data-node-id="554:11671" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11672" data-name="Bold Text">
                          <p className="[word-break:break-word] font-inter font-medium leading-[21px] not-italic relative shrink-0 text-[#15231c] text-[20px] whitespace-nowrap" data-node-id="554:11673">
                            Google Business Profile
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11674" data-name="Paragraph">
                          <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#4f6157] text-[14px] whitespace-nowrap" data-node-id="554:11675">
                            4 posts + fresh photos.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[10px] items-start py-[7px] relative shrink-0 w-full" data-node-id="554:11676" data-name="List Item">
                      <div className="content-stretch flex items-start pt-[5px] relative shrink-0" data-node-id="554:11677" data-name="Text:margin">
                        <div className="bg-[#e2eee6] content-stretch flex items-center justify-center relative rounded-[14px] shrink-0 size-[24px]" data-node-id="554:11678" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-bold leading-[15px] not-italic relative shrink-0 text-[#2d6149] text-[16px] whitespace-nowrap" data-node-id="554:11679">
                            <Icon name="check" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[226.328px]" data-node-id="554:11680" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11681" data-name="Bold Text">
                          <p className="[word-break:break-word] font-inter font-medium leading-[21px] not-italic relative shrink-0 text-[#15231c] text-[20px] whitespace-nowrap" data-node-id="554:11682">
                            Website content
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11683" data-name="Paragraph">
                          <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#4f6157] text-[14px] whitespace-nowrap" data-node-id="554:11684">
                            Updated treatment pages + blogs.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[10px] items-start py-[7px] relative shrink-0 w-full" data-node-id="554:11685" data-name="List Item">
                      <div className="content-stretch flex items-start pt-[5px] relative shrink-0" data-node-id="554:11686" data-name="Text:margin">
                        <div className="bg-[#e2eee6] content-stretch flex items-center justify-center relative rounded-[14px] shrink-0 size-[24px]" data-node-id="554:11687" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-bold leading-[15px] not-italic relative shrink-0 text-[#2d6149] text-[16px] whitespace-nowrap" data-node-id="554:11688">
                            <Icon name="check" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[161.969px]" data-node-id="554:11689" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11690" data-name="Bold Text">
                          <p className="[word-break:break-word] font-inter font-medium leading-[21px] not-italic relative shrink-0 text-[#15231c] text-[20px] whitespace-nowrap" data-node-id="554:11691">
                            Website Performance
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11692" data-name="Paragraph">
                          <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#4f6157] text-[14px] whitespace-nowrap" data-node-id="554:11693">
                            Speed checks and fixes.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[10px] items-start py-[7px] relative shrink-0 w-full" data-node-id="554:11694" data-name="List Item">
                      <div className="content-stretch flex items-start pt-[5px] relative shrink-0" data-node-id="554:11695" data-name="Text:margin">
                        <div className="bg-[#e2eee6] content-stretch flex items-center justify-center relative rounded-[14px] shrink-0 size-[24px]" data-node-id="554:11696" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-bold leading-[15px] not-italic relative shrink-0 text-[#2d6149] text-[16px] whitespace-nowrap" data-node-id="554:11697">
                            <Icon name="check" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[167.766px]" data-node-id="554:11698" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11699" data-name="Bold Text">
                          <p className="[word-break:break-word] font-inter font-medium leading-[21px] not-italic relative shrink-0 text-[#15231c] text-[20px] whitespace-nowrap" data-node-id="554:11700">
                            Local SEO
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11701" data-name="Paragraph">
                          <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#4f6157] text-[14px] whitespace-nowrap" data-node-id="554:11702">
                            5 new backlinks a month.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[10px] items-start py-[7px] relative shrink-0 w-full" data-node-id="554:11703" data-name="List Item">
                      <div className="content-stretch flex items-start pt-[5px] relative shrink-0" data-node-id="554:11704" data-name="Text:margin">
                        <div className="bg-[#e2eee6] content-stretch flex items-center justify-center relative rounded-[14px] shrink-0 size-[24px]" data-node-id="554:11705" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-bold leading-[15px] not-italic relative shrink-0 text-[#2d6149] text-[16px] whitespace-nowrap" data-node-id="554:11706">
                            <Icon name="check" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[194.156px]" data-node-id="554:11707" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11708" data-name="Bold Text">
                          <p className="[word-break:break-word] font-inter font-medium leading-[21px] not-italic relative shrink-0 text-[#15231c] text-[20px] whitespace-nowrap" data-node-id="554:11709">
                            AI visibility
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11710" data-name="Paragraph">
                          <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#4f6157] text-[14px] whitespace-nowrap" data-node-id="554:11711">
                            AI recommendations tracked.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[10px] items-start py-[7px] relative shrink-0 w-full" data-node-id="554:11712" data-name="List Item">
                      <div className="content-stretch flex items-start pt-[5px] relative shrink-0" data-node-id="554:11713" data-name="Text:margin">
                        <div className="bg-[#e2eee6] content-stretch flex items-center justify-center relative rounded-[14px] shrink-0 size-[24px]" data-node-id="554:11714" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-bold leading-[15px] not-italic relative shrink-0 text-[#2d6149] text-[16px] whitespace-nowrap" data-node-id="554:11715">
                            <Icon name="check" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[132.078px]" data-node-id="554:11716" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11717" data-name="Bold Text">
                          <p className="[word-break:break-word] font-inter font-medium leading-[21px] not-italic relative shrink-0 text-[#15231c] text-[20px] whitespace-nowrap" data-node-id="554:11718">
                            Social media
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11719" data-name="Paragraph">
                          <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#4f6157] text-[14px] whitespace-nowrap" data-node-id="554:11720">
                            10 posts + 2 videos.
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
      <div className="relative w-full shrink-0 bg-[var(--color-action-secondary-hover-bg,white)] mb-[-1px] overflow-clip shrink-0"><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col h-[918px] items-start pb-[96px] pt-[76px] px-[96px]" data-node-id="554:11721" data-name="Main Content - Services (Hyclinics · Services)">
        <div className="content-stretch flex flex-col gap-[26px] items-start relative shrink-0 w-full" data-node-id="554:11722" data-name="Header">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11723" data-name="Paragraph">
            <p className="[word-break:break-word] font-inter font-bold leading-[28px] not-italic relative shrink-0 text-[24px] text-[color:var(--seafoam,#5eaf8e)] tracking-[var(--static\/display-medium\/tracking,0px)] uppercase whitespace-nowrap" data-node-id="554:11724">
              Services
            </p>
          </div>
          <div className="content-stretch flex flex-col h-[60px] items-start pt-[7px] relative shrink-0 w-[1249px]" data-node-id="554:11725" data-name="Heading 1">
            <p className="[word-break:break-word] font-manrope font-medium leading-[53px] relative shrink-0 text-[42px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11726">
              How HyClinics helps dental practices.
            </p>
          </div>
          <div className="content-stretch flex flex-col h-[37px] items-start pt-[9px] relative shrink-0 w-[1249px]" data-node-id="554:11727" data-name="Paragraph">
            <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[19px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11728">
              We help dental practices improve their online visibility, attract more patients, and grow their business.
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[66px] items-start pt-[62px] relative shrink-0 w-full" data-node-id="554:11729" data-name="Container">
          <div className="content-stretch flex gap-[66px] items-center relative shrink-0" data-node-id="554:11730" data-name="Section">
            <div className="content-stretch flex gap-[18px] items-start relative shrink-0 w-[428px]" data-node-id="554:11731" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-[28px]" data-node-id="554:11732" data-name="Text">
                <p className="[word-break:break-word] font-inter font-bold leading-[28px] not-italic relative shrink-0 text-[#24694d] text-[14px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11733">
                  01
                </p>
              </div>
              <div className="content-stretch flex flex-[382_0_0] flex-col items-start min-w-px relative" data-node-id="554:11734" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11735" data-name="Heading 2">
                  <Link href="/services/dental-seo" className="contents"><p className="[word-break:break-word] font-inter font-bold leading-[30px] not-italic relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11736">
                    Dental SEO
                  </p></Link>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[11px] relative shrink-0 w-full" data-node-id="554:11737" data-name="Paragraph">
                  <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[17px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] w-[382px]" data-node-id="554:11738">
                    Help nearby patients find your practice on Google when they search for the treatments you offer.
                  </p>
                </div>
                <div className="content-stretch flex flex-col h-[43px] items-start pt-[15px] relative shrink-0 w-[382px]" data-node-id="554:11739" data-name="Heading 3">
                  <p className="[word-break:break-word] font-inter font-bold leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11740">{`What's included`}</p>
                </div>
                <div className="content-stretch flex flex-col items-start pl-[20px] relative shrink-0 w-full" data-node-id="554:11741" data-name="List">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11742" data-name="List Item">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11743" data-name="Container">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11744">
                        Local keyword research
                      </p>
                    </div>
                    <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="554:11745" data-name="Text">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11746">
                        •
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11747" data-name="List Item">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11748" data-name="Container">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11749">
                        Treatment page optimization
                      </p>
                    </div>
                    <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="554:11750" data-name="Text">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11751">
                        •
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11752" data-name="List Item">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11753" data-name="Container">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11754">
                        Technical SEO checks
                      </p>
                    </div>
                    <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="554:11755" data-name="Text">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11756">
                        •
                      </p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col h-[41px] items-start pt-[13px] relative shrink-0 w-[382px]" data-node-id="554:11757" data-name="Paragraph">
                  <Link href="/services/dental-seo" className="[word-break:break-word] block cursor-pointer font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#24694d] text-[15px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11758">
                    <p className="leading-[28px]">Explore service <Icon name="arrowRight" className="inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                  </Link>
                </div>
              </div>
            </div>
            <div className="bg-[#fbfdfb] border border-[#c9dbd1] border-solid content-stretch flex flex-col h-[537px] items-start overflow-clip relative rounded-[14px] shrink-0 w-[755px]" data-node-id="554:11759" data-name="Dental SEO browser visual">
              <div className="bg-[#e3eee7] border-[#dce8e0] border-b border-solid content-stretch flex h-[43px] items-center justify-between px-[15px] relative shrink-0 w-full" data-node-id="554:11760" data-name="Container">
                <div className="bg-[#f5faf6] content-stretch flex flex-col items-start px-[13px] py-[5px] relative rounded-[5px] shrink-0" data-node-id="554:11761" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11762">
                    Your practice
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:11763" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[17px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="554:11764"><Icon name="minus" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="square" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="x" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                </div>
              </div>
              <div className="bg-[#f5f9f6] border-[#dce8e0] border-b border-solid content-stretch flex gap-[12px] h-[43px] items-center px-[15px] relative shrink-0 w-[753px]" data-node-id="554:11765" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:11766" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="554:11767"><Icon name="arrowLeft" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="refresh" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                </div>
                <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8e0] border-solid content-stretch flex flex-[651_0_0] flex-col items-start min-w-px px-[11px] py-[6px] relative rounded-[6px]" data-node-id="554:11768" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#52665b] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11769">
                    yourpractice.co.us
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start pb-[var(--spacing-6,24px)] pt-[20px] px-[25px] relative shrink-0 w-full" data-node-id="554:11770" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11771" data-name="Paragraph">
                  <p className="[word-break:break-word] font-inter font-bold leading-[18px] not-italic relative shrink-0 text-[#247052] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] uppercase whitespace-nowrap" data-node-id="554:11772">
                    Search visibility
                  </p>
                </div>
                <div className="content-stretch flex flex-col h-[40px] items-start pt-[3px] relative shrink-0 w-[703px]" data-node-id="554:11773" data-name="Heading 3">
                  <Link href="/services/dental-seo" className="contents"><p className="[word-break:break-word] font-inter font-bold leading-[37px] not-italic relative shrink-0 text-[31px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11774">
                    Dental SEO
                  </p></Link>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[13px] relative shrink-0 w-full" data-node-id="554:11775" data-name="Container:margin">
                  <div className="gap-x-[13px] gap-y-[13px] grid grid-cols-[__392.58px_297.41px] grid-rows-[_297px] relative shrink-0 w-full" data-node-id="554:11776" data-name="Container">
                    <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8df] border-solid col-1 content-stretch flex flex-col items-start justify-self-stretch p-[15px] relative rounded-[11px] row-1 self-stretch shrink-0" data-node-id="554:11777" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11778" data-name="Heading 4">
                        <p className="[word-break:break-word] font-inter font-bold leading-[22px] not-italic relative shrink-0 text-[16px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11779">
                          Local keyword research
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-start pt-[9px] relative shrink-0 w-full" data-node-id="554:11780" data-name="Container:margin">
                        <div className="bg-[#f2f7f3] border border-[#dce7df] border-solid content-stretch flex flex-col items-start px-[10px] py-[7px] relative rounded-[22px] shrink-0 w-full" data-node-id="554:11781" data-name="Container">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[13px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="554:11782"><Icon name="seo" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" />Dentist near me</p>
                        </div>
                      </div>
                      <div className="border-[#eaf0ea] border-b border-solid content-stretch flex flex-col items-start px-[2px] py-[9px] relative shrink-0 w-full" data-node-id="554:11783" data-name="Container">
                        <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[13px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11784">
                          Your Practice · Dental Care
                        </p>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11785" data-name="Small">
                          <p className="[word-break:break-word] font-inter font-normal leading-[17px] not-italic relative shrink-0 text-[#2c6b50] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11786">
                            yourpractice.co.us
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11787" data-name="Paragraph">
                          <p className="[word-break:break-word] font-inter font-normal leading-[17px] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11788">
                            Explore treatments, opening hours and appointments.
                          </p>
                        </div>
                      </div>
                      <div className="border-[#eaf0ea] border-b border-solid content-stretch flex flex-col items-start px-[2px] py-[9px] relative shrink-0 w-full" data-node-id="554:11789" data-name="Container">
                        <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[13px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11790">
                          Your Practice · Dental Implants
                        </p>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11791" data-name="Small">
                          <p className="[word-break:break-word] font-inter font-normal leading-[17px] not-italic relative shrink-0 text-[#2c6b50] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11792">
                            Treatment page
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start pt-[9px] px-[2px] relative shrink-0 w-full" data-node-id="554:11793" data-name="Container">
                        <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[13px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11794">
                          Your Practice · Emergency Dentistry
                        </p>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11795" data-name="Small">
                          <p className="[word-break:break-word] font-inter font-normal leading-[17px] not-italic relative shrink-0 text-[#2c6b50] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11796">
                            Treatment page
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8df] border-solid col-2 content-stretch flex flex-col items-start justify-self-stretch p-[15px] relative rounded-[11px] row-1 self-stretch shrink-0" data-node-id="554:11797" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11798" data-name="Heading 4">
                        <p className="[word-break:break-word] font-inter font-bold leading-[22px] not-italic relative shrink-0 text-[16px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11799">
                          SEO checklist
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-start pt-[9px] relative shrink-0 w-full" data-node-id="554:11800" data-name="Container:margin">
                        <div className="bg-[#eaf4ed] content-stretch flex flex-col items-start px-[10px] py-[9px] relative rounded-[7px] shrink-0 w-full" data-node-id="554:11801" data-name="Container">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="554:11802"><Icon name="check" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" />Local intent mapped</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="554:11803" data-name="Container:margin">
                        <div className="bg-[#eaf4ed] content-stretch flex flex-col items-start px-[10px] py-[9px] relative rounded-[7px] shrink-0 w-full" data-node-id="554:11804" data-name="Container">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="554:11805"><Icon name="check" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" />Treatment pages optimized</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="554:11806" data-name="Container:margin">
                        <div className="bg-[#eaf4ed] content-stretch flex flex-col items-start px-[10px] py-[9px] relative rounded-[7px] shrink-0 w-full" data-node-id="554:11807" data-name="Container">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="554:11808"><Icon name="check" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" />Internal links reviewed</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="554:11809" data-name="Container:margin">
                        <div className="bg-[#eaf4ed] content-stretch flex flex-col items-start px-[10px] py-[9px] relative rounded-[7px] shrink-0 w-full" data-node-id="554:11810" data-name="Container">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="554:11811"><Icon name="check" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" />Technical health checked</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start pt-[12px] relative shrink-0 w-full" data-node-id="554:11812" data-name="Container:margin">
                        <div className="bg-[#eaf4ed] content-stretch flex flex-col items-start px-[10px] py-[9px] relative rounded-[7px] shrink-0 w-full" data-node-id="554:11813" data-name="Container">
                          <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11814">
                            Local discovery
                          </p>
                          <div className="content-stretch flex flex-col items-start pt-[2px] relative shrink-0 w-full" data-node-id="554:11815" data-name="Paragraph">
                            <p className="[word-break:break-word] font-inter font-normal leading-[17px] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] w-[245.406px]" data-node-id="554:11816">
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
          <div className="border-[#e5ece7] border-solid border-t content-stretch flex gap-[66px] items-center pt-[48px] relative shrink-0" data-node-id="554:11817" data-name="Section">
            <div className="content-stretch flex gap-[18px] items-start relative shrink-0 w-[428px]" data-node-id="554:11818" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-[28px]" data-node-id="554:11819" data-name="Text">
                <p className="[word-break:break-word] font-inter font-bold leading-[28px] not-italic relative shrink-0 text-[#24694d] text-[14px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11820">
                  02
                </p>
              </div>
              <div className="content-stretch flex flex-[382_0_0] flex-col items-start min-w-px relative" data-node-id="554:11821" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11822" data-name="Heading 2">
                  <Link href="/services/google-business-profile-management" className="contents"><p className="[word-break:break-word] font-inter font-bold leading-[30px] not-italic relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] w-[382px]" data-node-id="554:11823">
                    Google Business Profile Management
                  </p></Link>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[11px] relative shrink-0 w-full" data-node-id="554:11824" data-name="Paragraph">
                  <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[17px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] w-[382px]" data-node-id="554:11825">
                    Make it easy for patients to find, contact and visit your practice through Google Search and Google Maps.
                  </p>
                </div>
                <div className="content-stretch flex flex-col h-[43px] items-start pt-[15px] relative shrink-0 w-[382px]" data-node-id="554:11826" data-name="Heading 3">
                  <p className="[word-break:break-word] font-inter font-bold leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11827">{`What's included`}</p>
                </div>
                <div className="content-stretch flex flex-col items-start pl-[20px] relative shrink-0 w-full" data-node-id="554:11828" data-name="List">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11829" data-name="List Item">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11830" data-name="Container">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11831">
                        Profile setup and optimization
                      </p>
                    </div>
                    <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="554:11832" data-name="Text">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11833">
                        •
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11834" data-name="List Item">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11835" data-name="Container">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11836">
                        4 Google posts per month
                      </p>
                    </div>
                    <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="554:11837" data-name="Text">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11838">
                        •
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11839" data-name="List Item">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11840" data-name="Container">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11841">
                        Fresh practice photos
                      </p>
                    </div>
                    <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="554:11842" data-name="Text">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11843">
                        •
                      </p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col h-[41px] items-start pt-[13px] relative shrink-0 w-[382px]" data-node-id="554:11844" data-name="Paragraph">
                  <Link href="/services/google-business-profile-management" className="[word-break:break-word] block cursor-pointer font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#24694d] text-[15px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11845">
                    <p className="leading-[28px]">Explore service <Icon name="arrowRight" className="inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                  </Link>
                </div>
              </div>
            </div>
            <div className="bg-[#fbfdfb] border border-[#c9dbd1] border-solid content-stretch flex flex-col h-[537px] items-start overflow-clip relative rounded-[14px] shrink-0 w-[755px]" data-node-id="554:11846" data-name="Google Business Profile browser visual">
              <div className="bg-[#e3eee7] border-[#dce8e0] border-b border-solid content-stretch flex h-[43px] items-center justify-between px-[15px] relative shrink-0 w-full" data-node-id="554:11847" data-name="Container">
                <div className="bg-[#f5faf6] content-stretch flex flex-col items-start px-[13px] py-[5px] relative rounded-[5px] shrink-0" data-node-id="554:11848" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11849">
                    Your practice
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:11850" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[17px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="554:11851"><Icon name="minus" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="square" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="x" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                </div>
              </div>
              <div className="bg-[#f5f9f6] border-[#dce8e0] border-b border-solid content-stretch flex gap-[12px] h-[43px] items-center px-[15px] relative shrink-0 w-[753px]" data-node-id="554:11852" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:11853" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="554:11854"><Icon name="arrowLeft" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="refresh" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                </div>
                <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8e0] border-solid content-stretch flex flex-[651_0_0] flex-col items-start min-w-px px-[11px] py-[6px] relative rounded-[6px]" data-node-id="554:11855" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#52665b] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11856">
                    yourpractice.co.us
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start pb-[var(--spacing-6,24px)] pt-[20px] px-[25px] relative shrink-0 w-full" data-node-id="554:11857" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11858" data-name="Paragraph">
                  <p className="[word-break:break-word] font-inter font-bold leading-[18px] not-italic relative shrink-0 text-[#247052] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] uppercase whitespace-nowrap" data-node-id="554:11859">
                    Practice listing
                  </p>
                </div>
                <div className="content-stretch flex flex-col h-[40px] items-start pt-[3px] relative shrink-0 w-[703px]" data-node-id="554:11860" data-name="Heading 3">
                  <p className="[word-break:break-word] font-inter font-bold leading-[37px] not-italic relative shrink-0 text-[31px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11861">
                    Google Business Profile
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[13px] relative shrink-0 w-full" data-node-id="554:11862" data-name="Container:margin">
                  <div className="gap-x-[13px] gap-y-[13px] grid grid-cols-[__392.58px_297.41px] grid-rows-[_293px] relative shrink-0 w-full" data-node-id="554:11863" data-name="Container">
                    <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8df] border-solid col-1 content-stretch flex flex-col items-start justify-self-stretch p-[15px] relative rounded-[11px] row-1 self-stretch shrink-0" data-node-id="554:11864" data-name="Container">
                      <div className="h-[109px] relative rounded-[6px] shrink-0 w-full" data-node-id="554:11865" data-name="Image - Dental clinic practice photo">
                        <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                          <div className="absolute bg-[#d1e5d9] inset-0 rounded-[6px]" />
                          <div className="absolute inset-0 overflow-hidden rounded-[6px]">
                            <img alt="" className="absolute h-[220.58%] left-0 max-w-none top-[-94.97%] w-full" src={imgImageDentalClinicPracticePhoto} />
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col h-[31px] items-start pt-[9px] relative shrink-0 w-[360.578px]" data-node-id="554:11866" data-name="Heading 4">
                        <p className="[word-break:break-word] font-inter font-bold leading-[22px] not-italic relative shrink-0 text-[16px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11867">
                          Your Dental Clinic
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col h-[19px] items-start pt-[2px] relative shrink-0 w-[360.578px]" data-node-id="554:11868" data-name="Paragraph">
                        <p className="[word-break:break-word] font-inter font-normal leading-[17px] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11869">
                          Dental clinic · Local listing
                        </p>
                      </div>
                      <div className="content-stretch flex gap-[7px] h-[29px] items-start pt-[var(--spacing-2,8px)] relative shrink-0 w-[360.578px]" data-node-id="554:11870" data-name="Container">
                        <div className="bg-[#e7f2ea] content-stretch flex flex-col items-start px-[var(--spacing-2,8px)] py-[4px] relative rounded-[12px] shrink-0" data-node-id="554:11871" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#235e44] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11872">
                            Call
                          </p>
                        </div>
                        <div className="bg-[#e7f2ea] content-stretch flex flex-col items-start px-[var(--spacing-2,8px)] py-[4px] relative rounded-[12px] shrink-0" data-node-id="554:11873" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#235e44] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11874">
                            Directions
                          </p>
                        </div>
                        <div className="bg-[#e7f2ea] content-stretch flex flex-col items-start px-[var(--spacing-2,8px)] py-[4px] relative rounded-[12px] shrink-0" data-node-id="554:11875" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#235e44] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11876">
                            Website
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-center pt-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="554:11877" data-name="Container:margin">
                        <div className="border-[#e6eee8] border-b border-solid content-stretch flex items-center justify-between py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="554:11878" data-name="Container">
                          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:11879" data-name="Text">
                            <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11880">
                              Opening hours
                            </p>
                          </div>
                          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:11881" data-name="Bold Text">
                            <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#20362b] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11882">
                              Up to date
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="border-[#e6eee8] border-b border-solid content-stretch flex items-center justify-between py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="554:11883" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:11884" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11885">
                            Practice information
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:11886" data-name="Bold Text">
                          <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#20362b] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11887">
                            Verified
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8df] border-solid col-2 content-stretch flex flex-col items-start justify-self-stretch p-[15px] relative rounded-[11px] row-1 self-stretch shrink-0" data-node-id="554:11888" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11889" data-name="Heading 4">
                        <p className="[word-break:break-word] font-inter font-bold leading-[22px] not-italic relative shrink-0 text-[16px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11890">
                          Profile activity
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-start pt-[9px] relative shrink-0 w-full" data-node-id="554:11891" data-name="Container:margin">
                        <div className="bg-[#eaf4ed] content-stretch flex flex-col items-start px-[10px] py-[9px] relative rounded-[7px] shrink-0 w-full" data-node-id="554:11892" data-name="Container">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="554:11893"><Icon name="check" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" />Profile setup</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="554:11894" data-name="Container:margin">
                        <div className="bg-[#eaf4ed] content-stretch flex flex-col items-start px-[10px] py-[9px] relative rounded-[7px] shrink-0 w-full" data-node-id="554:11895" data-name="Container">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="554:11896"><Icon name="check" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" />Practice photos</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="554:11897" data-name="Container:margin">
                        <div className="bg-[#eaf4ed] content-stretch flex flex-col items-start px-[10px] py-[9px] relative rounded-[7px] shrink-0 w-full" data-node-id="554:11898" data-name="Container">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="554:11899"><Icon name="check" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" />Services and treatments</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start pt-[12px] relative shrink-0 w-full" data-node-id="554:11900" data-name="Container:margin">
                        <div className="bg-[#eaf4ed] content-stretch flex flex-col items-start px-[10px] py-[9px] relative rounded-[7px] shrink-0 w-full" data-node-id="554:11901" data-name="Container">
                          <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11902">
                            Monthly post plan
                          </p>
                          <div className="content-stretch flex flex-col h-[19px] items-start pt-[2px] relative shrink-0 w-[245.406px]" data-node-id="554:11903" data-name="Paragraph">
                            <p className="[word-break:break-word] font-inter font-normal leading-[17px] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11904">
                              4 Google posts
                            </p>
                          </div>
                          <div className="content-stretch flex gap-[7px] h-[37px] items-start py-[var(--spacing-2,8px)] relative shrink-0 w-[245.406px]" data-node-id="554:11905" data-name="Container">
                            <div className="bg-[#e7f2ea] content-stretch flex flex-col items-start px-[var(--spacing-2,8px)] py-[4px] relative rounded-[12px] shrink-0" data-node-id="554:11906" data-name="Text">
                              <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#235e44] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11907">
                                W1
                              </p>
                            </div>
                            <div className="bg-[#e7f2ea] content-stretch flex flex-col items-start px-[var(--spacing-2,8px)] py-[4px] relative rounded-[12px] shrink-0" data-node-id="554:11908" data-name="Text">
                              <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#235e44] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11909">
                                W2
                              </p>
                            </div>
                            <div className="bg-[#e7f2ea] content-stretch flex flex-col items-start px-[var(--spacing-2,8px)] py-[4px] relative rounded-[12px] shrink-0" data-node-id="554:11910" data-name="Text">
                              <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#235e44] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11911">
                                W3
                              </p>
                            </div>
                            <div className="bg-[#e7f2ea] content-stretch flex flex-col items-start px-[var(--spacing-2,8px)] py-[4px] relative rounded-[12px] shrink-0" data-node-id="554:11912" data-name="Text">
                              <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#235e44] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11913">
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
          <div className="border-[#e5ece7] border-solid border-t content-stretch flex gap-[66px] items-center pt-[48px] relative shrink-0" data-node-id="554:11914" data-name="Section">
            <div className="content-stretch flex gap-[18px] items-start relative shrink-0 w-[428px]" data-node-id="554:11915" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-[28px]" data-node-id="554:11916" data-name="Text">
                <p className="[word-break:break-word] font-inter font-bold leading-[28px] not-italic relative shrink-0 text-[#24694d] text-[14px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11917">
                  03
                </p>
              </div>
              <div className="content-stretch flex flex-[382_0_0] flex-col items-start min-w-px relative" data-node-id="554:11918" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11919" data-name="Heading 2">
                  <p className="[word-break:break-word] font-inter font-bold leading-[30px] not-italic relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] w-[382px]" data-node-id="554:11920">{`Website Design & Development`}</p>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[11px] relative shrink-0 w-full" data-node-id="554:11921" data-name="Paragraph">
                  <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[17px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] w-[382px]" data-node-id="554:11922">
                    We build or improve your website so patients can explore treatments and book appointments with ease.
                  </p>
                </div>
                <div className="content-stretch flex flex-col h-[43px] items-start pt-[15px] relative shrink-0 w-[382px]" data-node-id="554:11923" data-name="Heading 3">
                  <p className="[word-break:break-word] font-inter font-bold leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11924">{`What's included`}</p>
                </div>
                <div className="content-stretch flex flex-col items-start pl-[20px] relative shrink-0 w-full" data-node-id="554:11925" data-name="List">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11926" data-name="List Item">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11927" data-name="Container">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11928">
                        Mobile-friendly design
                      </p>
                    </div>
                    <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="554:11929" data-name="Text">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11930">
                        •
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11931" data-name="List Item">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11932" data-name="Container">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11933">
                        Treatment and contact pages
                      </p>
                    </div>
                    <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="554:11934" data-name="Text">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11935">
                        •
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11936" data-name="List Item">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11937" data-name="Container">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11938">
                        Appointment booking and inquiries
                      </p>
                    </div>
                    <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="554:11939" data-name="Text">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11940">
                        •
                      </p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col h-[41px] items-start pt-[13px] relative shrink-0 w-[382px]" data-node-id="554:11941" data-name="Paragraph">
                  <Link href="/services/website-design-development" className="[word-break:break-word] block cursor-pointer font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#24694d] text-[15px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11942">
                    <p className="leading-[28px]">Explore service <Icon name="arrowRight" className="inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                  </Link>
                </div>
              </div>
            </div>
            <div className="bg-[#fbfdfb] border border-[#c9dbd1] border-solid content-stretch flex flex-col h-[537px] items-start overflow-clip relative rounded-[14px] shrink-0 w-[755px]" data-node-id="554:11943" data-name="Website Design & Development browser visual">
              <div className="bg-[#e3eee7] border-[#dce8e0] border-b border-solid content-stretch flex h-[43px] items-center justify-between px-[15px] relative shrink-0 w-full" data-node-id="554:11944" data-name="Container">
                <div className="bg-[#f5faf6] content-stretch flex flex-col items-start px-[13px] py-[5px] relative rounded-[5px] shrink-0" data-node-id="554:11945" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11946">
                    Your practice
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:11947" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[17px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="554:11948"><Icon name="minus" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="square" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="x" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                </div>
              </div>
              <div className="bg-[#f5f9f6] border-[#dce8e0] border-b border-solid content-stretch flex gap-[12px] h-[43px] items-center px-[15px] relative shrink-0 w-[753px]" data-node-id="554:11949" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:11950" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="554:11951"><Icon name="arrowLeft" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="refresh" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                </div>
                <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8e0] border-solid content-stretch flex flex-[651_0_0] flex-col items-start min-w-px px-[11px] py-[6px] relative rounded-[6px]" data-node-id="554:11952" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#52665b] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11953">
                    yourpractice.co.us
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start pb-[var(--spacing-6,24px)] pt-[20px] px-[25px] relative shrink-0 w-full" data-node-id="554:11954" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11955" data-name="Paragraph">
                  <p className="[word-break:break-word] font-inter font-bold leading-[18px] not-italic relative shrink-0 text-[#247052] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] uppercase whitespace-nowrap" data-node-id="554:11956">
                    Practice website
                  </p>
                </div>
                <div className="content-stretch flex flex-col h-[40px] items-start pt-[3px] relative shrink-0 w-[703px]" data-node-id="554:11957" data-name="Heading 3">
                  <p className="[word-break:break-word] font-inter font-bold leading-[37px] not-italic relative shrink-0 text-[31px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11958">{`Website Design & Development`}</p>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[13px] relative shrink-0 w-full" data-node-id="554:11959" data-name="Container:margin">
                  <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8df] border-solid content-stretch flex flex-col items-start p-[12px] relative rounded-[11px] shrink-0 w-full" data-node-id="554:11960" data-name="Container">
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="554:11961" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:11962" data-name="Bold Text">
                        <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#3f574a] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11963">
                          Your Dental Clinic
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:11964" data-name="Text">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#3f574a] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="554:11965">{`Treatments   ·   Contact`}</p>
                      </div>
                      <div className="bg-[#255f45] content-stretch flex flex-col items-start px-[10px] py-[6px] relative rounded-[14px] shrink-0" data-node-id="554:11966" data-name="Text">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[11px] text-[color:var(--color-text-secondary,white)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11967">
                          Book an appointment
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start pt-[10px] relative shrink-0 w-full" data-node-id="554:11968" data-name="Container:margin">
                      <div className="bg-[#e9f2ec] gap-x-[15px] gap-y-[15px] grid grid-cols-[__317px_317px] grid-rows-[_129px] p-[14px] relative rounded-[8px] shrink-0 w-full" data-node-id="554:11969" data-name="Container">
                        <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="554:11970" data-name="Container">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#32674f] text-[9px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11971">
                            YOUR LOCAL DENTAL TEAM
                          </p>
                          <div className="content-stretch flex flex-col items-start pb-[10px] pt-[4px] relative shrink-0 w-full" data-node-id="554:11972" data-name="Heading 4">
                            <p className="[word-break:break-word] font-inter font-bold leading-[26px] not-italic relative shrink-0 text-[24px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] w-[317px]" data-node-id="554:11973">
                              Dental care for a healthier smile.
                            </p>
                          </div>
                          <div className="h-[43px] relative shrink-0 w-full" data-node-id="554:11974" data-name="Container">
                            <div className="absolute bg-[#255f45] h-[26px] left-0 rounded-[14px] top-[-1px] w-[134px]" data-node-id="554:11975" data-name="Text">
                              <p className="[word-break:break-word] absolute font-inter font-normal leading-[normal] left-[10px] not-italic text-[11px] text-[color:var(--color-text-secondary,white)] top-[6px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11976">
                                Book an appointment
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="col-2 h-[129px] justify-self-stretch relative rounded-[6px] row-1 self-start shrink-0" data-node-id="554:11977" data-name="Image - A patient at a dental practice">
                          <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                            <div className="absolute bg-[#d1e5d9] inset-0 rounded-[6px]" />
                            <div className="absolute inset-0 overflow-hidden rounded-[6px]">
                              <img alt="" className="absolute h-[115.64%] left-0 max-w-none top-[-6.88%] w-full" src={imgImageAPatientAtADentalPractice} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="[word-break:break-word] font-inter font-normal h-[24px] leading-[normal] not-italic relative shrink-0 text-[#365743] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] w-full whitespace-nowrap" data-node-id="554:11978" data-name="Container">
                      <p className="absolute left-[70.16px] top-[10px]" data-node-id="554:11979">
                        Treatments
                      </p>
                      <p className="absolute left-[276.48px] top-[10px]" data-node-id="554:11980">
                        Practice information
                      </p>
                      <p className="absolute left-[530.83px] top-[10px]" data-node-id="554:11981">
                        Appointments
                      </p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex gap-[7px] h-[37px] items-start py-[var(--spacing-2,8px)] relative shrink-0 w-[703px]" data-node-id="554:11982" data-name="Container">
                  <div className="bg-[#e7f2ea] content-stretch flex flex-col items-start px-[var(--spacing-2,8px)] py-[4px] relative rounded-[12px] shrink-0" data-node-id="554:11983" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#235e44] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11984">
                      <Icon name="check" className="inline-block h-[1em] w-[1em] align-[-0.14em]" /> Mobile-ready
                    </p>
                  </div>
                  <div className="bg-[#e7f2ea] content-stretch flex flex-col items-start px-[var(--spacing-2,8px)] py-[4px] relative rounded-[12px] shrink-0" data-node-id="554:11985" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#235e44] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11986">
                      <Icon name="check" className="inline-block h-[1em] w-[1em] align-[-0.14em]" /> Treatment pages
                    </p>
                  </div>
                  <div className="bg-[#e7f2ea] content-stretch flex flex-col items-start px-[var(--spacing-2,8px)] py-[4px] relative rounded-[12px] shrink-0" data-node-id="554:11987" data-name="Text">
                    <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#235e44] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11988">
                      <Icon name="check" className="inline-block h-[1em] w-[1em] align-[-0.14em]" /> Appointment inquiries
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="border-[#e5ece7] border-solid border-t content-stretch flex gap-[66px] items-center pt-[48px] relative shrink-0" data-node-id="554:11989" data-name="Section">
            <div className="content-stretch flex gap-[18px] items-start relative shrink-0 w-[428px]" data-node-id="554:11990" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-[28px]" data-node-id="554:11991" data-name="Text">
                <p className="[word-break:break-word] font-inter font-bold leading-[28px] not-italic relative shrink-0 text-[#24694d] text-[14px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11992">
                  04
                </p>
              </div>
              <div className="content-stretch flex flex-[382_0_0] flex-col items-start min-w-px relative" data-node-id="554:11993" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:11994" data-name="Heading 2">
                  <Link href="/services/ai-search-visibility" className="contents"><p className="[word-break:break-word] font-inter font-bold leading-[30px] not-italic relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11995">
                    AI Search Visibility
                  </p></Link>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[11px] relative shrink-0 w-full" data-node-id="554:11996" data-name="Paragraph">
                  <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[17px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] w-[382px]" data-node-id="554:11997">
                    Help patients discover your practice when they ask platforms like ChatGPT , Gemini or Claude for dental recommendations.
                  </p>
                </div>
                <div className="content-stretch flex flex-col h-[43px] items-start pt-[15px] relative shrink-0 w-[382px]" data-node-id="554:11998" data-name="Heading 3">
                  <p className="[word-break:break-word] font-inter font-bold leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:11999">{`What's included`}</p>
                </div>
                <div className="content-stretch flex flex-col items-start pl-[20px] relative shrink-0 w-full" data-node-id="554:12000" data-name="List">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12001" data-name="List Item">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12002" data-name="Container">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12003">
                        AI visibility assessment
                      </p>
                    </div>
                    <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="554:12004" data-name="Text">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12005">
                        •
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12006" data-name="List Item">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12007" data-name="Container">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12008">
                        Content optimization for AI search
                      </p>
                    </div>
                    <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="554:12009" data-name="Text">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12010">
                        •
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12011" data-name="List Item">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12012" data-name="Container">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12013">
                        Practice mention tracking
                      </p>
                    </div>
                    <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="554:12014" data-name="Text">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12015">
                        •
                      </p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col h-[41px] items-start pt-[13px] relative shrink-0 w-[382px]" data-node-id="554:12016" data-name="Paragraph">
                  <Link href="/services/ai-search-visibility" className="[word-break:break-word] block cursor-pointer font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#24694d] text-[15px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12017">
                    <p className="leading-[28px]">Explore service <Icon name="arrowRight" className="inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                  </Link>
                </div>
              </div>
            </div>
            <div className="bg-[#fbfdfb] border border-[#c9dbd1] border-solid content-stretch flex flex-col h-[537px] items-start overflow-clip relative rounded-[14px] shrink-0 w-[755px]" data-node-id="554:12018" data-name="AI Search Visibility browser visual">
              <div className="bg-[#e3eee7] border-[#dce8e0] border-b border-solid content-stretch flex h-[43px] items-center justify-between px-[15px] relative shrink-0 w-full" data-node-id="554:12019" data-name="Container">
                <div className="bg-[#f5faf6] content-stretch flex flex-col items-start px-[13px] py-[5px] relative rounded-[5px] shrink-0" data-node-id="554:12020" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12021">
                    Your practice
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12022" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[17px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="554:12023"><Icon name="minus" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="square" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="x" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                </div>
              </div>
              <div className="bg-[#f5f9f6] border-[#dce8e0] border-b border-solid content-stretch flex gap-[12px] h-[43px] items-center px-[15px] relative shrink-0 w-[753px]" data-node-id="554:12024" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12025" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="554:12026"><Icon name="arrowLeft" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="refresh" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                </div>
                <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8e0] border-solid content-stretch flex flex-[651_0_0] flex-col items-start min-w-px px-[11px] py-[6px] relative rounded-[6px]" data-node-id="554:12027" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#52665b] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12028">
                    yourpractice.co.us
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start pb-[var(--spacing-6,24px)] pt-[20px] px-[25px] relative shrink-0 w-full" data-node-id="554:12029" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12030" data-name="Paragraph">
                  <p className="[word-break:break-word] font-inter font-bold leading-[18px] not-italic relative shrink-0 text-[#247052] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] uppercase whitespace-nowrap" data-node-id="554:12031">
                    AI discovery
                  </p>
                </div>
                <div className="content-stretch flex flex-col h-[40px] items-start pt-[3px] relative shrink-0 w-[703px]" data-node-id="554:12032" data-name="Heading 3">
                  <Link href="/services/ai-search-visibility" className="contents"><p className="[word-break:break-word] font-inter font-bold leading-[37px] not-italic relative shrink-0 text-[31px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12033">
                    AI Search Visibility
                  </p></Link>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[13px] relative shrink-0 w-full" data-node-id="554:12034" data-name="Container:margin">
                  <div className="gap-x-[13px] gap-y-[13px] grid grid-cols-[__392.58px_297.41px] grid-rows-[_240px] relative shrink-0 w-full" data-node-id="554:12035" data-name="Container">
                    <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8df] border-solid col-1 content-stretch flex flex-col items-start justify-self-stretch p-[15px] relative rounded-[11px] row-1 self-stretch shrink-0" data-node-id="554:12036" data-name="Container">
                      <div className="content-stretch flex gap-[var(--spacing-2,8px)] items-center relative shrink-0 w-full" data-node-id="554:12037" data-name="Container">
                        <div className="bg-[#d8eee0] grid grid-cols-[_27px] grid-rows-[_27px] relative rounded-[7px] shrink-0 size-[27px]" data-node-id="554:12038" data-name="Text">
                          <p className="[word-break:break-word] col-1 font-inter font-normal justify-self-center leading-[normal] not-italic relative row-1 self-center shrink-0 text-[#216548] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12039">
                            <Icon name="ai" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12040" data-name="Bold Text">
                          <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[13px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12041">
                            AI assistant
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start pl-[35px] pt-[14px] relative shrink-0 w-full" data-node-id="554:12042" data-name="Container:margin">
                        <div className="bg-[#dff0e4] content-stretch flex flex-col items-start p-[9px] relative rounded-[12px] shrink-0 w-full" data-node-id="554:12043" data-name="Container">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#255640] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12044">
                            Which dental clinic offers implants near me?
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start pt-[12px] relative shrink-0 w-full" data-node-id="554:12045" data-name="Container:margin">
                        <div className="bg-[#f3f7f4] content-stretch flex flex-col items-start p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="554:12046" data-name="Container">
                          <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[13px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12047">
                            Illustrative answer
                          </p>
                          <div className="content-stretch flex flex-col items-start pt-[5px] relative shrink-0 w-full" data-node-id="554:12048" data-name="Paragraph">
                            <p className="[word-break:break-word] font-inter font-normal leading-[17px] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] w-[336.578px]" data-node-id="554:12049">
                              Your Dental Clinic is one option. Its treatment page explains implant consultations and how to book.
                            </p>
                          </div>
                          <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="554:12050" data-name="Container:margin">
                            <div className="bg-[#eaf4ed] content-stretch flex flex-col items-start p-[7px] relative rounded-[7px] shrink-0 w-full" data-node-id="554:12051" data-name="Container">
                              <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[10px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="554:12052"><Icon name="arrow" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" />Your Dental Clinic · Implant treatment page</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8df] border-solid col-2 content-stretch flex flex-col items-start justify-self-stretch p-[15px] relative rounded-[11px] row-1 self-stretch shrink-0" data-node-id="554:12053" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12054" data-name="Heading 4">
                        <p className="[word-break:break-word] font-inter font-bold leading-[22px] not-italic relative shrink-0 text-[16px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12055">
                          Visibility assessment
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-center pt-[9px] relative shrink-0 w-full" data-node-id="554:12056" data-name="Container:margin">
                        <div className="border-[#e6eee8] border-b border-solid content-stretch flex items-center justify-between py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="554:12057" data-name="Container">
                          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12058" data-name="Bold Text">
                            <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#20362b] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12059">
                              ChatGPT
                            </p>
                          </div>
                          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12060" data-name="Text">
                            <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12061">
                              Mentions
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="border-[#e6eee8] border-b border-solid content-stretch flex items-center justify-between py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="554:12062" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12063" data-name="Bold Text">
                          <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#20362b] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12064">
                            Gemini
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12065" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12066">
                            Mentions
                          </p>
                        </div>
                      </div>
                      <div className="border-[#e6eee8] border-b border-solid content-stretch flex items-center justify-between py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="554:12067" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12068" data-name="Bold Text">
                          <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#20362b] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12069">
                            Claude
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12070" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12071">
                            Mentions
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start pt-[12px] relative shrink-0 w-full" data-node-id="554:12072" data-name="Container:margin">
                        <div className="bg-[#eaf4ed] content-stretch flex flex-col items-start px-[10px] py-[9px] relative rounded-[7px] shrink-0 w-full" data-node-id="554:12073" data-name="Container">
                          <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12074">
                            Content signals
                          </p>
                          <div className="content-stretch flex flex-col items-start pt-[2px] relative shrink-0 w-full" data-node-id="554:12075" data-name="Paragraph">
                            <p className="[word-break:break-word] font-inter font-normal leading-[17px] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] w-[245.406px]" data-node-id="554:12076">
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
          <div className="border-[#e5ece7] border-solid border-t content-stretch flex gap-[66px] items-center pt-[48px] relative shrink-0" data-node-id="554:12077" data-name="Section">
            <div className="content-stretch flex gap-[18px] items-start relative shrink-0 w-[428px]" data-node-id="554:12078" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-[28px]" data-node-id="554:12079" data-name="Text">
                <p className="[word-break:break-word] font-inter font-bold leading-[28px] not-italic relative shrink-0 text-[#24694d] text-[14px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12080">
                  05
                </p>
              </div>
              <div className="content-stretch flex flex-[382_0_0] flex-col items-start min-w-px relative" data-node-id="554:12081" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12082" data-name="Heading 2">
                  <p className="[word-break:break-word] font-inter font-bold leading-[30px] not-italic relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12083">{`Local Listings & Visibility`}</p>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[11px] relative shrink-0 w-full" data-node-id="554:12084" data-name="Paragraph">
                  <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[17px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] w-[382px]" data-node-id="554:12085">
                    Keep your practice information accurate and consistent across online directories and local listings.
                  </p>
                </div>
                <div className="content-stretch flex flex-col h-[43px] items-start pt-[15px] relative shrink-0 w-[382px]" data-node-id="554:12086" data-name="Heading 3">
                  <p className="[word-break:break-word] font-inter font-bold leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12087">{`What's included`}</p>
                </div>
                <div className="content-stretch flex flex-col items-start pl-[20px] relative shrink-0 w-full" data-node-id="554:12088" data-name="List">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12089" data-name="List Item">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12090" data-name="Container">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12091">
                        Directory listing updates
                      </p>
                    </div>
                    <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="554:12092" data-name="Text">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12093">
                        •
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12094" data-name="List Item">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12095" data-name="Container">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12096">
                        Contact information checks
                      </p>
                    </div>
                    <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="554:12097" data-name="Text">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12098">
                        •
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12099" data-name="List Item">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12100" data-name="Container">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12101">
                        Local link building
                      </p>
                    </div>
                    <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="554:12102" data-name="Text">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12103">
                        •
                      </p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col h-[41px] items-start pt-[13px] relative shrink-0 w-[382px]" data-node-id="554:12104" data-name="Paragraph">
                  <Link href="/services/local-listings-visibility" className="[word-break:break-word] block cursor-pointer font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#24694d] text-[15px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12105">
                    <p className="leading-[28px]">Explore service <Icon name="arrowRight" className="inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                  </Link>
                </div>
              </div>
            </div>
            <div className="bg-[#fbfdfb] border border-[#c9dbd1] border-solid content-stretch flex flex-col h-[537px] items-start overflow-clip relative rounded-[14px] shrink-0 w-[755px]" data-node-id="554:12106" data-name="Local Listings & Visibility browser visual">
              <div className="bg-[#e3eee7] border-[#dce8e0] border-b border-solid content-stretch flex h-[43px] items-center justify-between px-[15px] relative shrink-0 w-full" data-node-id="554:12107" data-name="Container">
                <div className="bg-[#f5faf6] content-stretch flex flex-col items-start px-[13px] py-[5px] relative rounded-[5px] shrink-0" data-node-id="554:12108" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12109">
                    Your practice
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12110" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[17px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="554:12111"><Icon name="minus" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="square" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="x" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                </div>
              </div>
              <div className="bg-[#f5f9f6] border-[#dce8e0] border-b border-solid content-stretch flex gap-[12px] h-[43px] items-center px-[15px] relative shrink-0 w-[753px]" data-node-id="554:12112" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12113" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="554:12114"><Icon name="arrowLeft" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="refresh" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                </div>
                <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8e0] border-solid content-stretch flex flex-[651_0_0] flex-col items-start min-w-px px-[11px] py-[6px] relative rounded-[6px]" data-node-id="554:12115" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#52665b] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12116">
                    yourpractice.co.us
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start pb-[var(--spacing-6,24px)] pt-[20px] px-[25px] relative shrink-0 w-full" data-node-id="554:12117" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12118" data-name="Paragraph">
                  <p className="[word-break:break-word] font-inter font-bold leading-[18px] not-italic relative shrink-0 text-[#247052] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] uppercase whitespace-nowrap" data-node-id="554:12119">
                    Directory coverage
                  </p>
                </div>
                <div className="content-stretch flex flex-col h-[40px] items-start pt-[3px] relative shrink-0 w-[703px]" data-node-id="554:12120" data-name="Heading 3">
                  <p className="[word-break:break-word] font-inter font-bold leading-[37px] not-italic relative shrink-0 text-[31px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12121">{`Local Listings & Visibility`}</p>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[13px] relative shrink-0 w-full" data-node-id="554:12122" data-name="Container:margin">
                  <div className="gap-x-[13px] gap-y-[13px] grid grid-cols-[__392.58px_297.41px] grid-rows-[_283px] relative shrink-0 w-full" data-node-id="554:12123" data-name="Container">
                    <div className="bg-[#edf5ef] border border-[#dce8df] border-solid col-1 content-stretch flex flex-col items-start justify-self-stretch p-[15px] relative rounded-[11px] row-1 self-stretch shrink-0" data-node-id="554:12124" data-name="Container">
                      <div className="bg-[#d8eee0] grid grid-cols-[_44px] grid-rows-[_44px] relative rounded-[7px] shrink-0 size-[44px]" data-node-id="554:12125" data-name="Text">
                        <p className="[word-break:break-word] col-1 font-inter font-normal justify-self-center leading-[normal] not-italic relative row-1 self-center shrink-0 text-[#216548] text-[25px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12126">
                          ⌂
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col h-[35px] items-start pt-[13px] relative shrink-0 w-[360.578px]" data-node-id="554:12127" data-name="Heading 4">
                        <p className="[word-break:break-word] font-inter font-bold leading-[22px] not-italic relative shrink-0 text-[16px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12128">
                          Your Dental Clinic
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col h-[26px] items-start pt-[9px] relative shrink-0 w-[360.578px]" data-node-id="554:12129" data-name="Paragraph">
                        <p className="[word-break:break-word] font-inter font-normal leading-[17px] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12130">
                          Practice name, address and phone number
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="554:12131" data-name="Container:margin">
                        <div className="bg-[var(--color-action-secondary-hover-bg,white)] content-stretch flex flex-col items-start px-[10px] py-[9px] relative rounded-[7px] shrink-0 w-full" data-node-id="554:12132" data-name="Container">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="554:12133"><Icon name="check" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" />Contact details verified</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start pt-[7px] relative shrink-0 w-full" data-node-id="554:12134" data-name="Container:margin">
                        <div className="bg-[var(--color-action-secondary-hover-bg,white)] content-stretch flex flex-col items-start px-[10px] py-[9px] relative rounded-[7px] shrink-0 w-full" data-node-id="554:12135" data-name="Container">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="554:12136"><Icon name="check" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" />Practice information synced</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8df] border-solid col-2 content-stretch flex flex-col items-start justify-self-stretch p-[15px] relative rounded-[11px] row-1 self-stretch shrink-0" data-node-id="554:12137" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12138" data-name="Heading 4">
                        <p className="[word-break:break-word] font-inter font-bold leading-[22px] not-italic relative shrink-0 text-[16px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12139">
                          Directory listing checks
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-center pt-[9px] relative shrink-0 w-full" data-node-id="554:12140" data-name="Container:margin">
                        <div className="border-[#e6eee8] border-b border-solid content-stretch flex items-center justify-between py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="554:12141" data-name="Container">
                          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12142" data-name="Bold Text">
                            <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#20362b] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12143">
                              Google Maps
                            </p>
                          </div>
                          <div className="bg-[#e7f2ea] content-stretch flex flex-col items-start px-[var(--spacing-2,8px)] py-[4px] relative rounded-[12px] shrink-0" data-node-id="554:12144" data-name="Text">
                            <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#235e44] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12145">
                              Consistent
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="border-[#e6eee8] border-b border-solid content-stretch flex items-center justify-between py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="554:12146" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12147" data-name="Bold Text">
                          <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#20362b] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12148">
                            Apple Maps
                          </p>
                        </div>
                        <div className="bg-[#e7f2ea] content-stretch flex flex-col items-start px-[var(--spacing-2,8px)] py-[4px] relative rounded-[12px] shrink-0" data-node-id="554:12149" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#235e44] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12150">
                            Consistent
                          </p>
                        </div>
                      </div>
                      <div className="border-[#e6eee8] border-b border-solid content-stretch flex items-center justify-between py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="554:12151" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12152" data-name="Bold Text">
                          <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#20362b] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12153">
                            Healthgrades
                          </p>
                        </div>
                        <div className="bg-[#e7f2ea] content-stretch flex flex-col items-start px-[var(--spacing-2,8px)] py-[4px] relative rounded-[12px] shrink-0" data-node-id="554:12154" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#235e44] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12155">
                            Consistent
                          </p>
                        </div>
                      </div>
                      <div className="border-[#e6eee8] border-b border-solid content-stretch flex items-center justify-between py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="554:12156" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12157" data-name="Bold Text">
                          <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#20362b] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12158">
                            Local directory
                          </p>
                        </div>
                        <div className="bg-[#e7f2ea] content-stretch flex flex-col items-start px-[var(--spacing-2,8px)] py-[4px] relative rounded-[12px] shrink-0" data-node-id="554:12159" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#235e44] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12160">
                            Consistent
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start pt-[12px] relative shrink-0 w-full" data-node-id="554:12161" data-name="Container:margin">
                        <div className="bg-[#eaf4ed] content-stretch flex flex-col items-start px-[10px] py-[9px] relative rounded-[7px] shrink-0 w-full" data-node-id="554:12162" data-name="Container">
                          <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12163">
                            Local link building
                          </p>
                          <div className="content-stretch flex flex-col h-[19px] items-start pt-[2px] relative shrink-0 w-[245.406px]" data-node-id="554:12164" data-name="Paragraph">
                            <p className="[word-break:break-word] font-inter font-normal leading-[17px] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12165">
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
          <div className="border-[#e5ece7] border-solid border-t content-stretch flex gap-[66px] items-center pt-[48px] relative shrink-0" data-node-id="554:12166" data-name="Section">
            <div className="content-stretch flex gap-[18px] items-start relative shrink-0 w-[428px]" data-node-id="554:12167" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-[28px]" data-node-id="554:12168" data-name="Text">
                <p className="[word-break:break-word] font-inter font-bold leading-[28px] not-italic relative shrink-0 text-[#24694d] text-[14px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12169">
                  06
                </p>
              </div>
              <div className="content-stretch flex flex-[382_0_0] flex-col items-start min-w-px relative" data-node-id="554:12170" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12171" data-name="Heading 2">
                  <Link href="/services/social-media-management" className="contents"><p className="[word-break:break-word] font-inter font-bold leading-[30px] not-italic relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12172">
                    Social Media Management
                  </p></Link>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[11px] relative shrink-0 w-full" data-node-id="554:12173" data-name="Paragraph">
                  <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[17px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] w-[382px]" data-node-id="554:12174">
                    Give patients a chance to get to know your team, your treatments and your practice before their first visit.
                  </p>
                </div>
                <div className="content-stretch flex flex-col h-[43px] items-start pt-[15px] relative shrink-0 w-[382px]" data-node-id="554:12175" data-name="Heading 3">
                  <p className="[word-break:break-word] font-inter font-bold leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12176">{`What's included`}</p>
                </div>
                <div className="content-stretch flex flex-col items-start pl-[20px] relative shrink-0 w-full" data-node-id="554:12177" data-name="List">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12178" data-name="List Item">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12179" data-name="Container">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12180">
                        Content planning and creation
                      </p>
                    </div>
                    <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="554:12181" data-name="Text">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12182">
                        •
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12183" data-name="List Item">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12184" data-name="Container">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12185">
                        Social media posts and videos
                      </p>
                    </div>
                    <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="554:12186" data-name="Text">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12187">
                        •
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12188" data-name="List Item">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12189" data-name="Container">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12190">
                        Content approval and publishing
                      </p>
                    </div>
                    <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="554:12191" data-name="Text">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12192">
                        •
                      </p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col h-[41px] items-start pt-[13px] relative shrink-0 w-[382px]" data-node-id="554:12193" data-name="Paragraph">
                  <Link href="/services/social-media-management" className="[word-break:break-word] block cursor-pointer font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#24694d] text-[15px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12194">
                    <p className="leading-[28px]">Explore service <Icon name="arrowRight" className="inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                  </Link>
                </div>
              </div>
            </div>
            <div className="bg-[#fbfdfb] border border-[#c9dbd1] border-solid content-stretch flex flex-col h-[537px] items-start overflow-clip relative rounded-[14px] shrink-0 w-[755px]" data-node-id="554:12195" data-name="Social Media Management browser visual">
              <div className="bg-[#e3eee7] border-[#dce8e0] border-b border-solid content-stretch flex h-[43px] items-center justify-between px-[15px] relative shrink-0 w-full" data-node-id="554:12196" data-name="Container">
                <div className="bg-[#f5faf6] content-stretch flex flex-col items-start px-[13px] py-[5px] relative rounded-[5px] shrink-0" data-node-id="554:12197" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12198">
                    Your practice
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12199" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[17px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="554:12200"><Icon name="minus" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="square" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="x" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                </div>
              </div>
              <div className="bg-[#f5f9f6] border-[#dce8e0] border-b border-solid content-stretch flex gap-[12px] h-[43px] items-center px-[15px] relative shrink-0 w-[753px]" data-node-id="554:12201" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12202" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="554:12203"><Icon name="arrowLeft" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="refresh" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                </div>
                <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8e0] border-solid content-stretch flex flex-[651_0_0] flex-col items-start min-w-px px-[11px] py-[6px] relative rounded-[6px]" data-node-id="554:12204" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#52665b] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12205">
                    yourpractice.co.us
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start pb-[var(--spacing-6,24px)] pt-[20px] px-[25px] relative shrink-0 w-full" data-node-id="554:12206" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12207" data-name="Paragraph">
                  <p className="[word-break:break-word] font-inter font-bold leading-[18px] not-italic relative shrink-0 text-[#247052] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] uppercase whitespace-nowrap" data-node-id="554:12208">
                    Social content
                  </p>
                </div>
                <div className="content-stretch flex flex-col h-[40px] items-start pt-[3px] relative shrink-0 w-[703px]" data-node-id="554:12209" data-name="Heading 3">
                  <Link href="/services/social-media-management" className="contents"><p className="[word-break:break-word] font-inter font-bold leading-[37px] not-italic relative shrink-0 text-[31px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12210">
                    Social Media Management
                  </p></Link>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[13px] relative shrink-0 w-full" data-node-id="554:12211" data-name="Container:margin">
                  <div className="gap-x-[13px] gap-y-[13px] grid grid-cols-[__404.88px_285.11px] grid-rows-[_224px] relative shrink-0 w-full" data-node-id="554:12212" data-name="Container">
                    <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8df] border-solid col-1 content-stretch flex flex-col items-start justify-self-stretch p-[15px] relative rounded-[11px] row-1 self-stretch shrink-0" data-node-id="554:12213" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12214" data-name="Heading 4">
                        <p className="[word-break:break-word] font-inter font-bold leading-[22px] not-italic relative shrink-0 text-[16px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12215">
                          Monthly content plan
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-start pt-[12px] relative shrink-0 w-full" data-node-id="554:12216" data-name="Container:margin">
                        <div className="gap-x-[7px] gap-y-[7px] grid grid-cols-[___119.62px_119.62px_119.62px] grid-rows-[_113px] relative shrink-0 w-full" data-node-id="554:12217" data-name="Container">
                          <div className="col-1 content-stretch flex flex-col h-[113px] items-start justify-end justify-self-stretch p-[var(--spacing-2,8px)] relative rounded-[7px] row-1 self-start shrink-0" data-node-id="554:12218" data-name="Container">
                            <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[7px]">
                              <div className="absolute bg-[#bfd6c8] inset-0 rounded-[7px]" />
                              <img alt="" className="absolute max-w-none object-cover rounded-[7px] size-full" src={imgContainer2} />
                            </div>
                            <div className="bg-[#f9fcf9] content-stretch flex flex-col items-start p-[4px] relative rounded-[3px] shrink-0 w-full" data-node-id="554:12219" data-name="Bold Text">
                              <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#1c3829] text-[12px] text-center tracking-[var(--static\/display-medium\/tracking,0px)] w-[94px]" data-node-id="554:12220">
                                Meet the team
                              </p>
                            </div>
                          </div>
                          <div className="bg-[#eff4e9] col-2 content-stretch flex flex-col gap-[3px] h-[113px] items-start justify-end justify-self-stretch p-[var(--spacing-2,8px)] relative rounded-[7px] row-1 self-start shrink-0" data-node-id="554:12221" data-name="Container">
                            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12222" data-name="Text">
                              <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#1c3829] text-[9px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12223">
                                VIDEO
                              </p>
                            </div>
                            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12224" data-name="Bold Text">
                              <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#1c3829] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] w-[103.625px]" data-node-id="554:12225">
                                Dental cleaning FAQ
                              </p>
                            </div>
                          </div>
                          <div className="bg-[#dbece0] col-3 content-stretch flex flex-col gap-[3px] h-[113px] items-start justify-end justify-self-stretch p-[var(--spacing-2,8px)] relative rounded-[7px] row-1 self-start shrink-0" data-node-id="554:12226" data-name="Container">
                            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12227" data-name="Text">
                              <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#1c3829] text-[9px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12228">
                                POST
                              </p>
                            </div>
                            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12229" data-name="Bold Text">
                              <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#1c3829] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] w-[103.625px]" data-node-id="554:12230">
                                Make time for your check-up
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start pt-[12px] relative shrink-0 w-full" data-node-id="554:12231" data-name="Container:margin">
                        <div className="bg-[#eaf4ed] content-stretch flex flex-col items-start px-[10px] py-[9px] relative rounded-[7px] shrink-0 w-full" data-node-id="554:12232" data-name="Container">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="554:12233"><Icon name="check" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" />Content calendar ready for review</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8df] border-solid col-2 content-stretch flex flex-col items-start justify-self-stretch p-[15px] relative rounded-[11px] row-1 self-stretch shrink-0" data-node-id="554:12234" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12235" data-name="Heading 4">
                        <p className="[word-break:break-word] font-inter font-bold leading-[22px] not-italic relative shrink-0 text-[16px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12236">
                          Publishing schedule
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-center pt-[9px] relative shrink-0 w-full" data-node-id="554:12237" data-name="Container:margin">
                        <div className="border-[#e6eee8] border-b border-solid content-stretch flex items-center justify-between py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="554:12238" data-name="Container">
                          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12239" data-name="Bold Text">
                            <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#20362b] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12240">
                              Practice introduction
                            </p>
                          </div>
                          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12241" data-name="Text">
                            <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12242">
                              Post
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="border-[#e6eee8] border-b border-solid content-stretch flex items-center justify-between py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="554:12243" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12244" data-name="Bold Text">
                          <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#20362b] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12245">
                            Treatment information
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12246" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12247">
                            Video
                          </p>
                        </div>
                      </div>
                      <div className="border-[#e6eee8] border-b border-solid content-stretch flex items-center justify-between py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="554:12248" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12249" data-name="Bold Text">
                          <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#20362b] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12250">
                            Booking reminder
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12251" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12252">
                            Post
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start pt-[12px] relative shrink-0 w-full" data-node-id="554:12253" data-name="Container:margin">
                        <div className="bg-[#eaf4ed] content-stretch flex flex-col items-start px-[10px] py-[9px] relative rounded-[7px] shrink-0 w-full" data-node-id="554:12254" data-name="Container">
                          <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12255">
                            Approval flow
                          </p>
                          <div className="content-stretch flex flex-col h-[19px] items-start pt-[2px] relative shrink-0 w-[233.109px]" data-node-id="554:12256" data-name="Paragraph">
                            <p className="[word-break:break-word] font-inter font-normal leading-[17px] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12257">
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
          <div className="border-[#e5ece7] border-solid border-t content-stretch flex gap-[66px] items-center pt-[48px] relative shrink-0" data-node-id="554:12258" data-name="Section">
            <div className="content-stretch flex gap-[18px] items-start relative shrink-0 w-[428px]" data-node-id="554:12259" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-[28px]" data-node-id="554:12260" data-name="Text">
                <p className="[word-break:break-word] font-inter font-bold leading-[28px] not-italic relative shrink-0 text-[#24694d] text-[14px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12261">
                  07
                </p>
              </div>
              <div className="content-stretch flex flex-[382_0_0] flex-col items-start min-w-px relative" data-node-id="554:12262" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12263" data-name="Heading 2">
                  <Link href="/services/monthly-performance-reports" className="[word-break:break-word] block cursor-pointer font-inter font-bold leading-[0] not-italic relative shrink-0 text-[25px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12264">
                    <p className="leading-[30px]">Monthly Performance Reports</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[11px] relative shrink-0 w-full" data-node-id="554:12265" data-name="Paragraph">
                  <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[17px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] w-[382px]" data-node-id="554:12266">
                    See how your practice is performing online, what’s improving and where there’s room to grow.
                  </p>
                </div>
                <div className="content-stretch flex flex-col h-[43px] items-start pt-[15px] relative shrink-0 w-[382px]" data-node-id="554:12267" data-name="Heading 3">
                  <p className="[word-break:break-word] font-inter font-bold leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12268">{`What's included`}</p>
                </div>
                <div className="content-stretch flex flex-col items-start pl-[20px] relative shrink-0 w-full" data-node-id="554:12269" data-name="List">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12270" data-name="List Item">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12271" data-name="Container">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12272">
                        Google Search and Maps rankings
                      </p>
                    </div>
                    <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="554:12273" data-name="Text">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12274">
                        •
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12275" data-name="List Item">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12276" data-name="Container">
                      <Link href="/services/ai-search-visibility" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12277">
                        <p className="leading-[28px]">AI visibility and competitor insights</p>
                      </Link>
                    </div>
                    <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="554:12278" data-name="Text">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12279">
                        •
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12280" data-name="List Item">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12281" data-name="Container">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12282">
                        Website and social media performance
                      </p>
                    </div>
                    <div className="absolute content-stretch flex h-[28px] items-center justify-end left-[-21px] top-0 w-[15px]" data-node-id="554:12283" data-name="Text">
                      <p className="[word-break:break-word] font-inter font-normal leading-[28px] not-italic relative shrink-0 text-[15px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12284">
                        •
                      </p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col h-[41px] items-start pt-[13px] relative shrink-0 w-[382px]" data-node-id="554:12285" data-name="Paragraph">
                  <Link href="/services/monthly-performance-reports" className="[word-break:break-word] block cursor-pointer font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#24694d] text-[15px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12286">
                    <p className="leading-[28px]">Explore service <Icon name="arrowRight" className="inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                  </Link>
                </div>
              </div>
            </div>
            <div className="bg-[#fbfdfb] border border-[#c9dbd1] border-solid content-stretch flex flex-col h-[537px] items-start overflow-clip relative rounded-[14px] shrink-0 w-[755px]" data-node-id="554:12287" data-name="Monthly Performance Reports browser visual">
              <div className="bg-[#e3eee7] border-[#dce8e0] border-b border-solid content-stretch flex h-[43px] items-center justify-between px-[15px] relative shrink-0 w-full" data-node-id="554:12288" data-name="Container">
                <div className="bg-[#f5faf6] content-stretch flex flex-col items-start px-[13px] py-[5px] relative rounded-[5px] shrink-0" data-node-id="554:12289" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12290">
                    Your practice
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12291" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[17px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="554:12292"><Icon name="minus" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="square" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="x" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                </div>
              </div>
              <div className="bg-[#f5f9f6] border-[#dce8e0] border-b border-solid content-stretch flex gap-[12px] h-[43px] items-center px-[15px] relative shrink-0 w-[753px]" data-node-id="554:12293" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12294" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#31473c] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-pre" data-node-id="554:12295"><Icon name="arrowLeft" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /><Icon name="refresh" className="mr-[0.5em] inline-block h-[1em] w-[1em] align-[-0.14em]" /></p>
                </div>
                <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8e0] border-solid content-stretch flex flex-[651_0_0] flex-col items-start min-w-px px-[11px] py-[6px] relative rounded-[6px]" data-node-id="554:12296" data-name="Text">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#52665b] text-[13px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12297">
                    yourpractice.co.us
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start pb-[var(--spacing-6,24px)] pt-[20px] px-[25px] relative shrink-0 w-full" data-node-id="554:12298" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12299" data-name="Paragraph">
                  <Link href="/services/monthly-performance-reports" className="[word-break:break-word] block cursor-pointer font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#247052] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] uppercase whitespace-nowrap" data-node-id="554:12300">
                    <p className="leading-[18px]">Monthly reporting</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col h-[40px] items-start pt-[3px] relative shrink-0 w-[703px]" data-node-id="554:12301" data-name="Heading 3">
                  <Link href="/services/monthly-performance-reports" className="[word-break:break-word] block cursor-pointer font-inter font-bold leading-[0] not-italic relative shrink-0 text-[31px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12302">
                    <p className="leading-[37px]">Monthly Performance Reports</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[13px] relative shrink-0 w-full" data-node-id="554:12303" data-name="Container:margin">
                  <div className="gap-x-[10px] gap-y-[10px] grid grid-cols-[___227.66px_227.67px_227.67px] grid-rows-[_60px] relative shrink-0 w-full" data-node-id="554:12304" data-name="Container">
                    <div className="bg-[#e9f4ed] col-1 content-stretch flex flex-col gap-[3px] items-start justify-self-stretch px-[11px] py-[9px] relative rounded-[7px] row-1 self-stretch shrink-0" data-node-id="554:12305" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12306" data-name="Text">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#326047] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12307">
                          Google Search
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12308" data-name="Bold Text">
                        <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#174a34] text-[0px] whitespace-nowrap" data-node-id="554:12309">
                          <span className="leading-[normal] text-[21px]">{`7 `}</span>
                          <span className="font-inter font-normal leading-[normal] text-[10px]">rank</span>
                        </p>
                      </div>
                    </div>
                    <div className="bg-[#e9f4ed] col-2 content-stretch flex flex-col gap-[3px] items-start justify-self-stretch px-[11px] py-[9px] relative rounded-[7px] row-1 self-stretch shrink-0" data-node-id="554:12310" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12311" data-name="Text">
                        <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#326047] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12312">
                          Google Maps
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12313" data-name="Bold Text">
                        <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#174a34] text-[0px] whitespace-nowrap" data-node-id="554:12314">
                          <span className="leading-[normal] text-[21px]">{`3 `}</span>
                          <span className="font-inter font-normal leading-[normal] text-[10px]">rank</span>
                        </p>
                      </div>
                    </div>
                    <div className="bg-[#e9f4ed] col-3 content-stretch flex flex-col gap-[3px] items-start justify-self-stretch px-[11px] py-[9px] relative rounded-[7px] row-1 self-stretch shrink-0" data-node-id="554:12315" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12316" data-name="Text">
                        <Link href="/services/ai-search-visibility" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#326047] text-[11px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12317">
                          <p className="leading-[normal]">AI visibility</p>
                        </Link>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12318" data-name="Bold Text">
                        <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#174a34] text-[0px] whitespace-nowrap" data-node-id="554:12319">
                          <span className="leading-[normal] text-[21px]">{`12 `}</span>
                          <span className="font-inter font-normal leading-[normal] text-[10px]">mentions</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[10px] relative shrink-0 w-full" data-node-id="554:12320" data-name="Container:margin">
                  <div className="gap-x-[13px] gap-y-[13px] grid grid-cols-[__392.58px_297.41px] grid-rows-[_168px] relative shrink-0 w-full" data-node-id="554:12321" data-name="Container">
                    <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8df] border-solid col-1 content-stretch flex flex-col items-start justify-self-stretch px-[13px] py-[11px] relative rounded-[11px] row-1 self-stretch shrink-0" data-node-id="554:12322" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12323" data-name="Heading 4">
                        <p className="[word-break:break-word] font-inter font-bold leading-[22px] not-italic relative shrink-0 text-[16px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12324">
                          Visibility over time
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-start pt-[2px] relative shrink-0 w-full" data-node-id="554:12325" data-name="Container:margin">
                        <div className="border-[#c9dfd1] border-b border-solid content-stretch flex h-[91px] items-end px-[7px] relative shrink-0 w-full" data-node-id="554:12326" data-name="Container">
                          <div className="bg-[#68a889] h-[25.188px] relative rounded-tl-[4px] rounded-tr-[4px] shrink-0 w-[35.047px]" data-node-id="554:12327" data-name="Italic Text" />
                          <div className="bg-[#9fc6af] h-[34.188px] relative rounded-tl-[4px] rounded-tr-[4px] shrink-0 w-[35.047px]" data-node-id="554:12328" data-name="Italic Text" />
                          <div className="bg-[#68a889] h-[40.5px] relative rounded-tl-[4px] rounded-tr-[4px] shrink-0 w-[35.047px]" data-node-id="554:12329" data-name="Italic Text" />
                          <div className="bg-[#9fc6af] h-[52.188px] relative rounded-tl-[4px] rounded-tr-[4px] shrink-0 w-[35.047px]" data-node-id="554:12330" data-name="Italic Text" />
                          <div className="bg-[#68a889] h-[61.188px] relative rounded-tl-[4px] rounded-tr-[4px] shrink-0 w-[35.047px]" data-node-id="554:12331" data-name="Italic Text" />
                          <div className="bg-[#9fc6af] h-[73.797px] relative rounded-tl-[4px] rounded-tr-[4px] shrink-0 w-[35.047px]" data-node-id="554:12332" data-name="Italic Text" />
                        </div>
                      </div>
                      <div className="content-stretch flex items-start justify-between pt-[5px] relative shrink-0 w-full" data-node-id="554:12333" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12334" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#52665b] text-[9px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12335">
                            Month 1
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12336" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#52665b] text-[9px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12337">
                            Month 2
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12338" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#52665b] text-[9px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12339">
                            Month 3
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dce8df] border-solid col-2 content-stretch flex flex-col items-start justify-self-stretch px-[13px] py-[11px] relative rounded-[11px] row-1 self-stretch shrink-0" data-node-id="554:12340" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12341" data-name="Heading 4">
                        <p className="[word-break:break-word] font-inter font-bold leading-[22px] not-italic relative shrink-0 text-[16px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12342">
                          Performance overview
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-center pt-[2px] relative shrink-0 w-full" data-node-id="554:12343" data-name="Container:margin">
                        <div className="border-[#e6eee8] border-b border-solid content-stretch flex items-center justify-between py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="554:12344" data-name="Container">
                          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12345" data-name="Bold Text">
                            <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#20362b] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12346">
                              Website
                            </p>
                          </div>
                          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12347" data-name="Text">
                            <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12348">
                              Traffic
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="border-[#e6eee8] border-b border-solid content-stretch flex items-center justify-between py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="554:12349" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12350" data-name="Bold Text">
                          <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#20362b] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12351">
                            Social media
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12352" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12353">
                            Engagement
                          </p>
                        </div>
                      </div>
                      <div className="border-[#e6eee8] border-b border-solid content-stretch flex items-center justify-between py-[var(--spacing-2,8px)] relative shrink-0 w-full" data-node-id="554:12354" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12355" data-name="Bold Text">
                          <p className="[word-break:break-word] font-inter font-bold leading-[normal] not-italic relative shrink-0 text-[#20362b] text-[12px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12356">
                            Competitors
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12357" data-name="Text">
                          <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12358">
                            Insights
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col h-[24px] items-start pt-[7px] relative shrink-0 w-[269.406px]" data-node-id="554:12359" data-name="Paragraph">
                        <p className="[word-break:break-word] font-inter font-normal leading-[17px] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12360">
                          Illustrative data
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div></div>
      <div className="relative w-full shrink-0 mb-[-1px] shrink-0" style={{
      backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1441 1591' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(-20.5 91.78 78.467 49.322 639 448.8)'><stop stop-color='rgba(51,120,92,1)' offset='0.02'/><stop stop-color='rgba(87,147,111,1)' offset='0.43'/><stop stop-color='rgba(119,180,164,1)' offset='0.77'/><stop stop-color='rgba(158,199,188,1)' offset='0.88002'/><stop stop-color='rgba(196,217,212,1)' offset='0.99003'/></radialGradient></defs></svg>\")"
    }}><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col items-start" data-node-id="554:12361">
        <div className="content-stretch flex gap-[90px] h-[645px] items-center pb-[78px] pt-[74px] px-[76px] relative shrink-0" data-node-id="554:12362" data-name="Main Content (Hyclinics · A real marketing team)">
          <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="554:12363" data-name="Header">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12364" data-name="Paragraph">
              <p className="[word-break:break-word] font-inter font-bold leading-[16px] not-italic relative shrink-0 text-[24px] text-[color:var(--hyclinics-sage,#c1d5cc)] tracking-[1.54px] uppercase whitespace-nowrap" data-node-id="554:12365">
                WHY IT WORKS
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start max-w-[478px] relative shrink-0 w-full" data-node-id="554:12366" data-name="Heading 1">
              <p className="[word-break:break-word] font-manrope font-medium leading-[50px] relative shrink-0 text-[42px] text-white w-[478px]" data-node-id="554:12367">
                Deep-tech AI. Real marketing expertise. Your approval.
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start max-w-[410px] relative shrink-0 w-full" data-node-id="554:12368" data-name="Paragraph">
              <p className="[word-break:break-word] font-inter font-normal leading-[26px] not-italic relative shrink-0 text-[19px] text-[color:var(--chalk,#f0f3ef)] tracking-[var(--static\/display-medium\/tracking,0px)] w-[456px]" data-node-id="554:12369">
                Our AI does the heavy lifting. Our marketing experts shape it into work that sounds like your practice. You give the final go-ahead.
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[var(--spacing-2,8px)] relative shrink-0" data-node-id="554:12370" data-name="Image (A dental professional with a patient in a clinic.):margin">
              <div className="border border-[#d8e7df] border-solid h-[232px] relative rounded-[15px] shrink-0 w-[456px]" data-node-id="554:12371" data-name="Image (A dental professional with a patient in a clinic.)">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[15px] size-full" src={imgImageADentalProfessionalWithAPatientInAClinic} />
              </div>
            </div>
          </div>
          <div className="border-l border-solid border-white content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-[721px]" data-node-id="554:12372" data-name="Numbered List - Monthly marketing process">
            <div className="content-stretch flex flex-col items-start pl-[25px] relative shrink-0 w-full" data-node-id="554:12373" data-name="List Item:margin">
              <div className="border-[#dde6e0] border-b border-solid content-stretch flex gap-[30px] items-start min-h-[100px] pb-[27px] pt-[10px] relative shrink-0 w-full" data-node-id="554:12374" data-name="List Item">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-[105px]" data-node-id="554:12375" data-name="Text">
                  <p className="[word-break:break-word] bg-clip-text bg-gradient-to-b font-inter font-bold from-[var(--white,white)] leading-[55px] not-italic relative shrink-0 text-[55px] text-[transparent] to-[#77b4a3] tracking-[-3.85px] whitespace-nowrap" data-node-id="554:12376">
                    01
                  </p>
                </div>
                <div className="content-stretch flex flex-col gap-[7px] items-start pt-[2px] relative shrink-0" data-node-id="554:12377" data-name="Container">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12378" data-name="Heading 2">
                    <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-white,white)] tracking-[-0.75px] whitespace-nowrap" data-node-id="554:12379">
                      The brief
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12380" data-name="Paragraph">
                    <p className="[word-break:break-word] font-inter font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--chalk,#f0f3ef)] tracking-[var(--static\/display-medium\/tracking,0px)] w-[318px]" data-node-id="554:12381">
                      We learn about your practice, your goals and how you show up online today.
                    </p>
                  </div>
                </div>
                <div className="absolute bg-[var(--white,white)] left-[-30px] rounded-[4.5px] size-[9px] top-[23px]" data-node-id="554:12382" data-name="Text" />
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start pl-[25px] relative shrink-0 w-full" data-node-id="554:12383" data-name="List Item:margin">
              <div className="border-[#dde6e0] border-b border-solid content-stretch flex gap-[30px] items-start min-h-[114px] pb-[27px] pt-[var(--spacing-6,24px)] relative shrink-0 w-full" data-node-id="554:12384" data-name="List Item">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-[105px]" data-node-id="554:12385" data-name="Text">
                  <p className="[word-break:break-word] bg-clip-text bg-gradient-to-b font-inter font-bold from-[var(--white,white)] leading-[55px] not-italic relative shrink-0 text-[55px] text-[transparent] to-[#77b4a3] tracking-[-3.85px] whitespace-nowrap" data-node-id="554:12386">
                    02
                  </p>
                </div>
                <div className="content-stretch flex flex-col gap-[7px] items-start pt-[2px] relative shrink-0" data-node-id="554:12387" data-name="Container">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12388" data-name="Heading 2">
                    <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-white,white)] tracking-[-0.75px] whitespace-nowrap" data-node-id="554:12389">
                      The plan
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-[318px]" data-node-id="554:12390" data-name="Paragraph">
                    <p className="[word-break:break-word] font-inter font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--chalk,#f0f3ef)] tracking-[var(--static\/display-medium\/tracking,0px)] w-[318px]" data-node-id="554:12391">
                      Our AI and marketing team build a strategy around your services, patients and growth goals.
                    </p>
                  </div>
                </div>
                <div className="absolute bg-[var(--white,white)] left-[-30px] rounded-[4.5px] size-[9px] top-[37px]" data-node-id="554:12392" data-name="Text" />
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start pl-[25px] relative shrink-0 w-full" data-node-id="554:12393" data-name="List Item:margin">
              <div className="border-[#dde6e0] border-b border-solid content-stretch flex gap-[30px] items-start min-h-[114px] pb-[27px] pt-[var(--spacing-6,24px)] relative shrink-0 w-full" data-node-id="554:12394" data-name="List Item">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-[105px]" data-node-id="554:12395" data-name="Text">
                  <p className="[word-break:break-word] bg-clip-text bg-gradient-to-b font-inter font-bold from-[16.364%] from-[var(--white,white)] leading-[55px] not-italic relative shrink-0 text-[55px] text-[transparent] to-[#77b4a3] to-[88.182%] tracking-[-3.85px] whitespace-nowrap" data-node-id="554:12396">
                    03
                  </p>
                </div>
                <div className="content-stretch flex flex-col gap-[7px] items-start pt-[2px] relative shrink-0" data-node-id="554:12397" data-name="Container">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12398" data-name="Heading 2">
                    <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-white,white)] tracking-[-0.75px] whitespace-nowrap" data-node-id="554:12399">
                      The check
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12400" data-name="Paragraph">
                    <p className="[word-break:break-word] font-inter font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--chalk,#f0f3ef)] tracking-[var(--static\/display-medium\/tracking,0px)] w-[318px]" data-node-id="554:12401">
                      Our experts refine every piece of content and every campaign.
                    </p>
                  </div>
                </div>
                <div className="absolute bg-[var(--white,white)] left-[-30px] rounded-[4.5px] size-[9px] top-[37px]" data-node-id="554:12402" data-name="Text" />
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start pl-[25px] relative shrink-0 w-full" data-node-id="554:12403" data-name="List Item:margin">
              <div className="content-stretch flex gap-[30px] items-start min-h-[100px] pb-[10px] pt-[var(--spacing-6,24px)] relative shrink-0 w-full" data-node-id="554:12404" data-name="List Item">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-[105px]" data-node-id="554:12405" data-name="Text">
                  <p className="[word-break:break-word] bg-clip-text bg-gradient-to-b font-inter font-bold from-[var(--white,white)] leading-[55px] not-italic relative shrink-0 text-[55px] text-[transparent] to-[#77b4a3] tracking-[-3.85px] whitespace-nowrap" data-node-id="554:12406">
                    04
                  </p>
                </div>
                <div className="content-stretch flex flex-col gap-[7px] items-start pt-[2px] relative shrink-0" data-node-id="554:12407" data-name="Container">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12408" data-name="Heading 2">
                    <p className="[word-break:break-word] font-manrope font-medium leading-[31px] relative shrink-0 text-[25px] text-[color:var(--hyclinics-white,white)] tracking-[-0.75px] whitespace-nowrap" data-node-id="554:12409">
                      Your call
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12410" data-name="Paragraph">
                    <p className="[word-break:break-word] font-inter font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--chalk,#f0f3ef)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12411">
                      You approve, it publishes.
                    </p>
                  </div>
                </div>
                <div className="absolute bg-[var(--white,white)] left-[-30px] rounded-[4.5px] size-[9px] top-[37px]" data-node-id="554:12412" data-name="Text" />
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[26px] h-[946px] items-start pb-[74px] pt-[62px] px-[80px] relative shrink-0 w-full" data-node-id="554:12413" data-name="Main Content (Hyclinics · Why Practices Choose Us)">
          <div className="content-stretch flex flex-col gap-[26px] items-start relative shrink-0 w-full" data-node-id="554:12414" data-name="Header">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12415" data-name="Paragraph">
              <p className="[word-break:break-word] font-inter font-bold leading-[16px] not-italic relative shrink-0 text-[24px] text-[color:var(--sage,#c1d5cc)] tracking-[1.54px] uppercase whitespace-nowrap" data-node-id="554:12416">
                The Hyclinics difference
              </p>
            </div>
            <div className="content-stretch flex flex-col h-[69px] items-start pt-[10px] relative shrink-0 w-[1280px]" data-node-id="554:12417" data-name="Heading 1">
              <p className="[word-break:break-word] font-manrope font-medium leading-[50px] relative shrink-0 text-[42px] text-[color:var(--color-text-primary,white)] whitespace-nowrap" data-node-id="554:12418">
                Why practices choose HyClinics.
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[15px] relative shrink-0 w-full" data-node-id="554:12419" data-name="Paragraph:margin">
              <p className="[word-break:break-word] font-inter font-normal leading-[26px] not-italic relative shrink-0 text-[19px] text-[color:var(--chalk,#f0f3ef)] tracking-[var(--static\/display-medium\/tracking,0px)] w-[1220px]" data-node-id="554:12420">
                From the treatments you offer to the people behind them, we make your online presence shine through and feel unmistakably yours.
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start pt-[35px] relative shrink-0 w-full" data-node-id="554:12421" data-name="Container:margin">
            <div className="border border-[#d8e7df] border-solid content-stretch flex flex-col h-[606px] items-start overflow-clip relative rounded-[22px] shrink-0 w-[1279px]" data-node-id="554:12422" data-name="Container">
              <div className="grid grid-cols-[____472.86px_268.38px_268.38px_268.39px] grid-rows-[__________73px_59px_59px_59px_59px_59px_59px_59px_59px_59px] h-[604px] min-w-[670px] relative shrink-0 w-full" data-node-id="554:12423" data-name="Table">
                <div className="bg-[#f9fbf9] border-[#e4ebe6] border-b border-solid col-1 content-stretch flex flex-col h-[73px] items-start justify-center pl-[28px] pr-[var(--spacing-4,16px)] py-[10px] relative row-1 shrink-0 w-[472.859px]" data-node-id="554:12424" data-name="Header Cell">
                  <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--slate,#455a50)] tracking-[1.08px] uppercase whitespace-nowrap" data-node-id="554:12425">
                    What’s included
                  </p>
                </div>
                <div className="bg-[#97c3b8] border-[#dbe9df] border-b border-solid col-2 content-stretch flex flex-col h-[73px] items-center justify-center px-[var(--spacing-4,16px)] py-[10px] relative row-1 shrink-0 w-[268.375px]" data-node-id="554:12426" data-name="Header Cell">
                  <p className="[word-break:break-word] font-manrope font-medium leading-[normal] relative shrink-0 text-[#17583e] text-[23px] text-center tracking-[-0.92px] whitespace-nowrap" data-node-id="554:12427">
                    Hyclinics
                  </p>
                </div>
                <div className="bg-[#f9fbf9] border-[#e4ebe6] border-b border-solid col-3 content-stretch flex flex-col h-[73px] items-center justify-center px-[var(--spacing-4,16px)] py-[10px] relative row-1 shrink-0 w-[268.375px]" data-node-id="554:12428" data-name="Header Cell">
                  <p className="[word-break:break-word] font-manrope font-medium leading-[normal] relative shrink-0 text-[18px] text-[color:var(--slate,#455a50)] text-center tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12429">
                    Marketing Agencies
                  </p>
                </div>
                <div className="bg-[#f9fbf9] border-[#e4ebe6] border-b border-solid col-4 content-stretch flex flex-col h-[73px] items-center justify-center px-[var(--spacing-4,16px)] py-[10px] relative row-1 shrink-0 w-[268.391px]" data-node-id="554:12430" data-name="Header Cell">
                  <p className="[word-break:break-word] font-manrope font-medium leading-[normal] relative shrink-0 text-[18px] text-[color:var(--slate,#455a50)] text-center tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12431">
                    Software Tools
                  </p>
                </div>
                <div className="bg-white border-[#e4ebe6] border-b border-solid col-1 content-stretch flex flex-col h-[59px] items-start justify-center pl-[28px] pr-[var(--spacing-4,16px)] py-[10px] relative row-2 shrink-0 w-[472.859px]" data-node-id="554:12432" data-name="Header Cell">
                  <p className="[word-break:break-word] font-inter font-normal leading-[22px] not-italic relative shrink-0 text-[16px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12433">
                    Google Maps and Search Optimization
                  </p>
                </div>
                <div className="bg-[#cbe3dd] border-[#dbe9df] border-b border-solid col-2 content-stretch flex flex-col h-[59px] items-center justify-center px-[var(--spacing-4,16px)] py-[10px] relative row-2 shrink-0 w-[268.375px]" data-node-id="554:12434" data-name="Table Cell">
                  <div className="bg-white content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" data-node-id="554:12435" data-name="Image - Included">
                    <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] text-center tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12436">
                      <Icon name="check" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                    </p>
                  </div>
                </div>
                <div className="bg-white border-[#e4ebe6] border-b border-solid col-3 content-stretch flex flex-col h-[59px] items-center justify-center px-[var(--spacing-4,16px)] py-[10px] relative row-2 shrink-0 w-[268.375px]" data-node-id="554:12437" data-name="Table Cell">
                  <div className="bg-[#f6eedc] h-[31px] relative rounded-[var(--radius-card,20px)] shrink-0 w-[94px]" data-node-id="554:12438" data-name="Text">
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-inter font-normal leading-[17px] left-[47px] not-italic text-[#765517] text-[13px] text-center top-[7px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12439">
                      Often extra
                    </p>
                  </div>
                </div>
                <div className="bg-white border-[#e4ebe6] border-b border-solid col-4 content-stretch flex flex-col h-[59px] items-center justify-center px-[var(--spacing-4,16px)] py-[10px] relative row-2 shrink-0 w-[268.391px]" data-node-id="554:12440" data-name="Table Cell">
                  <div className="bg-[#eff2ef] h-[31px] relative rounded-[var(--radius-card,20px)] shrink-0 w-[68px]" data-node-id="554:12441" data-name="Text">
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-inter font-normal leading-[17px] left-[34px] not-italic text-[13px] text-[color:var(--slate,#455a50)] text-center top-[7px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12442">
                      Limited
                    </p>
                  </div>
                </div>
                <div className="bg-white border-[#e4ebe6] border-b border-solid col-1 content-stretch flex flex-col h-[59px] items-start justify-center pl-[28px] pr-[var(--spacing-4,16px)] py-[10px] relative row-3 shrink-0 w-[472.859px]" data-node-id="554:12443" data-name="Header Cell">
                  <p className="[word-break:break-word] font-inter font-normal leading-[22px] not-italic relative shrink-0 text-[16px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12444">
                    Google Business Profile Optimization
                  </p>
                </div>
                <div className="bg-[#cbe3dd] border-[#dbe9df] border-b border-solid col-2 content-stretch flex flex-col h-[59px] items-center justify-center px-[var(--spacing-4,16px)] py-[10px] relative row-3 shrink-0 w-[268.375px]" data-node-id="554:12445" data-name="Table Cell">
                  <div className="bg-white content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" data-node-id="554:12446" data-name="Image - Included">
                    <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] text-center tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12447">
                      <Icon name="check" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                    </p>
                  </div>
                </div>
                <div className="bg-white border-[#e4ebe6] border-b border-solid col-3 content-stretch flex flex-col h-[59px] items-center justify-center px-[var(--spacing-4,16px)] py-[10px] relative row-3 shrink-0 w-[268.375px]" data-node-id="554:12448" data-name="Table Cell">
                  <div className="bg-[#f6eedc] h-[31px] relative rounded-[var(--radius-card,20px)] shrink-0 w-[85px]" data-node-id="554:12449" data-name="Text">
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-inter font-normal leading-[17px] left-[42px] not-italic text-[#765517] text-[13px] text-center top-[7px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12450">
                      Extra cost
                    </p>
                  </div>
                </div>
                <div className="bg-white border-[#e4ebe6] border-b border-solid col-4 content-stretch flex flex-col h-[59px] items-center justify-center px-[var(--spacing-4,16px)] py-[10px] relative row-3 shrink-0 w-[268.391px]" data-node-id="554:12451" data-name="Table Cell">
                  <div className="bg-[#eff2ef] h-[31px] relative rounded-[var(--radius-card,20px)] shrink-0 w-[117px]" data-node-id="554:12452" data-name="Text">
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-inter font-normal leading-[17px] left-[58.5px] not-italic text-[13px] text-[color:var(--slate,#455a50)] text-center top-[7px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12453">
                      Rarely updated
                    </p>
                  </div>
                </div>
                <div className="bg-white border-[#e4ebe6] border-b border-solid col-1 content-stretch flex flex-col h-[59px] items-start justify-center pl-[28px] pr-[var(--spacing-4,16px)] py-[10px] relative row-4 shrink-0 w-[472.859px]" data-node-id="554:12454" data-name="Header Cell">
                  <Link href="/services/ai-search-visibility" className="contents"><p className="[word-break:break-word] font-inter font-normal leading-[22px] not-italic relative shrink-0 text-[16px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12455">
                    AI Search Visibility
                  </p></Link>
                </div>
                <div className="bg-[#cbe3dd] border-[#dbe9df] border-b border-solid col-2 content-stretch flex flex-col h-[59px] items-center justify-center px-[var(--spacing-4,16px)] py-[10px] relative row-4 shrink-0 w-[268.375px]" data-node-id="554:12456" data-name="Table Cell">
                  <div className="bg-white content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" data-node-id="554:12457" data-name="Image - Included">
                    <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] text-center tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12458">
                      <Icon name="check" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                    </p>
                  </div>
                </div>
                <div className="bg-white border-[#e4ebe6] border-b border-solid col-3 content-stretch flex flex-col h-[59px] items-center justify-center px-[var(--spacing-4,16px)] py-[10px] relative row-4 shrink-0 w-[268.375px]" data-node-id="554:12459" data-name="Table Cell">
                  <div className="bg-[#eff2ef] h-[31px] relative rounded-[var(--radius-card,20px)] shrink-0 w-[122px]" data-node-id="554:12460" data-name="Text">
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-inter font-normal leading-[17px] left-[61px] not-italic text-[13px] text-[color:var(--slate,#455a50)] text-center top-[7px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12461">
                      Select agencies
                    </p>
                  </div>
                </div>
                <div className="bg-white border-[#e4ebe6] border-b border-solid col-4 content-stretch flex flex-col h-[59px] items-center justify-center px-[var(--spacing-4,16px)] py-[10px] relative row-4 shrink-0 w-[268.391px]" data-node-id="554:12462" data-name="Table Cell">
                  <div className="bg-[#eff2ef] h-[31px] relative rounded-[var(--radius-card,20px)] shrink-0 w-[96px]" data-node-id="554:12463" data-name="Text">
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-inter font-normal leading-[17px] left-[48.5px] not-italic text-[13px] text-[color:var(--slate,#455a50)] text-center top-[7px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12464">
                      Select tools
                    </p>
                  </div>
                </div>
                <div className="bg-white border-[#e4ebe6] border-b border-solid col-1 content-stretch flex flex-col h-[59px] items-start justify-center pl-[28px] pr-[var(--spacing-4,16px)] py-[10px] relative row-5 shrink-0 w-[472.859px]" data-node-id="554:12465" data-name="Header Cell">
                  <p className="[word-break:break-word] font-inter font-normal leading-[22px] not-italic relative shrink-0 text-[16px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12466">{`Website Development & Optimization`}</p>
                </div>
                <div className="bg-[#cbe3dd] border-[#dbe9df] border-b border-solid col-2 content-stretch flex flex-col h-[59px] items-center justify-center px-[var(--spacing-4,16px)] py-[10px] relative row-5 shrink-0 w-[268.375px]" data-node-id="554:12467" data-name="Table Cell">
                  <div className="bg-white content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" data-node-id="554:12468" data-name="Image - Included">
                    <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] text-center tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12469">
                      <Icon name="check" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                    </p>
                  </div>
                </div>
                <div className="bg-white border-[#e4ebe6] border-b border-solid col-3 content-stretch flex flex-col h-[59px] items-center justify-center px-[var(--spacing-4,16px)] py-[10px] relative row-5 shrink-0 w-[268.375px]" data-node-id="554:12470" data-name="Table Cell">
                  <div className="bg-[#f6eedc] h-[31px] relative rounded-[var(--radius-card,20px)] shrink-0 w-[94px]" data-node-id="554:12471" data-name="Text">
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-inter font-normal leading-[17px] left-[47px] not-italic text-[#765517] text-[13px] text-center top-[7px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12472">
                      Often extra
                    </p>
                  </div>
                </div>
                <div className="bg-white border-[#e4ebe6] border-b border-solid col-4 content-stretch flex flex-col h-[59px] items-center justify-center px-[var(--spacing-4,16px)] py-[10px] relative row-5 shrink-0 w-[268.391px]" data-node-id="554:12473" data-name="Table Cell">
                  <div className="bg-[#eff2ef] h-[31px] relative rounded-[var(--radius-card,20px)] shrink-0 w-[126px]" data-node-id="554:12474" data-name="Text">
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-inter font-normal leading-[17px] left-[63.5px] not-italic text-[13px] text-[color:var(--slate,#455a50)] text-center top-[7px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12475">
                      DIY or templates
                    </p>
                  </div>
                </div>
                <div className="bg-white border-[#e4ebe6] border-b border-solid col-1 content-stretch flex flex-col h-[59px] items-start justify-center pl-[28px] pr-[var(--spacing-4,16px)] py-[10px] relative row-6 shrink-0 w-[472.859px]" data-node-id="554:12476" data-name="Header Cell">
                  <p className="[word-break:break-word] font-inter font-normal leading-[22px] not-italic relative shrink-0 text-[16px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12477">{`Website & competitor analysis`}</p>
                </div>
                <div className="bg-[#cbe3dd] border-[#dbe9df] border-b border-solid col-2 content-stretch flex flex-col h-[59px] items-center justify-center px-[var(--spacing-4,16px)] py-[10px] relative row-6 shrink-0 w-[268.375px]" data-node-id="554:12478" data-name="Table Cell">
                  <div className="bg-white content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" data-node-id="554:12479" data-name="Image - Included">
                    <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] text-center tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12480">
                      <Icon name="check" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                    </p>
                  </div>
                </div>
                <div className="bg-white border-[#e4ebe6] border-b border-solid col-3 content-stretch flex flex-col h-[59px] items-center justify-center px-[var(--spacing-4,16px)] py-[10px] relative row-6 shrink-0 w-[268.375px]" data-node-id="554:12481" data-name="Table Cell">
                  <div className="bg-[#f6eedc] h-[31px] relative rounded-[var(--radius-card,20px)] shrink-0 w-[85px]" data-node-id="554:12482" data-name="Text">
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-inter font-normal leading-[17px] left-[42px] not-italic text-[#765517] text-[13px] text-center top-[7px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12483">
                      Extra cost
                    </p>
                  </div>
                </div>
                <div className="bg-white border-[#e4ebe6] border-b border-solid col-4 content-stretch flex flex-col h-[59px] items-center justify-center px-[var(--spacing-4,16px)] py-[10px] relative row-6 shrink-0 w-[268.391px]" data-node-id="554:12484" data-name="Table Cell">
                  <div className="bg-[#eff2ef] h-[31px] relative rounded-[var(--radius-card,20px)] shrink-0 w-[140px]" data-node-id="554:12485" data-name="Text">
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-inter font-normal leading-[17px] left-[70px] not-italic text-[13px] text-[color:var(--slate,#455a50)] text-center top-[7px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12486">
                      Automated reports
                    </p>
                  </div>
                </div>
                <div className="bg-white border-[#e4ebe6] border-b border-solid col-1 content-stretch flex flex-col h-[59px] items-start justify-center pl-[28px] pr-[var(--spacing-4,16px)] py-[10px] relative row-7 shrink-0 w-[472.859px]" data-node-id="554:12487" data-name="Header Cell">
                  <p className="[word-break:break-word] font-inter font-normal leading-[22px] not-italic relative shrink-0 text-[16px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12488">
                    Social Media
                  </p>
                </div>
                <div className="bg-[#cbe3dd] border-[#dbe9df] border-b border-solid col-2 content-stretch flex flex-col h-[59px] items-center justify-center px-[var(--spacing-4,16px)] py-[10px] relative row-7 shrink-0 w-[268.375px]" data-node-id="554:12489" data-name="Table Cell">
                  <div className="bg-white content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" data-node-id="554:12490" data-name="Image - Included">
                    <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] text-center tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12491">
                      <Icon name="check" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                    </p>
                  </div>
                </div>
                <div className="bg-white border-[#e4ebe6] border-b border-solid col-3 content-stretch flex flex-col h-[59px] items-center justify-center px-[var(--spacing-4,16px)] py-[10px] relative row-7 shrink-0 w-[268.375px]" data-node-id="554:12492" data-name="Table Cell">
                  <div className="bg-[#f6eedc] h-[31px] relative rounded-[var(--radius-card,20px)] shrink-0 w-[85px]" data-node-id="554:12493" data-name="Text">
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-inter font-normal leading-[17px] left-[42px] not-italic text-[#765517] text-[13px] text-center top-[7px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12494">
                      Extra cost
                    </p>
                  </div>
                </div>
                <div className="bg-white border-[#e4ebe6] border-b border-solid col-4 content-stretch flex flex-col h-[59px] items-center justify-center px-[var(--spacing-4,16px)] py-[10px] relative row-7 shrink-0 w-[268.391px]" data-node-id="554:12495" data-name="Table Cell">
                  <div className="bg-[#eff2ef] h-[31px] relative rounded-[var(--radius-card,20px)] shrink-0 w-[126px]" data-node-id="554:12496" data-name="Text">
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-inter font-normal leading-[17px] left-[63.5px] not-italic text-[13px] text-[color:var(--slate,#455a50)] text-center top-[7px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12497">
                      DIY or templates
                    </p>
                  </div>
                </div>
                <div className="bg-white border-[#e4ebe6] border-b border-solid col-1 content-stretch flex flex-col h-[59px] items-start justify-center pl-[28px] pr-[var(--spacing-4,16px)] py-[10px] relative row-8 shrink-0 w-[472.859px]" data-node-id="554:12498" data-name="Header Cell">
                  <p className="[word-break:break-word] font-inter font-normal leading-[22px] not-italic relative shrink-0 text-[16px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12499">{`Blogs & Treatment Pages`}</p>
                </div>
                <div className="bg-[#cbe3dd] border-[#dbe9df] border-b border-solid col-2 content-stretch flex flex-col h-[59px] items-center justify-center px-[var(--spacing-4,16px)] py-[10px] relative row-8 shrink-0 w-[268.375px]" data-node-id="554:12500" data-name="Table Cell">
                  <div className="bg-white content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" data-node-id="554:12501" data-name="Image - Included">
                    <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] text-center tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12502">
                      <Icon name="check" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                    </p>
                  </div>
                </div>
                <div className="bg-white border-[#e4ebe6] border-b border-solid col-3 content-stretch flex flex-col h-[59px] items-center justify-center px-[var(--spacing-4,16px)] py-[10px] relative row-8 shrink-0 w-[268.375px]" data-node-id="554:12503" data-name="Table Cell">
                  <div className="bg-[#f6eedc] h-[31px] relative rounded-[var(--radius-card,20px)] shrink-0 w-[85px]" data-node-id="554:12504" data-name="Text">
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-inter font-normal leading-[17px] left-[42px] not-italic text-[#765517] text-[13px] text-center top-[7px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12505">
                      Extra cost
                    </p>
                  </div>
                </div>
                <div className="bg-white border-[#e4ebe6] border-b border-solid col-4 content-stretch flex flex-col h-[59px] items-center justify-center px-[var(--spacing-4,16px)] py-[10px] relative row-8 shrink-0 w-[268.391px]" data-node-id="554:12506" data-name="Table Cell">
                  <div className="bg-[#eff2ef] h-[31px] relative rounded-[var(--radius-card,20px)] shrink-0 w-[126px]" data-node-id="554:12507" data-name="Text">
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-inter font-normal leading-[17px] left-[63.5px] not-italic text-[13px] text-[color:var(--slate,#455a50)] text-center top-[7px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12508">
                      DIY or templates
                    </p>
                  </div>
                </div>
                <div className="bg-white border-[#e4ebe6] border-b border-solid col-1 content-stretch flex flex-col h-[59px] items-start justify-center pl-[28px] pr-[var(--spacing-4,16px)] py-[10px] relative row-9 shrink-0 w-[472.859px]" data-node-id="554:12509" data-name="Header Cell">
                  <Link href="/services/monthly-performance-reports" className="contents"><p className="[word-break:break-word] font-inter font-normal leading-[22px] not-italic relative shrink-0 text-[16px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12510">
                    Monthly Performance Reports
                  </p></Link>
                </div>
                <div className="bg-[#cbe3dd] border-[#dbe9df] border-b border-solid col-2 content-stretch flex flex-col h-[59px] items-center justify-center px-[var(--spacing-4,16px)] py-[10px] relative row-9 shrink-0 w-[268.375px]" data-node-id="554:12511" data-name="Table Cell">
                  <div className="bg-white content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" data-node-id="554:12512" data-name="Image - Included">
                    <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] text-center tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12513">
                      <Icon name="check" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                    </p>
                  </div>
                </div>
                <div className="bg-white border-[#e4ebe6] border-b border-solid col-3 content-stretch flex flex-col h-[59px] items-center justify-center px-[var(--spacing-4,16px)] py-[10px] relative row-9 shrink-0 w-[268.375px]" data-node-id="554:12514" data-name="Table Cell">
                  <div className="bg-[#eff2ef] h-[31px] relative rounded-[var(--radius-card,20px)] shrink-0 w-[120px]" data-node-id="554:12515" data-name="Text">
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-inter font-normal leading-[17px] left-[60.5px] not-italic text-[13px] text-[color:var(--slate,#455a50)] text-center top-[7px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12516">
                      Package-based
                    </p>
                  </div>
                </div>
                <div className="bg-white border-[#e4ebe6] border-b border-solid col-4 content-stretch flex flex-col h-[59px] items-center justify-center px-[var(--spacing-4,16px)] py-[10px] relative row-9 shrink-0 w-[268.391px]" data-node-id="554:12517" data-name="Table Cell">
                  <div className="bg-[#eff2ef] h-[31px] relative rounded-[var(--radius-card,20px)] shrink-0 w-[168px]" data-node-id="554:12518" data-name="Text">
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-inter font-normal leading-[17px] left-[84px] not-italic text-[13px] text-[color:var(--slate,#455a50)] text-center top-[7px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12519">
                      Automated dashboards
                    </p>
                  </div>
                </div>
                <div className="bg-white col-1 content-stretch flex flex-col h-[59px] items-start justify-center pl-[28px] pr-[var(--spacing-4,16px)] py-[10px] relative row-10 shrink-0 w-[472.859px]" data-node-id="554:12520" data-name="Header Cell">
                  <p className="[word-break:break-word] font-inter font-normal leading-[22px] not-italic relative shrink-0 text-[16px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12521">
                    AI Content with Human Reviews
                  </p>
                </div>
                <div className="bg-[#cbe3dd] col-2 content-stretch flex flex-col h-[59px] items-center justify-center px-[var(--spacing-4,16px)] py-[10px] relative row-10 shrink-0 w-[268.375px]" data-node-id="554:12522" data-name="Table Cell">
                  <div className="bg-white content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" data-node-id="554:12523" data-name="Image - Included">
                    <p className="[word-break:break-word] font-inter font-normal leading-[normal] not-italic relative shrink-0 text-[#265b43] text-[12px] text-center tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12524">
                      <Icon name="check" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                    </p>
                  </div>
                </div>
                <div className="bg-white col-3 content-stretch flex flex-col h-[59px] items-center justify-center px-[var(--spacing-4,16px)] py-[10px] relative row-10 shrink-0 w-[268.375px]" data-node-id="554:12525" data-name="Table Cell">
                  <div className="bg-[#eff2ef] h-[31px] relative rounded-[var(--radius-card,20px)] shrink-0 w-[62px]" data-node-id="554:12526" data-name="Text">
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-inter font-normal leading-[17px] left-[31px] not-italic text-[13px] text-[color:var(--slate,#455a50)] text-center top-[7px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12527">
                      Varies
                    </p>
                  </div>
                </div>
                <div className="bg-white col-4 content-stretch flex flex-col h-[59px] items-center justify-center px-[var(--spacing-4,16px)] py-[10px] relative row-10 shrink-0 w-[268.391px]" data-node-id="554:12528" data-name="Table Cell">
                  <div className="bg-[#eff2ef] h-[31px] relative rounded-[var(--radius-card,20px)] shrink-0 w-[116px]" data-node-id="554:12529" data-name="Text">
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-inter font-normal leading-[17px] left-[58px] not-italic text-[13px] text-[color:var(--slate,#455a50)] text-center top-[7px] tracking-[var(--static\/display-medium\/tracking,0px)] whitespace-nowrap" data-node-id="554:12530">
                      User-managed
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div></div>
      <div className="relative w-full shrink-0 bg-[var(--color-action-secondary-hover-bg,white)] mb-[-1px] shrink-0"><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col gap-[26px] h-[1024px] items-start pb-[72px] pt-[62px] px-[80px]" data-node-id="554:12531" data-name="Main Content - Homepage FAQ (Hyclinics · Homepage FAQ)">
        <div className="content-stretch flex flex-col gap-[26px] items-start relative shrink-0 w-full" data-node-id="554:12532" data-name="Header">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="554:12533" data-name="Paragraph">
            <p className="[word-break:break-word] font-inter font-bold leading-[16px] not-italic relative shrink-0 text-[24px] text-[color:var(--seafoam,#5eaf8e)] tracking-[1.54px] uppercase whitespace-nowrap" data-node-id="554:12534">
              Help center
            </p>
          </div>
          <div className="content-stretch flex flex-col h-[62px] items-start pt-[10px] relative shrink-0 w-[1281px]" data-node-id="554:12535" data-name="Heading 1">
            <p className="[word-break:break-word] font-manrope font-medium leading-[0] relative shrink-0 text-[42px] text-[color:var(--hyclinics-forest,#0f1a16)] tracking-[-1.849px] whitespace-nowrap" data-node-id="554:12536">
              <span className="leading-[52px]">{`Frequently `}</span>
              <span className="leading-[52px]">a</span>
              <span className="leading-[52px]">sked questions</span>
            </p>
          </div>
          <div className="content-stretch flex flex-col h-[44px] items-start pt-[17px] relative shrink-0 w-[1281px]" data-node-id="554:12537" data-name="Paragraph">
            <p className="[word-break:break-word] font-inter font-normal leading-[27px] not-italic relative shrink-0 text-[19px] text-[color:var(--slate,#455a50)] whitespace-nowrap" data-node-id="554:12538">
              Find answers about Hyclinics, our work, what you get with a free audit and more.
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--spacing-4,16px)] items-start pt-[var(--spacing-8,32px)] relative shrink-0 w-[1249px]" data-node-id="554:12539" data-name="Section - Homepage FAQ">
          <div className="bg-[#edf4ee] border border-[#bed6c9] border-solid content-stretch flex flex-col items-start pb-[23px] pt-[20px] px-[28px] relative rounded-[19px] shrink-0 w-full" data-node-id="554:12540" data-name="Article">
            <div className="content-stretch flex items-center justify-between min-h-[30px] relative shrink-0 w-full" data-node-id="554:12541" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12542" data-name="Heading 2">
                <p className="[word-break:break-word] font-manrope font-medium leading-[29.9px] relative shrink-0 text-[#172820] text-[23px] whitespace-nowrap" data-node-id="554:12543">
                  What is HyClinics?
                </p>
              </div>
              <div className="bg-[#fcfdfc] border border-[#cbded1] border-solid content-stretch flex items-center justify-center relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="554:12544" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal h-[20px] leading-[16px] not-italic relative shrink-0 text-[#366e55] text-[16px] text-center w-[11px]" data-node-id="554:12545">
                  <Icon name="minus" className="inline-block h-[1em] w-[1em] align-[-0.14em]" />
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start pr-[49px] pt-[13px] relative shrink-0 w-[1191px]" data-node-id="554:12546" data-name="Paragraph">
              <p className="[word-break:break-word] font-inter font-normal leading-[29px] not-italic relative shrink-0 text-[#43594e] text-[18px] w-[1142px]" data-node-id="554:12547">
                A one-stop dental marketing partner. We help nearby patients find your practice on Google, Maps and AI, and we run your social media.
              </p>
            </div>
          </div>
          <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch flex flex-col items-start px-[28px] py-[20px] relative rounded-[19px] shrink-0 w-full" data-node-id="554:12548" data-name="Article">
            <div className="content-stretch flex items-center justify-between min-h-[30px] relative shrink-0 w-full" data-node-id="554:12549" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12550" data-name="Heading 2">
                <p className="[word-break:break-word] font-manrope font-medium leading-[29.9px] relative shrink-0 text-[#172820] text-[23px] whitespace-nowrap" data-node-id="554:12551">
                  How do patients find a dentist today?
                </p>
              </div>
              <div className="bg-[#fcfdfc] border border-[#d4e1d8] border-solid content-stretch flex items-center justify-center relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="554:12552" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[16px] not-italic relative shrink-0 text-[#366e55] text-[16px] whitespace-nowrap" data-node-id="554:12553">
                  +
                </p>
              </div>
            </div>
          </div>
          <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch flex flex-col items-start px-[28px] py-[20px] relative rounded-[19px] shrink-0 w-full" data-node-id="554:12554" data-name="Article">
            <div className="content-stretch flex items-center justify-between min-h-[30px] relative shrink-0 w-full" data-node-id="554:12555" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12556" data-name="Heading 2">
                <p className="[word-break:break-word] font-manrope font-medium leading-[29.9px] relative shrink-0 text-[#172820] text-[23px] whitespace-nowrap" data-node-id="554:12557">
                  What’s included in the free audit?
                </p>
              </div>
              <div className="bg-[#fcfdfc] border border-[#d4e1d8] border-solid content-stretch flex items-center justify-center relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="554:12558" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[16px] not-italic relative shrink-0 text-[#366e55] text-[16px] whitespace-nowrap" data-node-id="554:12559">
                  +
                </p>
              </div>
            </div>
          </div>
          <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch flex flex-col items-start px-[28px] py-[20px] relative rounded-[19px] shrink-0 w-full" data-node-id="554:12560" data-name="Article">
            <div className="content-stretch flex items-center justify-between min-h-[30px] relative shrink-0 w-full" data-node-id="554:12561" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12562" data-name="Heading 2">
                <p className="[word-break:break-word] font-manrope font-medium leading-[29.9px] relative shrink-0 text-[#172820] text-[23px] whitespace-nowrap" data-node-id="554:12563">
                  What happens in the first month?
                </p>
              </div>
              <div className="bg-[#fcfdfc] border border-[#d4e1d8] border-solid content-stretch flex items-center justify-center relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="554:12564" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[16px] not-italic relative shrink-0 text-[#366e55] text-[16px] whitespace-nowrap" data-node-id="554:12565">
                  +
                </p>
              </div>
            </div>
          </div>
          <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch flex flex-col items-start px-[28px] py-[20px] relative rounded-[19px] shrink-0 w-full" data-node-id="554:12566" data-name="Article">
            <div className="content-stretch flex items-center justify-between min-h-[30px] relative shrink-0 w-full" data-node-id="554:12567" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12568" data-name="Heading 2">
                <p className="[word-break:break-word] font-manrope font-medium leading-[30px] relative shrink-0 text-[#172820] text-[23px] whitespace-nowrap" data-node-id="554:12569">
                  Do I need a new website?
                </p>
              </div>
              <div className="bg-[#fcfdfc] border border-[#d4e1d8] border-solid content-stretch flex items-center justify-center relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="554:12570" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[16px] not-italic relative shrink-0 text-[#366e55] text-[16px] whitespace-nowrap" data-node-id="554:12571">
                  +
                </p>
              </div>
            </div>
          </div>
          <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch flex flex-col items-start px-[28px] py-[20px] relative rounded-[19px] shrink-0 w-full" data-node-id="554:12572" data-name="Article">
            <div className="content-stretch flex items-center justify-between min-h-[30px] relative shrink-0 w-full" data-node-id="554:12573" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12574" data-name="Heading 2">
                <p className="[word-break:break-word] font-manrope font-medium leading-[30px] relative shrink-0 text-[#172820] text-[23px] whitespace-nowrap" data-node-id="554:12575">
                  Will anything go live without my approval?
                </p>
              </div>
              <div className="bg-[#fcfdfc] border border-[#d4e1d8] border-solid content-stretch flex items-center justify-center relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="554:12576" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[16px] not-italic relative shrink-0 text-[#366e55] text-[16px] whitespace-nowrap" data-node-id="554:12577">
                  +
                </p>
              </div>
            </div>
          </div>
          <div className="bg-[#f7f9f7] border border-[#dee7e0] border-solid content-stretch flex flex-col items-start px-[28px] py-[20px] relative rounded-[19px] shrink-0 w-full" data-node-id="554:12578" data-name="Article">
            <div className="content-stretch flex items-center justify-between min-h-[30px] relative shrink-0 w-full" data-node-id="554:12579" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="554:12580" data-name="Heading 2">
                <p className="[word-break:break-word] font-manrope font-medium leading-[30px] relative shrink-0 text-[#172820] text-[23px] whitespace-nowrap" data-node-id="554:12581">
                  How much of my time will this take?
                </p>
              </div>
              <div className="bg-[#fcfdfc] border border-[#d4e1d8] border-solid content-stretch flex items-center justify-center relative rounded-[13.5px] shrink-0 size-[27px]" data-node-id="554:12582" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[16px] not-italic relative shrink-0 text-[#366e55] text-[16px] whitespace-nowrap" data-node-id="554:12583">
                  +
                </p>
              </div>
            </div>
          </div>
        </div>
      </div></div>
      <div className="relative w-full shrink-0 bg-[var(--forest,#0f1a16)] mb-[-1px] shrink-0"><div className="relative mx-auto w-full max-w-[1441px] h-[559px]" data-node-id="554:12584" data-name="Listing review">
        <div className="[word-break:break-word] absolute h-[335px] left-[76px] top-[102px] w-[620px]" data-node-id="554:12585" data-name="Review introduction">
          <p className="absolute font-inter font-bold leading-[16px] left-0 not-italic text-[24px] text-[color:var(--muted,#d1ded5)] top-0 tracking-[7.5%] w-[530px]" data-node-id="554:12586">
            PRACTICE SUPPORT
          </p>
          <div className="absolute font-manrope font-medium leading-[0] left-0 text-[75px] text-[color:var(--white,white)] top-[41px] tracking-[-5.6%] w-[600px]" data-node-id="554:12587">
            <p className="leading-[76.875px] mb-0">Let’s look at</p>
            <p>
              <span className="leading-[76.875px]">your listi</span>
              <span className="leading-[76.875px]">n</span>
              <span className="leading-[76.875px]">g.</span>
            </p>
          </div>
          <p className="absolute font-inter font-normal leading-[0] left-0 not-italic text-[0px] text-[color:var(--muted,#d1ded5)] top-[221px] tracking-[-1.7%] w-[382px]" data-node-id="554:12588">
            <span className="leading-[28px] text-[19px]">Share your practice details. We’ll</span>
            <span className="leading-[28px] text-[19px]">{` `}</span>
            <span className="leading-[28px] text-[19px]">review how your listing appears to nearby patients.</span>
          </p>
        </div>
        <div className="absolute h-[350px] left-[805px] top-[103px] w-[559px]" data-node-id="554:12589" data-name="Listing review form">
          <FormTextField className="absolute h-[84px] left-0 top-0 w-[559px]" />
          <FormTextField className="absolute h-[84px] left-0 top-[97px] w-[559px]" field="Work email" hint="name@practice.com" />
          <FormTextField className="absolute h-[84px] left-0 top-[194px] w-[559px]" field="Profile link (optional)" hint="Paste your listing URL" />
          <Link href="/contact" className="contents"><Button className="absolute border border-[var(--hyclinics-sage,#c1d5cc)] border-solid content-stretch cursor-pointer flex h-[48px] items-center justify-center left-0 min-w-[112px] px-[24px] rounded-[999px] top-[302px]" label="Get in touch" type="Secondary" /></Link>
        </div>
      </div></div>
      <div className="relative w-full shrink-0 bg-[#0f1a16] shrink-0"><div className="relative mx-auto w-full max-w-[1441px] content-stretch flex flex-col h-[409px] items-start pb-[36px] pt-[56px] px-[76px]" data-node-id="584:19226" data-name="Main Content - Hyclinics footer (Hyclinics · Footer redesign)">
        <div className="gap-x-[53px] gap-y-[53px] grid grid-cols-[____310px_144px_304px_372px] grid-rows-[_237px] relative shrink-0 w-full" data-node-id="584:19227" data-name="Container">
          <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:19228" data-name="Container">
            <Link href="/" className="content-stretch flex items-start py-[8px] relative shrink-0 w-[160px] cursor-pointer" data-node-id="584:19229" aria-label="HyClinics home">
              <div className="h-[28.24px] mr-[-75px] relative shrink-0 w-[124px]" data-node-id="584:19230" data-name="HyClinics · Home">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHyClinicsHome} />
              </div>
              <p className="[word-break:break-word] font-manrope font-bold leading-[normal] relative shrink-0 text-[20px] text-[color:var(--hyclinics-white,white)] whitespace-nowrap" data-node-id="584:19231">
                HyClinics
              </p>
            </Link>
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19232" data-name="Content column">
              <p className="[word-break:break-word] font-inter font-normal leading-[24px] not-italic relative shrink-0 text-[#d4e8e4] text-[17px] w-[390px]" data-node-id="584:19233">
                Good care deserves to be found.
              </p>
            </div>
            <div className="content-stretch cursor-pointer flex gap-[9px] h-[64px] items-start pt-[var(--spacing-6,24px)] relative shrink-0 w-[310px]" data-node-id="584:19234" data-name="Container">
              <Link href="/free-audit" className="bg-[#fbfdfc] border border-[#fbfdfc] border-solid content-stretch flex h-full items-center justify-center min-h-[40px] px-[15px] py-[var(--spacing-2,8px)] relative rounded-[32px] shrink-0" data-node-id="584:19235" data-name="Text">
                <p className="[word-break:break-word] font-inter font-bold leading-[20px] not-italic relative shrink-0 text-[13px] text-[color:var(--hyclinics-forest,#0f1a16)] text-left whitespace-nowrap" data-node-id="584:19236">
                  Free Audit
                </p>
              </Link>
              <Link href="/contact" className="border border-[#668478] border-solid content-stretch flex h-full items-center justify-center min-h-[40px] px-[15px] py-[var(--spacing-2,8px)] relative rounded-[32px] shrink-0" data-node-id="584:19237" data-name="Text">
                <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#f8fcf9] text-[13px] text-left whitespace-nowrap" data-node-id="584:19238">
                  Get in touch
                </p>
              </Link>
            </div>
          </div>
          <div className="col-2 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:19239" data-name="Section">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19240" data-name="Heading 2">
              <p className="[word-break:break-word] font-manrope font-medium leading-[23px] relative shrink-0 text-[#f7fcf9] text-[17px] whitespace-nowrap" data-node-id="584:19241">
                Explore
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[10px] h-[154px] items-start pt-[14px] relative shrink-0 w-[144px]" data-node-id="584:19242" data-name="List">
              <Link href="/services" className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19243" data-name="List Item">
                <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] text-left whitespace-nowrap" data-node-id="584:19244">
                  Services
                </p>
              </Link>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19245" data-name="List Item">
                <Link href="/about" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19246">
                  <p className="leading-[20px]">About Us</p>
                </Link>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19247" data-name="List Item">
                <Link href="/faq" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19248">
                  <p className="leading-[20px]">FAQs</p>
                </Link>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19249" data-name="List Item">
                <Link href="/free-audit" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19250">
                  <p className="leading-[20px]">Free Audit</p>
                </Link>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19251" data-name="List Item">
                <Link href="/leixir" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19252">
                  <p className="leading-[20px]">Leixir</p>
                </Link>
              </div>
            </div>
          </div>
          <div className="col-3 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:19253" data-name="Section">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19254" data-name="Heading 2">
              <Link href="/services" className="[word-break:break-word] block cursor-pointer font-manrope font-medium leading-[0] relative shrink-0 text-[#f7fcf9] text-[17px] whitespace-nowrap" data-node-id="584:19255">
                <p className="leading-[23px]">Services</p>
              </Link>
            </div>
            <div className="content-stretch flex flex-col gap-[10px] h-[214px] items-start pt-[14px] relative shrink-0 w-[304px]" data-node-id="584:19256" data-name="List">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19257" data-name="List Item">
                <Link href="/services/dental-seo" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19258">
                  <p className="leading-[20px]">Dental SEO</p>
                </Link>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19259" data-name="List Item">
                <Link href="/services/google-business-profile-management" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19260">
                  <p className="leading-[20px]">Google Business Profile Management</p>
                </Link>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19261" data-name="List Item">
                <Link href="/services/website-design-development" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19262">
                  <p className="leading-[20px]">{`Website Design & Development`}</p>
                </Link>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19263" data-name="List Item">
                <Link href="/services/ai-search-visibility" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19264">
                  <p className="leading-[20px]">AI Search Visibility</p>
                </Link>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19265" data-name="List Item">
                <Link href="/services/local-listings-visibility" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19266">
                  <p className="leading-[20px]">{`Local Listings & Visibility`}</p>
                </Link>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19267" data-name="List Item">
                <Link href="/services/social-media-management" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19268">
                  <p className="leading-[20px]">Social Media Management</p>
                </Link>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19269" data-name="List Item">
                <Link href="/services/monthly-performance-reports" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19270">
                  <p className="leading-[20px]">Monthly Performance Reports</p>
                </Link>
              </div>
            </div>
          </div>
          <div className="col-4 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="584:19271" data-name="Section">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19272" data-name="Heading 2">
              <p className="[word-break:break-word] font-manrope font-medium leading-[23px] relative shrink-0 text-[#f7fcf9] text-[17px] whitespace-nowrap" data-node-id="584:19273">
                Specialty Marketing
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[10px] h-[184px] items-start pt-[14px] relative shrink-0 w-[372px]" data-node-id="584:19274" data-name="List">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19275" data-name="List Item">
                <Link href="/specialties/orthodontic-digital-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19276">
                  <p className="leading-[20px]">Orthodontic Digital Marketing</p>
                </Link>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19277" data-name="List Item">
                <Link href="/specialties/endodontist-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19278">
                  <p className="leading-[20px]">Endodontist Marketing</p>
                </Link>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19279" data-name="List Item">
                <Link href="/specialties/periodontist-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19280">
                  <p className="leading-[20px]">Periodontist Marketing</p>
                </Link>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19281" data-name="List Item">
                <Link href="/specialties/oral-surgeon-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19282">
                  <p className="leading-[20px]">Oral Surgeon Marketing</p>
                </Link>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="584:19283" data-name="List Item">
                <Link href="/specialties/pediatric-dentist-marketing" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19284">
                  <p className="leading-[20px]">Pediatric Dentist Marketing</p>
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-center pt-[37px] relative shrink-0 w-full" data-node-id="584:19285" data-name="Container:margin">
          <div className="border-[#4e6358] border-solid border-t content-stretch flex items-center justify-between pt-[22px] relative shrink-0 w-full" data-node-id="584:19286" data-name="Container">
            <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="584:19287" data-name="Paragraph">
              <p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#cddfd5] text-[13px] whitespace-nowrap" data-node-id="584:19288">
                © 2026 HyClinics
              </p>
            </div>
            <div className="content-stretch flex gap-[25px] h-[20px] items-start relative shrink-0" data-node-id="584:19289" data-name="Container">
              <div className="content-stretch flex gap-[var(--spacing-6,24px)] h-full items-start relative shrink-0" data-node-id="584:19290" data-name="List - Social media">
                <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:19291" data-name="List Item">
                  <a href="https://www.instagram.com/hyclinics/" target="_blank" rel="noreferrer" className="contents"><p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19292">
                    Instagram
                  </p></a>
                </div>
                <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:19293" data-name="List Item">
                  <a href="http://facebook.com/people/HyClinics/61595463295738/" target="_blank" rel="noreferrer" className="contents"><p className="[word-break:break-word] font-inter font-normal leading-[20px] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19294">
                    Facebook
                  </p></a>
                </div>
              </div>
              <div className="border-[#4e6358] border-l border-solid content-stretch flex gap-[var(--spacing-6,24px)] h-full items-start pl-[25px] relative shrink-0" data-node-id="584:19295" data-name="List - Policies">
                <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:19296" data-name="List Item">
                  <Link href="/privacy" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19297">
                    <p className="leading-[20px]">Privacy Policy</p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="584:19298" data-name="List Item">
                  <Link href="/terms" className="[word-break:break-word] block cursor-pointer font-inter font-normal leading-[0] not-italic relative shrink-0 text-[#d5e5dd] text-[14px] whitespace-nowrap" data-node-id="584:19299">
                    <p className="leading-[20px]">Terms</p>
                  </Link>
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
      <Homepage />
    </div>;
}