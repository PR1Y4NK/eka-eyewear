import Image from "next/image";
import Link from "next/link";
import { HeroSection } from "@/components/hero-section";
import { AcetateExplorer } from "@/components/acetate-explorer";
import { SplitLink } from "@/components/split-link";
import { HeritageTileBorder, LotusDivider } from "@/components/indian-motifs";
import { COLLECTIONS } from "@/data/eka-data";

const JEWEL_ACCENTS = [
  { text: "text-[#0F7B6C]", border: "group-hover:bg-[#0F7B6C]" },
  { text: "text-[#C26A0A]", border: "group-hover:bg-[#F2992E]" },
  { text: "text-[#C83E2B]", border: "group-hover:bg-[#C83E2B]" },
];

export default function HomePage() {
  return (
    <>
      {/* Act 1: Royal Peacock-Obsidian Hero with 45° Chamfered Focal Frame */}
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
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C83E2B]">
            THE ESSENCE OF EKA
          </span>
          <h2 className="mt-5 text-3xl font-semibold tracking-[-0.03em] sm:text-5xl sm:leading-[1.12]">
            Soul of India.{" "}
            <span className="font-serif font-normal italic text-[#0F7B6C]">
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
              className="text-lg font-medium text-[#161214] decoration-[#C83E2B] hover:text-[#C83E2B]"
            >
              Our Story &amp; Board →
            </SplitLink>
          </div>

          <div className="mt-20">
            <LotusDivider />
          </div>
        </div>
      </section>

      {/* Act 3: 45° Chamfered Architectural Collections Preview (Concept 1) */}
      <section
        data-surface="light"
        className="bg-[#FBF6EE] px-5 pb-28 text-[#161214] sm:px-8 sm:pb-36"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-[700px] text-center">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#0F7B6C]">
              SIGNATURE SERIES
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              Three Architectural Collections
            </h2>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {COLLECTIONS.map((col, idx) => {
              const accent = JEWEL_ACCENTS[idx % JEWEL_ACCENTS.length];
              return (
                <Link
                  key={col.id}
                  href="/collections"
                  className={`chamfer-lg group block bg-[#0E111B]/22 p-[1px] transition-all duration-300 hover:-translate-y-1 ${accent.border}`}
                >
                  <div className="chamfer-lg flex h-full flex-col justify-between bg-white p-5">
                    <div>
                      <div className="chamfer-md relative aspect-[4/3] overflow-hidden bg-[#F3EADC]">
                        <Image
                          src={col.image}
                          alt={col.name}
                          fill
                          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      </div>
                      <div className="pt-5">
                        <span
                          className={`block font-mono text-[10px] uppercase tracking-[0.2em] ${accent.text}`}
                        >
                          0{idx + 1} · {col.badge}
                        </span>
                        <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#161214] transition-colors group-hover:text-[#C83E2B]">
                          {col.name}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#5A504B]">
                          {col.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 border-t border-[#0E111B]/10 pt-4">
                      <span className="chamfer-sm inline-flex items-center gap-2 bg-[#0E111B] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#FBF6EE] transition-colors group-hover:bg-[#C83E2B]">
                        INSPECT →
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-8">
            <SplitLink
              href="/collections"
              className="text-lg font-medium text-[#161214] decoration-[#C83E2B] hover:text-[#C83E2B]"
            >
              Explore All Collections →
            </SplitLink>
            <SplitLink
              href="/oem-studio"
              className="text-lg font-medium text-[#161214] decoration-[#0F7B6C] hover:text-[#0F7B6C]"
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
            className="text-lg font-medium text-[#161214] decoration-[#C83E2B] hover:text-[#C83E2B]"
          >
            Explore Craft, Factory &amp; Fit →
          </SplitLink>
        </div>
      </section>
    </>
  );
}
