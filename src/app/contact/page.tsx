import type { Metadata } from "next";
import { HeritageTileBorder } from "@/components/indian-motifs";
import { PartnerForm } from "@/components/partner-form";

export const metadata: Metadata = {
  title: "Partner With Us (B2B / OEM)",
  description:
    "Connect with EKA Eyewear's global B2B desk for wholesale collections, private-label OEM manufacturing, and physical sample kits.",
};

export default function ContactPage() {
  return (
    <>
      <section
        data-surface="dark"
        className="bg-jaali-dark bg-[#0E111B] px-5 pb-20 pt-36 text-center text-[#FBF6EE] sm:px-8"
      >
        <div className="mx-auto max-w-3xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#F2992E]">
            / PARTNER WITH US
          </span>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">
            Let&apos;s Craft{" "}
            <span className="font-serif font-normal italic text-[#F2992E]">
              Together.
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-[54ch] text-base leading-relaxed text-[#B2A99F]">
            Reach our Gujarat trade desk via direct inquiry, private catalog
            verification, or WhatsApp Business.
          </p>
        </div>
      </section>

      <HeritageTileBorder />

      <section
        data-surface="light"
        className="bg-jaali-light bg-[#FBF6EE] px-5 py-20 text-[#161214] sm:px-8 sm:py-24"
      >
        <PartnerForm />
      </section>
    </>
  );
}
