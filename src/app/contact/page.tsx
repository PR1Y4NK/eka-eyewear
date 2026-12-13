import type { Metadata } from "next";
import { SignatureBadge } from "@/components/indian-motifs";
import { PartnerForm } from "@/components/partner-form";

export const metadata: Metadata = {
  title: "Partner With Us (B2B / OEM)",
  description:
    "Connect with EKA Eyewear's global B2B desk for wholesale collections, private-label OEM manufacturing, and physical sample kits.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 pt-10 sm:px-8 sm:pt-14">
      <SignatureBadge label="PARTNER WITH US" />
      <div className="mt-5 flex flex-col justify-between gap-4 border-b border-[#161214]/18 pb-10 lg:flex-row lg:items-end">
        <h1 className="font-serif text-4xl font-bold leading-[1.06] tracking-[-0.02em] text-[#161214] sm:text-5xl lg:text-[3.5rem]">
          Let&apos;s Craft Together
        </h1>
        <p className="max-w-[42ch] text-sm leading-relaxed text-[#524944] sm:text-base lg:text-right">
          Reach our Gujarat trade desk via direct inquiry, private catalog
          verification, or WhatsApp Business.
        </p>
      </div>

      <div className="pt-12">
        <PartnerForm />
      </div>
    </section>
  );
}
