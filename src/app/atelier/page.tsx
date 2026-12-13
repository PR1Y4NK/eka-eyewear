import type { Metadata } from "next";
import { SignatureBadge } from "@/components/indian-motifs";
import { ManufacturingSection } from "@/components/manufacturing-section";

export const metadata: Metadata = {
  title: "Atelier, CNC Craft & Fit Guide",
  description:
    "Optometrist-led eyewear ergonomics, 10-step CNC cellulose acetate craftsmanship, and our Gujarat factory floor.",
};

export default function AtelierPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 pt-10 sm:px-8 sm:pt-14">
      <SignatureBadge label="ATELIER & CLINICAL FIT" />
      <div className="mt-5 flex flex-col justify-between gap-4 border-b border-[#161214]/18 pb-10 lg:flex-row lg:items-end">
        <h1 className="font-serif text-4xl font-bold leading-[1.06] tracking-[-0.02em] text-[#161214] sm:text-5xl lg:text-[3.5rem]">
          Precision at Every Millimeter
        </h1>
        <p className="max-w-[42ch] text-sm leading-relaxed text-[#524944] sm:text-base lg:text-right">
          Clinical optometry, Italian eyewear design training, and multi-axis
          CNC engineering inside our Gujarat atelier.
        </p>
      </div>

      <div className="pt-12">
        <ManufacturingSection />
      </div>
    </section>
  );
}
