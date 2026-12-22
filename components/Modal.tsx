"use client";

import { Icon } from "./Icons";

/** Confirmation pop-up shown over the page body, under the header band (as in Figma). */
export default function Modal({
  variant,
  title,
  subtitle,
  note,
  detail,
  onClose,
}: {
  variant: "booking" | "audit";
  title: string;
  subtitle: string;
  note?: string;
  detail: { title: string; sub: string };
  onClose: () => void;
}) {
  const booking = variant === "booking";
  return (
    <div
      className="fixed inset-x-0 bottom-0 top-[140px] z-50 flex items-center justify-center bg-white pb-[55px] pt-[23px]"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="relative flex w-[998px] max-w-[calc(100vw-32px)] flex-col items-start rounded-[24px] border border-solid border-[#d4e3d9] bg-white px-[37px] pb-[31px] pt-[32px] drop-shadow-[0px_26px_37px_#0f2b203d]">
        <div className="relative flex w-full flex-col items-center">
          <span
            className="flex size-[58px] items-center justify-center rounded-[29px] border border-solid border-[#d0e4d6] text-[28px] text-[#255a43]"
            style={{ backgroundImage: "linear-gradient(150deg, rgb(231, 242, 233) 7.735%, rgb(212, 233, 221) 92.265%)" }}
          >
            <Icon name="check" className="block size-[1em]" />
          </span>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="absolute right-[-0.5px] top-1/2 flex size-[34px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-[17px] border border-solid border-[#dce8e1] bg-[#f6faf7] text-[22px] text-[#335c4a]"
          >
            <Icon name="x" className="block size-[1em]" />
          </button>
        </div>
        <div className="flex h-[61px] w-full flex-col items-center pt-[15px]">
          <h2
            className={`whitespace-nowrap text-center font-manrope font-bold ${booking ? "text-[40px] leading-[46px] tracking-[-1.6px] text-[#172b23]" : "text-[38px] leading-[43.7px] tracking-[-1.444px] text-[#152b23]"}`}
          >
            {title}
          </h2>
        </div>
        <div className="flex h-[36px] w-full flex-col items-center pt-[7px]">
          <p
            className={`whitespace-nowrap text-center font-inter ${booking ? "text-[19px] font-bold leading-[28.12px] text-[#172b23]" : "text-[16px] font-normal leading-[24px] text-[#4d6559]"}`}
          >
            {subtitle}
          </p>
        </div>
        <div className="flex w-full flex-col items-center pt-[22px]">
          <div
            className="flex h-[82px] w-full items-center gap-[14px] rounded-[13px] border border-solid border-[#d9e9df] px-[16px] py-[14px]"
            style={{ backgroundImage: "linear-gradient(179.1deg, rgb(248, 251, 248) 6.1733%, rgb(225, 238, 229) 93.827%)" }}
          >
            <span
              className={`flex shrink-0 items-center justify-center text-[#2b604b] ${booking ? "size-[46px] rounded-[9px] bg-[#dfede4]" : "size-[36px] rounded-[8px] bg-[#dcece1]"}`}
            >
              <Icon name={booking ? "cal" : "mail"} className="block size-[24px]" />
            </span>
            <div className="flex flex-col items-start gap-[6px]">
              <p className={`whitespace-nowrap font-inter text-[20px] font-bold text-[#172b23] ${booking ? "leading-[22.2px]" : "leading-[21px]"}`}>{detail.title}</p>
              <p className={`whitespace-nowrap pt-[2px] font-inter text-[16px] text-[#4b6557] ${booking ? "leading-[20.72px]" : "leading-[19.5px]"}`}>{detail.sub}</p>
            </div>
          </div>
        </div>
        {note && (
          <div className="flex w-full flex-col items-center pt-[14px]">
            <p className="w-[571px] max-w-full text-center font-inter text-[16px] leading-[22.2px] text-[#425e50]">{note}</p>
          </div>
        )}
        <div className="flex w-full flex-col items-center justify-center pt-[24px]">
          <button
            type="button"
            onClick={onClose}
            className="flex h-[47px] min-h-[47px] w-[464px] max-w-full cursor-pointer items-center justify-center rounded-[99px] bg-[#0f1a16] px-[19px] py-[11px] font-inter text-[14px] font-medium text-white"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
