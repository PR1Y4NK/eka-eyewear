import type { Metadata } from "next";
import { SignatureBadge } from "@/components/indian-motifs";
import { FoundersSection } from "@/components/founders-section";

export const metadata: Metadata = {
  title: "Our Story & Board of Directors",
  description:
    "Meet the four optometrists and optical industry leaders behind EKA Eyewear, and explore our year-by-year factory history in Gujarat, India.",
};

export default function OurStoryPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 pt-10 sm:px-8 sm:pt-14">
      <SignatureBadge label="OUR STORY & LEADERSHIP" />
      <div className="mt-5 flex flex-col justify-between gap-4 border-b border-[#161214]/18 pb-10 lg:flex-row lg:items-end">
        <h1 className="font-serif text-4xl font-bold leading-[1.06] tracking-[-0.02em] text-[#161214] sm:text-5xl lg:text-[3.5rem]">
          Rooted in India. Shaped in Italy.
        </h1>
        <p className="max-w-[42ch] text-sm leading-relaxed text-[#524944] sm:text-base lg:text-right">
          The four-member Board of Directors, clinical heritage, and
          year-by-year milestones of our Gujarat atelier.
        </p>
      </div>

      <div className="pt-12">
        <FoundersSection />
      </div>
    </section>
  );
}
