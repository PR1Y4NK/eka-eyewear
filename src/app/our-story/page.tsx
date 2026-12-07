import type { Metadata } from "next";
import { HeritageTileBorder } from "@/components/indian-motifs";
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
        className="bg-jaali-dark bg-[#0E111B] px-5 pb-20 pt-36 text-center text-[#FBF6EE] sm:px-8"
      >
        <div className="mx-auto max-w-3xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E09132]">
            / OUR STORY &amp; LEADERSHIP
          </span>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">
            Rooted in India.{" "}
            <span className="font-serif font-normal italic text-[#E09132]">
              Shaped in Italy.
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-[54ch] text-base leading-relaxed text-[#B2A99F]">
            The people, clinical heritage, and year-by-year factory milestones
            powering EKA Eyewear in Gujarat, India.
          </p>
        </div>
      </section>

      <HeritageTileBorder />

      <section
        data-surface="light"
        className="bg-jaali-light bg-[#FBF6EE] px-5 py-20 text-[#161214] sm:px-8 sm:py-24"
      >
        <FoundersSection />
      </section>
    </>
  );
}
