import React from "react";
import Image from "next/image";
import { SplitLink } from "@/components/split-link";

/**
 * Pure Server Component Hero — 0ms JS hydration blocking, instant LCP,
 * zero blur-orb GPU stalls, left-aligned editorial typography + commanding focal image.
 */
export function HeroSection() {
  return (
    <section
      data-surface="dark"
      className="bg-jaali-dark relative flex min-h-[92vh] w-full items-center bg-[#0E111B] px-5 pb-16 pt-28 text-[#FBF6EE] sm:px-8 sm:pt-32 lg:min-h-screen"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left-Aligned Editorial Typography (55%) */}
        <div className="text-left lg:col-span-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E09132]">
            / GUJARAT, INDIA · EST. 2021
          </p>

          <h1 className="mt-6 text-5xl font-semibold leading-[1.04] tracking-[-0.035em] text-[#FBF6EE] sm:text-6xl lg:text-[4.5rem]">
            Made in India.
            <span className="mt-1 block font-serif font-normal italic text-[#E09132]">
              Styled in Italy.
            </span>
          </h1>

          <p className="mt-7 max-w-[46ch] text-base leading-[1.75] text-[#C6BEB4] sm:text-lg">
            An optometrist-founded cellulose acetate eyewear atelier where
            Indian craftsmanship meets Italian design discipline—built for
            optical houses around the world.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-8">
            <SplitLink
              href="/collections"
              className="text-base font-medium text-[#FBF6EE] decoration-[#E09132] hover:text-[#E09132] sm:text-lg"
            >
              Explore Collections →
            </SplitLink>
            <SplitLink
              href="/oem-studio"
              className="text-base font-medium text-[#B2A99F] decoration-[#B2A99F]/40 hover:text-[#FBF6EE] sm:text-lg"
            >
              OEM Studio →
            </SplitLink>
          </div>
        </div>

        {/* Right: Single Commanding Visual Focal Point (45%) — Zero Clutter, Zero Cards */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#D4A24C]/25 bg-[#151B2E] lg:aspect-[5/4]">
            <Image
              src="/images/hero-acetate.jpg"
              alt="Handcrafted cellulose acetate optical frame by EKA Eyewear"
              fill
              priority
              fetchPriority="high"
              quality={82}
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 48vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
