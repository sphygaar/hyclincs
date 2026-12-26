import MobileNav from "@/components/mobile/MobileNav";
import { HEAD, MPage, MobileFooter } from "@/components/mobile/ui";
import type { LegalDoc } from "@/components/LegalPage";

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
const slug = (t: string) => "m-" + t.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40);
const parts = (t: string): [string, string] => {
  const a = t.match(/^Appendix ([A-Z]):\s*(.*)$/);
  if (a) return [a[1], a[2]];
  const m = t.match(/^(\d+)\.\s+(.*)$/);
  return m ? [m[1].padStart(2, "0"), m[2]] : ["", t];
};

export default function LegalMobile({ doc }: { doc: LegalDoc }) {
  const toc = doc.secs.filter((s) => !s.sub);
  return (
    <MPage>
      <section className="relative flex flex-col gap-[14px] bg-[linear-gradient(180deg,#c6dcd1_0%,#7db39b_20%,#3d7c62_62%,#4f9a7b_100%)] px-5 pb-10 pt-[104px] text-white">
        <MobileNav />
        <div className="self-start rounded-[14px] bg-[#0f1a16]/50 px-[14px] py-2 text-[11px] font-semibold uppercase tracking-[.12em]">Legal</div>
        <h1 className={`m-0 ${HEAD} text-[38px] leading-[1.06] text-white`}>{doc.title}</h1>
      </section>
      <main className="px-5 pb-14 pt-8">
        <p className="m-0 text-[14px] leading-[1.7] text-[#0f1a16]">
          <b className="font-semibold">Last updated</b> · <span className="rounded bg-[#e6f0ec] px-[6px] text-[#3d7a5e]">[To be confirmed]</span><br />
          <b className="font-semibold">Effective date</b> · <span className="rounded bg-[#e6f0ec] px-[6px] text-[#3d7a5e]">[To be confirmed]</span>
        </p>
        <nav aria-label="On this page" className="mt-6 rounded-[20px] border border-[#d5e5db] bg-[#f3f8f5] p-5">
          <h2 className="m-0 font-manrope text-[22px] font-semibold">On this page</h2>
          <ol className="m-0 mt-3 list-none p-0">
            {toc.map((s) => {
              const [num, rest] = parts(s.title);
              return (
                <li key={s.title} className="border-t border-[#d5e5db] first:border-t-0">
                  <a href={`#${slug(s.title)}`} className="flex min-h-[44px] items-center gap-3 py-2 text-[15px] font-semibold leading-[1.35] text-[#1f3a2f]">
                    <span className="w-6 flex-none text-[13px] font-medium text-[#4a6358]">{num}</span><span>{rest}</span>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>
        <div className="mt-8 flex flex-col gap-4 text-[16px] leading-[1.6] text-[#1f3a2f]">
          {doc.intro.map((p, i) => (<p key={i} className="m-0">{rich(p as string)}</p>))}
        </div>
        {doc.secs.map((s) => (
          <section key={s.title} id={s.sub ? undefined : slug(s.title)} className={`scroll-mt-6 ${s.sub ? "mt-6" : "mt-10 border-t border-[#e3ece7] pt-8"}`}>
            {s.sub ? <h3 className="m-0 font-manrope text-[19px] font-semibold">{s.title}</h3> : <h2 className={`m-0 ${HEAD} text-[24px] leading-[1.2]`}>{s.title}</h2>}
            <div className="mt-3 flex flex-col gap-[14px] text-[16px] leading-[1.6] text-[#1f3a2f]">
              {s.blocks.map((b, i) => b.k === "p" ? (
                <p key={i} className="m-0">{rich(b.v as string)}</p>
              ) : (
                <ul key={i} className="m-0 flex list-none flex-col gap-2 p-0">
                  {(b.v as string[]).map((li) => (
                    <li key={li} className="flex gap-3"><span className="mt-[10px] h-[6px] w-[6px] flex-none rounded-full bg-[#3d7a5e]" /><span>{bullet(li)}</span></li>
                  ))}
                </ul>
              ))}
            </div>
          </section>
        ))}
      </main>
      <MobileFooter />
    </MPage>
  );
}
