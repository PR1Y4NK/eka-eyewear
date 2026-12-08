import type { Metadata } from "next";
import { HeritageTileBorder } from "@/components/indian-motifs";
import { OemStudio } from "@/components/oem-studio";

export const metadata: Metadata = {
  title: "OEM & Private-Label Studio",
  description:
    "Configure private-label cellulose acetate eyewear with custom temple laser engraving, finishes, and packaging from EKA Eyewear.",
};

export default function OemStudioPage() {
  return (
    <>
      <section
        data-surface="dark"
        className="bg-jaali-dark bg-[#0E111B] px-5 pb-20 pt-36 text-center text-[#FBF6EE] sm:px-8"
      >
        <div className="mx-auto max-w-3xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#F2992E]">
            / OEM &amp; PRIVATE-LABEL STUDIO
          </span>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">
            Your Brand.{" "}
            <span className="font-serif font-normal italic text-[#F2992E]">
              Our Atelier.
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-[54ch] text-base leading-relaxed text-[#B2A99F]">
            Preview how your optical brand&apos;s identity translates onto our
            Italian-proportioned cellulose acetate silhouettes before requesting
            physical prototypes.
          </p>
        </div>
      </section>

      <HeritageTileBorder />

      <section
        data-surface="light"
        className="bg-jaali-light bg-[#FBF6EE] px-5 py-20 text-[#161214] sm:px-8 sm:py-24"
      >
        <OemStudio />
      </section>
    </>
  );
}
