import type { Metadata } from "next";
import { SignatureBadge } from "@/components/indian-motifs";
import { OemStudio } from "@/components/oem-studio";

export const metadata: Metadata = {
  title: "OEM & Private-Label Studio",
  description:
    "Configure private-label cellulose acetate eyewear with custom temple laser engraving, finishes, and packaging from EKA Eyewear.",
};

export default function OemStudioPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 pt-10 sm:px-8 sm:pt-14">
      <SignatureBadge label="OEM & PRIVATE-LABEL STUDIO" />
      <div className="mt-5 flex flex-col justify-between gap-4 border-b border-[#161214]/18 pb-10 lg:flex-row lg:items-end">
        <h1 className="font-serif text-4xl font-bold leading-[1.06] tracking-[-0.02em] text-[#161214] sm:text-5xl lg:text-[3.5rem]">
          Your Brand. Our Atelier.
        </h1>
        <p className="max-w-[42ch] text-sm leading-relaxed text-[#524944] sm:text-base lg:text-right">
          Preview how your optical house identity translates onto our 8–10mm
          cellulose acetate silhouettes before physical prototyping.
        </p>
      </div>

      <div className="pt-10">
        <OemStudio />
      </div>
    </section>
  );
}
