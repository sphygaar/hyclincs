import SiteNav from "./SiteNav";
import SiteFooter from "./SiteFooter";
import LegalMobile from "./mobile/pages/LegalMobile";

type Block = { k: "p" | "ul"; v: string | string[] };
type Sec = { title: string; blocks: Block[]; sub: boolean };
export type LegalDoc = { title: string; intro: (string | string[])[]; secs: Sec[] };

const BOLD = ["Hygaar Tech Service Pvt. Ltd.", "Leixir Dental Laboratory Group"];

function rich(text: string) {
  const re = new RegExp(`(${BOLD.map((b) => b.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "g");
  return text.split(re).map((part, i) => (BOLD.includes(part) ? <strong key={i} className="font-semibold text-[#0f1a16]">{part}</strong> : part));
}

function bullet(text: string) {
  const m = text.match(/^([^:]{3,40}):\s(.+)$/);
  if (m) return (<><strong className="font-semibold text-[#0f1a16]">{m[1]}:</strong> {m[2]}</>);
  return rich(text);
}

const slug = (t: string) => "s-" + t.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40);
const parts = (t: string): [string, string] => {
  const a = t.match(/^Appendix ([A-Z]):\s*(.*)$/);
  if (a) return [a[1], a[2]];
  const m = t.match(/^(\d+)\.\s+(.*)$/);
  return m ? [m[1].padStart(2, "0"), m[2]] : ["", t];
};

function LegalDesktop({ doc }: { doc: LegalDoc }) {
  const toc = doc.secs.filter((s) => !s.sub);
  return (
    <div className="w-full bg-white">
      <header className="hy-hero w-full">
        <div className="mx-auto w-full max-w-[1441px] pb-[44px]">
          <SiteNav />
          <div className="mt-[34px] flex flex-col items-center text-white">
            <p className="font-manrope text-[24px] font-semibold uppercase tracking-[0.05em] text-[#e5f1ec]">Legal</p>
            <h1 className="mt-[8px] font-manrope text-[63px] font-semibold leading-[72px] tracking-[-0.03em]">{doc.title}</h1>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-[1249px] pb-[100px] pt-[40px]">
        <p className="font-inter text-[16px] text-[#0f1a16]">
          <b className="font-semibold">Last updated</b> · <span className="rounded bg-[#e6f0ec] px-[6px] text-[#3d7a5e]">[To be confirmed]</span>
          <b className="ml-[32px] font-semibold">Effective date</b> · <span className="rounded bg-[#e6f0ec] px-[6px] text-[#3d7a5e]">[To be confirmed]</span>
        </p>
        <nav aria-label="On this page" className="mt-[26px] rounded-[16px] border border-[#dbe7e1] bg-gradient-to-br from-[#f4f9f6] to-[#e4efe9] px-[27px] pb-[20px] pt-[24px]">
          <h2 className="font-manrope text-[27px] font-semibold text-[#0f1a16]">On this page</h2>
          <ol className="mt-[16px] grid grid-cols-3 gap-x-[20px] gap-y-[16px]">
            {toc.map((s) => {
              const [num, rest] = parts(s.title);
              return (
                <li key={s.title}>
                  <a href={`#${slug(s.title)}`} className="flex gap-[14px] font-inter text-[18px] font-semibold leading-[25px] text-[#1f3a2f] hover:text-[#2f6e59]">
                    <span className="mt-[3px] shrink-0 font-inter text-[16px] font-medium text-[#4c5f56]">{num}</span>
                    <span>{rest}</span>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="mt-[34px] flex flex-col gap-[16px] font-inter text-[18px] leading-[28px] text-[#1f3a2f]">
          {doc.intro.map((p, i) => (<p key={i}>{rich(p as string)}</p>))}
        </div>
        {doc.secs.map((s) => (
          <section key={s.title} id={s.sub ? undefined : slug(s.title)} className={`scroll-mt-[24px] ${s.sub ? "mt-[28px]" : "mt-[40px] border-t border-[#e3ece7] pt-[34px]"}`}>
            {s.sub ? (
              <h3 className="font-manrope text-[23px] font-semibold text-[#0f1a16]">{s.title}</h3>
            ) : (
              <h2 className="font-manrope text-[30px] font-semibold tracking-[-0.01em] text-[#0f1a16]">{s.title}</h2>
            )}
            <div className="mt-[14px] flex flex-col gap-[14px] font-inter text-[18px] leading-[28px] text-[#1f3a2f]">
              {s.blocks.map((b, i) => b.k === "p" ? (
                <p key={i}>{rich(b.v as string)}</p>
              ) : (
                <ul key={i} className="flex flex-col gap-[4px] pl-[8px]">
                  {(b.v as string[]).map((li) => (
                    <li key={li} className="flex gap-[12px]"><span className="mt-[13px] h-[6px] w-[6px] shrink-0 rounded-full bg-[#3d7a5e]" /><span>{bullet(li)}</span></li>
                  ))}
                </ul>
              ))}
            </div>
          </section>
        ))}
      </main>
      <SiteFooter />
    </div>
  );
}

export default function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <div className="hidden lg:block"><LegalDesktop doc={doc} /></div>
      <LegalMobile doc={doc} />
    </>
  );
}
