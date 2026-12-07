"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { Lock } from "lucide-react";
import { FRAMES } from "@/data/eka-data";
import { FrameCard } from "@/components/frame-card";
import { useEka } from "@/components/eka-provider";
import { cn } from "@/lib/utils";

type FilterId = "all" | "fusion" | "matt" | "basics";

const FILTERS: { id: FilterId; label: string }[] = [
  { id: "all", label: "All Frames (9)" },
  { id: "fusion", label: "Fusion of Two Colors" },
  { id: "matt", label: "Matt Finish" },
  { id: "basics", label: "Basics" },
];

export function CollectionsShowcase() {
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");
  const { setIsCatalogRequestOpen } = useEka();

  const visibleFrames =
    activeFilter === "all"
      ? FRAMES
      : FRAMES.filter((f) => f.collectionId === activeFilter);

  return (
    <div className="mx-auto max-w-7xl">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B85D3B]">
            / OPTICAL CATALOG
          </span>
          <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#14100E] sm:text-4xl">
            Curated Acetate Silhouettes
          </h2>
          <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-[#5C524B]">
            Click any frame to inspect calibrated millimeter dimensions, acetate
            colorways, and add samples directly to your kit.
          </p>
        </div>

        {/* Animated Filter Tabs */}
        <div className="flex flex-wrap gap-1.5 rounded-2xl border border-[#14100E]/12 bg-white p-1.5">
          {FILTERS.map((filter) => {
            const active = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={cn(
                  "relative rounded-xl px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer",
                  active ? "text-[#F7F3EC]" : "text-[#5C524B] hover:text-[#14100E]"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="collectionFilterPill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-[#14100E]"
                  />
                )}
                <span className="relative z-10">{filter.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* SKU Grid */}
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleFrames.map((frame) => (
          <FrameCard key={frame.sku} frame={frame} />
        ))}
      </div>

      {/* Request-Only Private Catalog Banner (IP-safe alternative to public PDF) */}
      <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#14100E]/15 bg-[#EFE9DE] p-8 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#B85D3B]">
            <Lock className="h-3 w-3" /> VERIFIED BUYER ACCESS
          </span>
          <h3 className="mt-1.5 text-xl font-semibold text-[#14100E]">
            Looking for our full seasonal lookbook &amp; private-label archive?
          </h3>
          <p className="mt-1 max-w-[56ch] text-sm text-[#5C524B]">
            To protect our original eyewear designs, complete catalogs are
            shared exclusively with verified optical retailers and distributors.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsCatalogRequestOpen(true)}
          className="shrink-0 rounded-full bg-[#14100E] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#F7F3EC] transition-transform hover:bg-[#241D1A] active:scale-[0.97] cursor-pointer"
        >
          Request Private Catalog
        </button>
      </div>
    </div>
  );
}
