import type { Metadata } from "next";
import { FoundersSection } from "@/components/founders-section";

export const metadata: Metadata = {
  title: "Our Story & Board of Directors",
  description:
    "Meet the four optometrists and optical industry leaders behind EKA Eyewear, and explore our year-by-year factory journey in Gujarat, India.",
};

export default function OurStoryPage() {
  return (
    <>
      <section
        data-surface="dark"
        className="bg-[#14100E] px-5 pb-20 pt-36 text-center text-[#F7F3EC] sm:px-8"
      >
        <div className="mx-auto max-w-3xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C59B5F]">
            / OUR STORY &amp; LEADERSHIP
          </span>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">
            Rooted in Optometry.{" "}
            <span className="font-serif font-normal italic text-[#C59B5F]">
              Shaped in Italy.
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-[54ch] text-base leading-relaxed text-[#A89F96]">
            The people, clinical heritage, and year-by-year factory milestones
            powering EKA Eyewear in Gujarat, India.
          </p>
        </div>
      </section>

      <section
        data-surface="light"
        className="bg-[#F7F3EC] px-5 py-20 text-[#14100E] sm:px-8 sm:py-24"
      >
        <FoundersSection />
      </section>
    </>
  );
}
