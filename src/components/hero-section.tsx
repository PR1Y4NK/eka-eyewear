import React from "react";
import Image from "next/image";
import Link from "next/link";
import { SplitLink, SplitText } from "@/components/split-link";
import { LotusDivider } from "@/components/indian-motifs";

/**
 * Concept 1 — Option B Centered Editorial Stack + 45° Faceted Bevel Geometry
 * Pure Server Component (0ms JS blocking), Royal Peacock-Obsidian (#0E111B),
 * Jaipur Sandstone (#FBF6EE), Marigold Saffron (#F2992E), Sindoor (#C83E2B).
 */
export function HeroSection() {
  return (
    <section
      data-surface="dark"
      className="bg-jaali-dark relative flex w-full flex-col items-center bg-[#0E111B] px-5 pb-20 pt-32 text-center text-[#FBF6EE] sm:px-8 sm:pb-24 sm:pt-36"
    >
      {/* Upper Center: Crisp Editorial Typography & Visual Hierarchy */}
      <div className="mx-auto max-w-3xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#F2992E]">
          OPTOMETRIST-FOUNDED EYEWEAR ATELIER
        </p>

        <h1 className="mt-6 text-5xl font-semibold leading-[1.04] tracking-[-0.035em] text-[#FBF6EE] sm:text-6xl lg:text-[4.75rem]">
          Made in India.{" "}
          <span className="font-serif font-normal italic text-[#F2992E]">
            Styled in Italy.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-[48ch] text-base leading-[1.75] text-[#D2C9BE] sm:text-lg">
          An optometrist-founded cellulose acetate eyewear atelier where vibrant
          Indian craftsmanship meets Italian design discipline—crafted for
          optical houses worldwide.
        </p>

        <div className="mt-8">
          <LotusDivider dark />
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
          <Link
            href="/collections"
            className="chamfer-sm group inline-flex items-center justify-center bg-[#F2992E] px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0E111B] transition-colors hover:bg-[#FFA83E] active:scale-[0.98]"
          >
            <SplitText text="EXPLORE COLLECTIONS →" />
          </Link>
          <SplitLink
            href="/oem-studio"
            className="font-mono text-xs uppercase tracking-[0.18em] text-[#FBF6EE] decoration-[#C83E2B] hover:text-[#F2992E]"
          >
            OEM STUDIO →
          </SplitLink>
        </div>
      </div>

      {/* Lower Center: Single Commanding 45° Chamfered Focal Frame */}
      <div className="mx-auto mt-14 w-full max-w-5xl sm:mt-16">
        <div className="chamfer-lg bg-[#F2992E]/45 p-[1px]">
          <div className="chamfer-lg relative aspect-[4/3] w-full overflow-hidden bg-[#151B2E] sm:aspect-[16/9] lg:aspect-[21/10]">
            <Image
              src="/images/hero-acetate.jpg"
              alt="Handcrafted cellulose acetate optical frame by EKA Eyewear"
              fill
              priority
              fetchPriority="high"
              quality={82}
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
