"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { COLLECTIONS, FRAMES } from "@/data/eka-data";
import { FrameCard } from "@/components/frame-card";
import { cn } from "@/lib/utils";

type FilterId = "all" | "fusion" | "matt" | "basics";

const FILTERS: { id: FilterId; label: string }[] = [
  { id: "all", label: "All Frames (9)" },
  { id: "fusion", label: "Fusion of Two Colors" },
  { id: "matt", label: "Matt Finish" },
  { id: "basics", label: "Basics" },
];

export function CollectionsShowcase({ compact = false }: { compact?: boolean }) {
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");

  const visibleFrames =
    activeFilter === "all"
      ? compact
        ? FRAMES.slice(0, 6)
        : FRAMES
      : FRAMES.filter((f) => f.collectionId === activeFilter);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs tracking-[0.2em] text-[#C8A26A]">
            01 · ARCHITECTURAL COLLECTIONS
          </span>
          <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#F7F5F0] sm:text-4xl">
            Engineered in Cellulose Acetate
          </h2>
          <p className="mt-3 max-w-[56ch] text-sm leading-relaxed text-[#A1A1AA]">
            Every silhouette is calibrated for anatomical balance—lens widths 48–56mm,
            bridges 16–22mm, temples 135–145mm, and 5-barrel precision hinges.
          </p>
        </div>

        {/* Animated Filter Tabs */}
        <div className="flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-white/[0.02] p-1.5">
          {FILTERS.map((filter) => {
            const active = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={cn(
                  "relative rounded-xl px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer",
                  active ? "text-[#09090B]" : "text-[#A1A1AA] hover:text-[#F7F5F0]"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="collectionFilterPill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-[#F7F5F0]"
                  />
                )}
                <span className="relative z-10">{filter.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Three Signature Collection Pillars */}
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {COLLECTIONS.map((col) => (
          <button
            key={col.id}
            type="button"
            onClick={() => setActiveFilter(col.id)}
            className={cn(
              "group relative overflow-hidden rounded-3xl border p-5 text-left transition-all duration-300 cursor-pointer",
              activeFilter === col.id
                ? "border-[#C8A26A]/60 bg-[#C8A26A]/[0.07]"
                : "border-white/10 bg-white/[0.02] hover:border-white/25"
            )}
          >
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-white/10">
                <Image
                  src={col.image}
                  alt={col.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="64px"
                />
              </div>
              <div>
                <span className="font-mono text-[10px] tracking-widest text-[#C8A26A]">
                  {col.badge.toUpperCase()}
                </span>
                <h3 className="mt-0.5 text-base font-semibold text-[#F7F5F0]">
                  {col.name}
                </h3>
                <p className="mt-0.5 text-xs text-[#A1A1AA]">{col.tagline}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* SKU Grid */}
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleFrames.map((frame) => (
          <FrameCard key={frame.sku} frame={frame} />
        ))}
      </div>
    </section>
  );
}
