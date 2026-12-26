"use client";
import { HEAD } from "@/components/mobile/ui";

/** Mobile confirmation card shown after a booking or audit request. */
export default function ConfirmSheet({ title, subtitle, detailTitle, detailSub, note, mail = false, onClose }: { title: string; subtitle: string; detailTitle: string; detailSub: string; note: string; mail?: boolean; onClose: () => void }) {
  return (
    <div role="dialog" aria-modal="true" aria-label={title} className="fixed inset-0 z-[60] flex items-end justify-center bg-[#0f1a16]/55 p-4 sm:items-center">
      <div className="w-full max-w-[440px] rounded-[28px] bg-white p-6 text-center shadow-[0_26px_37px_#0f2b203d]">
        <span className="mx-auto flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#e1efe6] text-[#255a43]">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
        </span>
        <h2 className={`m-0 mt-4 ${HEAD} text-[30px] leading-[1.1]`}>{title}</h2>
        <p className="m-0 mt-2 text-[16px] font-semibold text-[#172b23]">{subtitle}</p>
        <div className="mt-5 flex items-center gap-3 rounded-[16px] border border-[#d9e9df] bg-[#f3f8f5] p-4 text-left">
          <span className="flex h-11 w-11 flex-none items-center justify-center rounded-[10px] bg-[#dfede4] text-[#2b604b]">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              {mail ? <><rect x="3.5" y="5.5" width="17" height="13" rx="2" /><path d="m4 7 8 6 8-6" /></> : <><rect x="4" y="5.5" width="16" height="14" rx="2" /><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4M9 14.5l2 2 4-4" /></>}
            </svg>
          </span>
          <div className="min-w-0">
            <div className="text-[16px] font-bold leading-[1.25] text-[#172b23]">{detailTitle}</div>
            <div className="mt-1 text-[14px] text-[#4b6557]">{detailSub}</div>
          </div>
        </div>
        <p className="m-0 mt-4 text-[15px] leading-[1.45] text-[#425e50]">{note}</p>
        <button type="button" onClick={onClose} className="mt-6 flex min-h-[52px] w-full items-center justify-center rounded-[26px] bg-[#0f1a16] text-[16px] font-semibold text-white">Done</button>
      </div>
    </div>
  );
}
