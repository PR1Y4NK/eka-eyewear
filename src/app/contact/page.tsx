import type { Metadata } from "next";
import { PartnerForm } from "@/components/partner-form";

export const metadata: Metadata = {
  title: "Partner With Us (B2B / OEM)",
  description:
    "Connect with EKA Eyewear for private-label OEM eyewear manufacturing, wholesale collections, and sample kits.",
};

export default function ContactPage() {
  return (
    <div className="pt-4">
      <PartnerForm />
    </div>
  );
}
