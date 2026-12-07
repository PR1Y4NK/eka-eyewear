import type { Metadata } from "next";
import { HeritageTileBorder } from "@/components/indian-motifs";
import { ManufacturingSection } from "@/components/manufacturing-section";

export const metadata: Metadata = {
  title: "Atelier, CNC Craft & Fit Guide",
  description:
    "Optometrist-led eyewear ergonomics, 10-step CNC cellulose acetate craftsmanship, and export readiness from EKA Eyewear.",
};

export default function AtelierPage() {
  return (
    <>
      <section
        data-surface="dark"
        className="bg-jaali-dark bg-[#0E111B] px-5 pb-20 pt-36 text-center text-[#FBF6EE] sm:px-8"
      >
        <div className="mx-auto max-w-3xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E09132]">
            / ATELIER &amp; CLINICAL FIT
          </span>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">
            Precision{" "}
            <span className="font-serif font-normal italic text-[#E09132]">
              at Every Millimeter.
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-[54ch] text-base leading-relaxed text-[#B2A99F]">
            Discover how clinical optometry, Italian design training, and
            multi-axis CNC engineering converge inside our Gujarat atelier.
          </p>
        </div>
      </section>

      <HeritageTileBorder />

      <section
        data-surface="light"
        className="bg-jaali-light bg-[#FBF6EE] px-5 py-20 text-[#161214] sm:px-8 sm:py-24"
      >
        <ManufacturingSection />
      </section>
    </>
  );
}
