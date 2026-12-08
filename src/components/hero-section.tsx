import React from "react";
import Image from "next/image";
import { SplitLink } from "@/components/split-link";
import { LotusDivider } from "@/components/indian-motifs";

/**
 * Option B — Centered Editorial Stack Hero (Pure Server Component)
 * Zero JS hydration blocking, instant LCP, vibrant yet disciplined Indian royal palette
 * (#0E111B Peacock-Obsidian, #FBF6EE Jaipur Sandstone, #F2992E Marigold Saffron, #C83E2B Sindoor),
 * subtle Indian jaali hairline, zero generic gradients or unnecessary cards.
 */
export function HeroSection() {
  return (
    <section
      data-surface="dark"
      className="bg-jaali-dark relative flex w-full flex-col items-center bg-[#0E111B] px-5 pb-20 pt-32 text-center text-[#FBF6EE] sm:px-8 sm:pb-24 sm:pt-36"
    >
      {/* Upper Center: Crisp Editorial Typography & Visual Hierarchy */}
      <div className="mx-auto max-w-3xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#F2992E]">
          / OPTOMETRIST-FOUNDED EYEWEAR ATELIER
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

        <div className="mt-8 flex flex-wrap items-center justify-center gap-8">
          <SplitLink
            href="/collections"
            className="text-base font-medium text-[#FBF6EE] decoration-[#F2992E] hover:text-[#F2992E] sm:text-lg"
          >
            Explore Collections →
          </SplitLink>
          <SplitLink
            href="/oem-studio"
            className="text-base font-medium text-[#F2992E] decoration-[#C83E2B] hover:text-[#FBF6EE] sm:text-lg"
          >
            OEM Studio →
          </SplitLink>
        </div>
      </div>

      {/* Lower Center: Single Commanding Visual Focal Point (Zero Cards, Zero Overlays) */}
      <div className="mx-auto mt-14 w-full max-w-5xl sm:mt-16">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#F2992E]/40 bg-[#151B2E] sm:aspect-[16/9] lg:aspect-[21/10]">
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
    </section>
  );
}
