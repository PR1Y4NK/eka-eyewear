import type { Metadata } from "next";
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
        className="bg-[#14100E] px-5 pb-20 pt-36 text-center text-[#F7F3EC] sm:px-8"
      >
        <div className="mx-auto max-w-3xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C59B5F]">
            / OEM &amp; PRIVATE-LABEL STUDIO
          </span>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">
            Your Brand.{" "}
            <span className="font-serif font-normal italic text-[#C59B5F]">
              Our Atelier.
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-[54ch] text-base leading-relaxed text-[#A89F96]">
            Preview how your optical brand&apos;s identity translates onto our
            Italian-proportioned cellulose acetate silhouettes before requesting
            physical prototypes.
          </p>
        </div>
      </section>

      <section
        data-surface="light"
        className="bg-[#F7F3EC] px-5 py-20 text-[#14100E] sm:px-8 sm:py-24"
      >
        <OemStudio />
      </section>
    </>
  );
}
