import Link from "next/link";
import { Logo } from "./SiteNav";

const cols = [
  { title: "Explore", links: [["Services", "/services"], ["About Us", "/about"], ["FAQs", "/faq"], ["Free Audit", "/free-audit"], ["Leixir", "/leixir"]] },
  { title: "Services", links: [["Dental SEO", "/services/dental-seo"], ["Google Business Profile Management", "/services/google-business-profile-management"], ["Website Design & Development", "/services/website-design-development"], ["AI Search Visibility", "/services/ai-search-visibility"], ["Local Listings & Visibility", "/services/local-listings-visibility"], ["Social Media Management", "/services/social-media-management"], ["Monthly Performance Reports", "/services/monthly-performance-reports"]] },
  { title: "Specialty Marketing", links: [["Orthodontic Digital Marketing", "/specialties/orthodontic-digital-marketing"], ["Endodontist Marketing", "/specialties/endodontist-marketing"], ["Periodontist Marketing", "/specialties/periodontist-marketing"], ["Oral Surgeon Marketing", "/specialties/oral-surgeon-marketing"], ["Pediatric Dentist Marketing", "/specialties/pediatric-dentist-marketing"]] },
];

export default function SiteFooter() {
  return (
    <footer className="w-full bg-[#0f1a16] text-white">
      <div className="mx-auto w-full max-w-[1249px] px-[20px] pb-[30px] pt-[40px] lg:px-0 lg:pt-[64px]">
        <div className="grid grid-cols-[343px_197px_356px_1fr] gap-y-[28px] lg:gap-y-0">
          <div>
            <Logo />
            <p className="mt-[8px] font-inter text-[16px] text-[#c1d5cc]">Good care deserves to be found.</p>
            <div className="mt-[20px] flex gap-[8px]">
              <Link href="/free-audit" className="flex h-[38px] items-center rounded-full bg-[#fbfdfc] px-[15px] font-inter text-[13px] font-medium text-[#0f1a16]">Free Audit</Link>
              <Link href="/contact" className="flex h-[38px] items-center rounded-full border border-[#668478] px-[15px] font-inter text-[13px] font-medium text-white">Get in touch</Link>
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h3 className="font-inter text-[15px] font-medium text-white">{c.title}</h3>
              <ul className="mt-[14px] flex flex-col gap-[13px]">
                {c.links.map(([l, h]) => (
                  <li key={l}><Link href={h} className="font-inter text-[14px] leading-[17px] text-[#c1d5cc] hover:text-white">{l}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-[44px] flex items-center justify-between border-t border-[#26382f] pt-[14px] font-inter text-[12px] text-[#c1d5cc]">
          <span>© 2026 HyClinics</span>
          <div className="flex items-center gap-[20px]">
            <a href="https://www.instagram.com/hyclinics/" target="_blank" rel="noreferrer">Instagram</a>
            <a href="http://facebook.com/people/HyClinics/61595463295738/" target="_blank" rel="noreferrer">Facebook</a>
            <span className="h-[14px] w-px bg-[#668478]" />
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
