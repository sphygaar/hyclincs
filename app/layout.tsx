import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "./globals.css";

export const metadata: Metadata = {
  title: "HyClinics | Dental marketing for practices that deserve to be known",
  description:
    "We help nearby patients find and choose your practice on Google Search, Maps and AI.",
};

const fit = `(function(){function f(){var w=window.innerWidth,d=document.documentElement;d.style.zoom=(w>=1024&&w<1441)?String(w/1441):"";}f();window.addEventListener("resize",f);})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased"><script dangerouslySetInnerHTML={{ __html: fit }} />{children}</body>
    </html>
  );
}
