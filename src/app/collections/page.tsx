import type { Metadata } from "next";
import { SignatureBadge } from "@/components/indian-motifs";
import { CollectionsShowcase } from "@/components/collections-showcase";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore EKA Eyewear's hand-sculpted 8mm cellulose acetate collections defined by architectural 45° bevels.",
};

export default function CollectionsPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 pt-10 sm:px-8 sm:pt-14">
      <SignatureBadge label="OPTICAL ARCHIVE" />
      <div className="mt-5 flex flex-col justify-between gap-4 border-b border-[#161214]/18 pb-10 lg:flex-row lg:items-end">
        <h1 className="font-serif text-4xl font-bold leading-[1.06] tracking-[-0.02em] text-[#161214] sm:text-5xl lg:text-[3.5rem]">
          Engineered in Cellulose Acetate
        </h1>
        <p className="max-w-[40ch] text-sm leading-relaxed text-[#524944] sm:text-base lg:text-right">
          Italian-trained proportions crafted in Gujarat. Inspect optical specs
          or curate a physical Sample Kit for your store.
        </p>
      </div>

      <div className="pt-10">
        <CollectionsShowcase />
      </div>
    </section>
  );
}
