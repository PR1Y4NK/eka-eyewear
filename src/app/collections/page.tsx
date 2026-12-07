import type { Metadata } from "next";
import { CollectionsShowcase } from "@/components/collections-showcase";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore EKA Eyewear's Fusion of Two Colors, Matt Finish, and Basics cellulose acetate collections.",
};

export default function CollectionsPage() {
  return (
    <>
      <section
        data-surface="dark"
        className="bg-[#14100E] px-5 pb-20 pt-36 text-center text-[#F7F3EC] sm:px-8"
      >
        <div className="mx-auto max-w-3xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C59B5F]">
            / COLLECTIONS
          </span>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">
            Engineered in{" "}
            <span className="font-serif font-normal italic text-[#C59B5F]">
              Cellulose Acetate.
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-[54ch] text-base leading-relaxed text-[#A89F96]">
            Italian-trained proportions crafted in Gujarat. Inspect optical
            specs, compare finishes, or curate a physical Sample Kit for your
            optical store.
          </p>
        </div>
      </section>

      <section
        data-surface="light"
        className="bg-[#F7F3EC] px-5 py-20 text-[#14100E] sm:px-8 sm:py-24"
      >
        <CollectionsShowcase />
      </section>
    </>
  );
}
