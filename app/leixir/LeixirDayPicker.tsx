"use client";
import { useState } from "react";
import { Icon } from "@/components/Icons";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];

export default function LeixirDayPicker() {
  const [day, setDay] = useState<string | null>(null);
  const body = encodeURIComponent(
    `Hello,\n\nI'd like to talk about the Leixir x HyClinics program and confirm my eligibility.\nPreferred day: ${day ?? "(not selected)"}\nTime zone: \n\nThank you.`
  );
  return (
    <>
      <p className="mt-[24px] font-inter text-[12px] font-medium text-[#0f1a16]">Which day works best for you?</p>
      <div className="mt-[10px] flex gap-[8px]" role="group" aria-label="Preferred day">
        {days.map((d) => (
          <button key={d} type="button" onClick={() => setDay(d)} aria-pressed={day === d}
            className={`h-[34px] flex-1 rounded-full font-inter text-[12px] font-medium ${day === d ? "bg-[#2f6e59] text-white" : "bg-[#ede8f7] text-[#49336d] hover:bg-[#e2dbf2]"}`}>{d}</button>
        ))}
      </div>
      <a href={`mailto:?subject=${encodeURIComponent("Leixir x HyClinics: program call request")}&body=${body}`}
        className="mt-[20px] flex h-[52px] w-full items-center justify-between rounded-full bg-[#0f1a16] px-[26px] font-inter text-[15px] font-medium text-white">
        <span className="text-[12.75px] font-medium">Draft a call request</span> <Icon name="arrow" className="h-[16px] w-[16px]" />
      </a>
      <p className="mt-[12px] font-inter text-[11px] leading-[16px] text-[#6a7d73]">Send the draft to your Leixir representative with your preferred time and time zone.</p>
    </>
  );
}
