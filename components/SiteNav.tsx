"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import HyClinicsButton from "@/components/hyclinics-button/HyClinicsButton";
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
    `group w-[96px] text-center font-inter text-[15px] leading-[20px] text-white ${isActive(path, href) ? "font-bold" : "font-medium"}`;
  const ul = (href: string) => (
    <span className={`absolute -bottom-[4px] left-0 h-[1.5px] w-full origin-left rounded-full bg-white transition-transform duration-300 ease-out group-hover:scale-x-100 ${isActive(path, href) ? "scale-x-100" : "scale-x-0"}`} />
  );
  const label = (href: string, text: string) => <span className="relative inline-block">{text}{ul(href)}</span>;
  const mcls = (href: string) =>
    `block rounded-[14px] px-[16px] py-[14px] font-inter text-[17px] text-white ${isActive(path, href) ? "bg-white/15 font-bold" : "font-medium"}`;
  const all = [{ href: "/services", label: "Services" }, ...links];
  return (
    <>
      {/* Desktop pill */}
      <nav className="relative z-30 hidden h-[62px] items-center gap-[26px] rounded-[32px] bg-[#0f1a1687] pl-[24px] pr-[14px] backdrop-blur-sm lg:flex">
        <Logo className="w-[160px]" />
        <Link href="/services" className={cls("/services")}>{label("/services", "Services")}</Link>
        {links.map((l) => (
          <Link key={l.href} href={l.href} className={cls(l.href)}>{label(l.href, l.label)}</Link>
        ))}
        <HyClinicsButton href="/contact" variant={isActive(path, "/contact") || isActive(path, "/book-a-call") ? "black" : "secondary"}>Get in touch</HyClinicsButton>
        <HyClinicsButton href="/free-audit" variant={isActive(path, "/free-audit") ? "black" : "primary"}>Free Audit</HyClinicsButton>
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
              <HyClinicsButton href="/contact" variant="secondary" className="flex-1">Get in touch</HyClinicsButton>
              <HyClinicsButton href="/free-audit" className="flex-1">Free Audit</HyClinicsButton>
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
