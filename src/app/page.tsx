import Image from "next/image";
import Link from "next/link";
import { HeroSection } from "@/components/hero-section";
import { AcetateExplorer } from "@/components/acetate-explorer";
import { SplitLink } from "@/components/split-link";
import { COLLECTIONS } from "@/data/eka-data";

export default function HomePage() {
  return (
    <>
      {/* Act 1: 100vh Deep Espresso Hero */}
      <HeroSection />

      {/* Act 2: Warm Alabaster Editorial Manifesto (Olta Nachfolge cadence) */}
      <section
        id="manifesto"
        data-surface="light"
        className="bg-[#F7F3EC] px-5 py-28 text-[#14100E] sm:px-8 sm:py-36"
      >
        <div className="mx-auto max-w-[720px] text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B85D3B]">
            / THE ESSENCE
          </span>
          <h2 className="mt-5 text-3xl font-semibold tracking-[-0.03em] sm:text-5xl sm:leading-[1.12]">
            Indian Craftsmanship.{" "}
            <span className="font-serif font-normal italic text-[#B85D3B]">
              Italian Discipline.
            </span>
          </h2>
          <p className="mt-7 text-base leading-[1.75] text-[#5C524B] sm:text-lg">
            EKA Eyewear was founded in Gujarat by clinical optometrists with
            formal eyewear design training in Italy. Every frame balances
            anatomical fit science with European proportion—crafted from
            seasoned plant-based cellulose acetate and 5-barrel precision hinges
            for optical houses worldwide.
          </p>

          <div className="mt-10 flex justify-center">
            <SplitLink
              href="/our-story"
              className="text-lg font-medium text-[#14100E] decoration-[#B85D3B] hover:text-[#B85D3B]"
            >
              Our Story &amp; Board →
            </SplitLink>
          </div>

          {/* Minimal organic wave divider */}
          <div className="mt-20 flex justify-center" aria-hidden="true">
            <svg
              viewBox="0 0 180 16"
              fill="none"
              className="wave-divider text-[#14100E]"
            >
              <path
                d="M2 8C22 2 42 14 62 8C82 2 102 14 122 8C142 2 162 14 178 8"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* Act 3: Curated Collections Preview (Cleanly links to /collections & /oem-studio) */}
      <section
        data-surface="light"
        className="bg-[#F7F3EC] px-5 pb-28 text-[#14100E] sm:px-8 sm:pb-36"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-[700px] text-center">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B85D3B]">
              / SIGNATURE SERIES
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              Three Architectural Collections
            </h2>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {COLLECTIONS.map((col, idx) => (
              <Link
                key={col.id}
                href="/collections"
                className="group flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#14100E]/12 bg-[#EFE9DE]">
                  <Image
                    src={col.image}
                    alt={col.name}
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <span className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#B85D3B]">
                  0{idx + 1} · {col.badge}
                </span>
                <h3 className="mt-1 text-xl font-semibold tracking-tight text-[#14100E] group-hover:text-[#B85D3B] transition-colors">
                  {col.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C524B]">
                  {col.tagline}
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-8">
            <SplitLink
              href="/collections"
              className="text-lg font-medium text-[#14100E] decoration-[#B85D3B] hover:text-[#B85D3B]"
            >
              Explore All Collections →
            </SplitLink>
            <SplitLink
              href="/oem-studio"
              className="text-lg font-medium text-[#14100E] decoration-[#14100E]/40 hover:text-[#B85D3B]"
            >
              Launch OEM Studio →
            </SplitLink>
          </div>
        </div>
      </section>

      {/* Act 4: Tactile Acetate & Finish Explorer */}
      <section
        data-surface="light"
        className="border-t border-[#14100E]/10 bg-[#EFE9DE] px-5 py-24 text-[#14100E] sm:px-8 sm:py-32"
      >
        <AcetateExplorer />

        <div className="mt-16 text-center">
          <SplitLink
            href="/atelier"
            className="text-lg font-medium text-[#14100E] decoration-[#B85D3B] hover:text-[#B85D3B]"
          >
            Explore Craft &amp; Clinical Fit →
          </SplitLink>
        </div>
      </section>
    </>
  );
}
