"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="HyClinics home" className={`flex items-center ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/assets/54a05553b49a26cd.svg" alt="" className="h-[28.24px] w-[124px] max-w-none" />
      <span className="-ml-[78px] font-manrope text-[20px] font-bold text-white">HyClinics</span>
    </Link>
  );
}

const links = [
  { href: "/about", label: "About Us" },
  { href: "/faq", label: "FAQs" },
  { href: "/leixir", label: "Leixir" },
];

/** Active page link: bold + underlined (as in the Figma nav). */
function isActive(path: string, href: string) {
  return path === href || path.startsWith(href + "/");
}

export function NavPill() {
  const path = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  const cls = (href: string) =>
    `w-[96px] text-center font-inter text-[15px] leading-[20px] text-white ${isActive(path, href) ? "font-bold underline" : "font-medium"}`;
  const mcls = (href: string) =>
    `block rounded-[14px] px-[16px] py-[14px] font-inter text-[17px] text-white ${isActive(path, href) ? "bg-white/15 font-bold" : "font-medium"}`;
  const all = [{ href: "/services", label: "Services" }, ...links];
  return (
    <>
      {/* Desktop pill */}
      <nav className="relative z-30 hidden h-[62px] items-center gap-[26px] rounded-[32px] bg-[#0f1a1687] pl-[24px] pr-[14px] backdrop-blur-sm lg:flex">
        <Logo className="w-[160px]" />
        <Link href="/services" className={cls("/services")}>Services</Link>
        {links.map((l) => (
          <Link key={l.href} href={l.href} className={cls(l.href)}>{l.label}</Link>
        ))}
        <Link href="/contact" className={`flex h-[48px] min-w-[112px] items-center justify-center rounded-full border px-[24px] font-inter text-[15px] font-medium text-white ${(isActive(path, "/contact") || isActive(path, "/book-a-call")) ? "border-black bg-black" : "border-[#c1d5cc]"}`}>
          Get in touch
        </Link>
        <Link href="/free-audit" className={`flex h-[48px] min-w-[112px] items-center justify-center rounded-full px-[24px] font-inter text-[15px] font-medium ${isActive(path, "/free-audit") ? "bg-[#0f1a16] text-white" : "bg-white text-[#0f1a16]"}`}>
          Free Audit
        </Link>
      </nav>

      {/* Tablet / mobile bar with hamburger */}
      <nav className="relative z-40 w-full max-w-[640px] lg:hidden" aria-label="Main">
        <div className="flex h-[58px] items-center justify-between rounded-[32px] bg-[#0f1a1687] pl-[18px] pr-[8px] backdrop-blur-sm">
          <Logo />
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-white/15 text-white"
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M5 5l12 12M17 5L5 17" /> : <path d="M3 6h16M3 11h16M3 16h16" />}
            </svg>
          </button>
        </div>
        {open && (
          <div className="absolute left-0 right-0 top-[66px] rounded-[24px] bg-[#0f1a16f2] p-[10px] shadow-[0_20px_40px_#0f2b2055] backdrop-blur-md">
            {all.map((l) => (
              <Link key={l.href} href={l.href} className={mcls(l.href)}>{l.label}</Link>
            ))}
            <div className="mt-[8px] flex gap-[8px] p-[6px]">
              <Link href="/contact" className="flex h-[48px] flex-1 items-center justify-center rounded-full border border-[#c1d5cc] font-inter text-[15px] font-medium text-white">Get in touch</Link>
              <Link href="/free-audit" className="flex h-[48px] flex-1 items-center justify-center rounded-full bg-white font-inter text-[15px] font-medium text-[#0f1a16]">Free Audit</Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}

export default function SiteNav() {
  return (
    <div className="relative z-30 flex w-full flex-col items-center pt-[23px]">
      <NavPill />
    </div>
  );
}
