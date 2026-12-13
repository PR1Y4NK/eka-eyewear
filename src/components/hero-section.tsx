import React from "react";
import Image from "next/image";
import Link from "next/link";
import { SignatureBadge } from "@/components/indian-motifs";

const ARCHITECTURAL_CARDS = [
  {
    index: "01",
    accentLabel: "PEACOCK EMERALD",
    accentHex: "#0F7B6C",
    title: "Stepwell Square",
    specs: "EMERALD & CRYSTAL · 8MM ACETATE · 45° BEVEL",
    image: "/images/collection-fusion.jpg",
    href: "/collections",
  },
  {
    index: "02",
    accentLabel: "MARIGOLD SAFFRON",
    accentHex: "#E5941A",
    title: "Monolith Rectangular",
    specs: "MATTE OBSIDIAN · 8MM ACETATE · 45° BEVEL",
    image: "/images/collection-matt.jpg",
    href: "/collections",
  },
  {
    index: "03",
    accentLabel: "SINDOOR VERMILION",
    accentHex: "#C0392B",
    title: "Jali Arch Round",
    specs: "CRIMSON TORTOISE · 8MM ACETATE · 45° BEVEL",
    image: "/images/collection-basics.jpg",
    href: "/collections",
  },
];

/**
 * Exact Concept 1 Flagship Hero & Three Architectural Collections Showcase
 * Pure Server Component (0ms JS blocking, instant LCP, exact pixel-faithful Concept 1 layout)
 */
export function HeroSection() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 sm:pb-28 sm:pt-14">
      {/* Top-Left Signature Series Chamfered Badge with Tri-Color Jewel Block */}
      <SignatureBadge label="SIGNATURE SERIES" />

      {/* Editorial Heading Row — Bold Serif Left + Crisp Descriptor Right */}
      <div className="mt-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <h1 className="font-serif text-4xl font-bold leading-[1.06] tracking-[-0.02em] text-[#161214] sm:text-5xl lg:text-[3.75rem]">
          Three Architectural Collections
        </h1>
        <p className="max-w-[36ch] text-sm leading-relaxed text-[#524944] sm:text-base lg:text-right">
          Hand-sculpted 8mm cellulose acetate frames defined by architectural
          45° bevels.
        </p>
      </div>

      {/* Exact Concept 1 Three-Column Octagon-Chamfered Card Grid */}
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {ARCHITECTURAL_CARDS.map((card) => (
          <div
            key={card.index}
            className="chamfer-oct-lg group bg-[#161214] p-[1.25px] transition-transform duration-300 hover:-translate-y-1"
          >
            <article className="chamfer-oct-lg flex h-full flex-col bg-[#FBF6EE]">
              {/* Card Top Metadata Bar with Flush Top-Right Jewel Color Block */}
              <div className="flex h-12 items-stretch justify-between border-b border-[#161214]">
                <span className="flex items-center px-5 font-mono text-sm text-[#161214]">
                  {card.index}
                </span>
                <div className="flex items-stretch">
                  <span className="flex items-center pr-3.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#161214]">
                    {card.accentLabel}
                  </span>
                  <span
                    className="w-11 shrink-0 border-l border-[#161214]"
                    style={{ backgroundColor: card.accentHex }}
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Inset Octagon-Chamfered Studio Image Well */}
              <div className="p-5 pb-4">
                <div className="chamfer-oct-md bg-[#161214] p-[1.25px]">
                  <div className="chamfer-oct-md relative aspect-[4/3] w-full overflow-hidden bg-[#F4ECE0]">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      priority
                      fetchPriority="high"
                      quality={84}
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                </div>
              </div>

              {/* Card Body: Bold Serif Title, Monospace Spec Line, Outlined Chamfered INSPECT Button */}
              <div className="flex flex-1 flex-col justify-between px-5 pb-6 pt-1">
                <div>
                  <h2 className="font-serif text-2xl font-bold tracking-[-0.015em] text-[#161214] sm:text-[1.7rem]">
                    {card.title}
                  </h2>
                  <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#524944]">
                    {card.specs}
                  </p>
                </div>

                <div className="mt-5">
                  <div className="chamfer-oct-sm inline-block bg-[#161214] p-[1.2px]">
                    <Link
                      href={card.href}
                      className="chamfer-oct-sm inline-flex items-center gap-2 bg-[#FBF6EE] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#161214] transition-colors group-hover:bg-[#161214] group-hover:text-[#FBF6EE]"
                    >
                      INSPECT →
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
