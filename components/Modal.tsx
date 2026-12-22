"use client";

import { Icon } from "./Icons";

/** Confirmation pop-up. `booking` and `audit` follow the two separate Figma frames. */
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
      className={`fixed inset-0 z-50 flex justify-center bg-[#0d22194f] ${booking ? "items-center" : "items-start pt-[min(222px,16vh)]"}`}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={`relative flex flex-col items-center rounded-[24px] border border-[#d4e3d9] bg-white ${booking ? "w-[540px] px-[37px] pb-[31px] pt-[32px]" : "w-[555px] px-[37px] pb-[32px] pt-[31px]"} max-w-[calc(100vw-32px)]`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className={`absolute top-[15px] flex size-[34px] items-center justify-center rounded-[17px] border border-[#dce8e1] bg-[#f6faf7] text-[22px] text-[#335c4a] ${booking ? "right-[15px]" : "right-[17px]"}`}
        >
          <Icon name="x" className="block size-[1em]" />
        </button>
        <span className="flex size-[58px] items-center justify-center rounded-[29px] border border-[#d0e4d6] text-[28px] text-[#255a43]">
          <Icon name="check" className="block size-[1em]" />
        </span>
        <h2
          className={`pt-[15px] text-center font-manrope font-bold text-[#172b23] ${booking ? "text-[40px] leading-[46px] tracking-[-1.6px]" : "text-[38px] leading-[43.7px] tracking-[-1.444px] text-[#152b23]"}`}
        >
          {title}
        </h2>
        {booking ? (
          <p className="pt-[7px] text-center font-inter text-[19px] font-bold leading-[28.12px] text-[#172b23]">{subtitle}</p>
        ) : (
          <p className="w-[411px] max-w-full pt-[11px] text-center font-inter text-[16px] leading-[24px] text-[#4d6559]">{subtitle}</p>
        )}
        <div className="w-full pt-[22px]">
          <div
            className={`flex w-full items-center border border-[#d9e9df] bg-[#edf5ef] ${booking ? "gap-[14px] rounded-[13px] px-[16px] py-[14px]" : "gap-[12px] rounded-[12px] px-[14px] py-[12px]"}`}
          >
            {booking ? (
              <span className="flex h-[41px] w-[39px] shrink-0 items-center justify-center rounded-[9px] bg-[#dfede4] text-[20px] text-[#2b604b]">
                <Icon name="cal" className="block size-[1em]" />
              </span>
            ) : (
              <span className="flex size-[36px] shrink-0 items-center justify-center rounded-[8px] bg-[#dcece1] text-[20px] text-[#2b604b]">
                <Icon name="mail" className="block size-[1em]" />
              </span>
            )}
            <div className="flex flex-col text-left">
              <p className={`font-inter font-bold text-[#172b23] ${booking ? "text-[15px] leading-[22.2px]" : "text-[14px] leading-[21px] text-[#152b23]"}`}>{detail.title}</p>
              <p className={`font-inter ${booking ? "pt-[2px] text-[14px] leading-[20.72px] text-[#4b6557]" : "text-[13px] leading-[19.5px] text-[#4b6557]"}`}>{detail.sub}</p>
            </div>
          </div>
        </div>
        {note && <p className="w-[385px] max-w-full pt-[14px] text-center font-inter text-[15px] leading-[22.2px] text-[#425e50]">{note}</p>}
        <div className={`w-full ${booking ? "pt-[24px]" : "pt-[20px]"}`}>
          <button
            type="button"
            onClick={onClose}
            className={`flex w-full items-center justify-center rounded-full px-[19px] py-[11px] font-inter text-[14px] text-white ${booking ? "h-[47px] bg-[#102019] font-[650] leading-[20.72px]" : "h-[48px] bg-[#11251d] font-bold leading-[21px]"}`}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
