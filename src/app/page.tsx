import Image from "next/image";
import Link from "next/link";
import { HeroSection } from "@/components/hero-section";
import { AcetateExplorer } from "@/components/acetate-explorer";
import { SplitLink } from "@/components/split-link";
import { HeritageTileBorder, LotusDivider } from "@/components/indian-motifs";
import { COLLECTIONS } from "@/data/eka-data";

const JEWEL_ACCENTS = [
  "bg-[#E09132]/15 text-[#9A5B0B] border-[#E09132]/40",
  "bg-[#B83B2E]/12 text-[#B83B2E] border-[#B83B2E]/35",
  "bg-[#136F63]/12 text-[#136F63] border-[#136F63]/35",
];

export default function HomePage() {
  return (
    <>
      {/* Act 1: 100vh Royal Peacock-Obsidian Hero with Jaali Heritage Filigree */}
      <HeroSection />

      {/* Jewel-Toned Indian Palace Tile Inlay Transition */}
      <HeritageTileBorder />

      {/* Act 2: Warm Jaipur Sandstone Editorial Manifesto */}
      <section
        id="manifesto"
        data-surface="light"
        className="bg-jaali-light bg-[#FBF6EE] px-5 py-28 text-[#161214] sm:px-8 sm:py-36"
      >
        <div className="mx-auto max-w-[740px] text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B83B2E]">
            / THE ESSENCE OF EKA
          </span>
          <h2 className="mt-5 text-3xl font-semibold tracking-[-0.03em] sm:text-5xl sm:leading-[1.12]">
            Soul of India.{" "}
            <span className="font-serif font-normal italic text-[#136F63]">
              Finish of Italy.
            </span>
          </h2>
          <p className="mt-7 text-base leading-[1.78] text-[#5A504B] sm:text-lg">
            Like India&apos;s timeless architecture and rich artistic traditions,
            every EKA frame carries unmistakable character—shaped by clinical
            optometrists in Gujarat and refined through Italian eyewear design
            training. Vibrant in heritage, disciplined in proportion, and built
            to travel the world.
          </p>

          <div className="mt-10 flex justify-center">
            <SplitLink
              href="/our-story"
              className="text-lg font-medium text-[#161214] decoration-[#B83B2E] hover:text-[#B83B2E]"
            >
              Our Story &amp; Board →
            </SplitLink>
          </div>

          <div className="mt-20">
            <LotusDivider />
          </div>
        </div>
      </section>

      {/* Act 3: Curated Collections Preview */}
      <section
        data-surface="light"
        className="bg-[#FBF6EE] px-5 pb-28 text-[#161214] sm:px-8 sm:pb-36"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-[700px] text-center">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#136F63]">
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
                className="group flex flex-col rounded-3xl border border-[#161214]/10 bg-white p-4 shadow-[0_10px_32px_rgba(22,18,20,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D4A24C]"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#F3EADC]">
                  <Image
                    src={col.image}
                    alt={col.name}
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="px-1 pt-4">
                  <span
                    className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] ${JEWEL_ACCENTS[idx % JEWEL_ACCENTS.length]}`}
                  >
                    0{idx + 1} · {col.badge}
                  </span>
                  <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-[#161214] transition-colors group-hover:text-[#B83B2E]">
                    {col.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5A504B]">
                    {col.tagline}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-8">
            <SplitLink
              href="/collections"
              className="text-lg font-medium text-[#161214] decoration-[#B83B2E] hover:text-[#B83B2E]"
            >
              Explore All Collections →
            </SplitLink>
            <SplitLink
              href="/oem-studio"
              className="text-lg font-medium text-[#161214] decoration-[#136F63] hover:text-[#136F63]"
            >
              Launch OEM Studio →
            </SplitLink>
          </div>
        </div>
      </section>

      {/* Act 4: Tactile Acetate & Finish Explorer */}
      <section
        data-surface="light"
        className="bg-jaali-light border-t border-[#D4A24C]/25 bg-[#F3EADC] px-5 py-24 text-[#161214] sm:px-8 sm:py-32"
      >
        <AcetateExplorer />

        <div className="mt-16 text-center">
          <SplitLink
            href="/atelier"
            className="text-lg font-medium text-[#161214] decoration-[#B83B2E] hover:text-[#B83B2E]"
          >
            Explore Craft, Factory &amp; Fit →
          </SplitLink>
        </div>
      </section>
    </>
  );
}
