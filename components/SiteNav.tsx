"use client";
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
  const cls = (href: string) =>
    `w-[96px] text-center font-inter text-[15px] leading-[20px] text-white ${isActive(path, href) ? "font-bold underline" : "font-medium"}`;
  return (
    <nav className="relative z-30 flex h-[62px] items-center gap-[26px] rounded-[32px] bg-[#0f1a1687] pl-[24px] pr-[14px] backdrop-blur-sm">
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
  );
}

export default function SiteNav() {
  return (
    <div className="relative z-30 flex w-full flex-col items-center pt-[23px]">
      <NavPill />
    </div>
  );
}
