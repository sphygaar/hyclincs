import type { Metadata } from "next";
import LegalPage, { type LegalDoc } from "@/components/LegalPage";
import data from "@/lib/legal.json";

export const metadata: Metadata = { title: "Privacy Policy | HyClinics" };
export default function Page() {
  return <LegalPage doc={data.privacy as unknown as LegalDoc} />;
}
