"use client";

import React, { useState } from "react";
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
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C83E2B]">
            OPTICAL CATALOG
          </span>
          <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#0E111B] sm:text-4xl">
            Curated Acetate Silhouettes
          </h2>
          <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-[#5A504B]">
            Click any frame to inspect calibrated millimeter dimensions, acetate
            colorways, and add samples directly to your kit.
          </p>
        </div>

        {/* Sharp Chamfered Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((filter) => {
            const active = activeFilter === filter.id;
            return (
              <div
                key={filter.id}
                className={cn(
                  "chamfer-oct-sm p-[1px] transition-colors",
                  active ? "bg-[#0E111B]" : "bg-[#161214] hover:bg-[#0E111B]/50"
                )}
              >
                <button
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={cn(
                    "chamfer-oct-sm px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer",
                    active
                      ? "bg-[#0E111B] text-[#FBF6EE]"
                      : "bg-white text-[#5A504B] hover:text-[#0E111B]"
                  )}
                >
                  {filter.label}
                </button>
              </div>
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

      {/* Request-Only Private Catalog Banner */}
      <div className="chamfer-oct-lg mt-16 bg-[#161214] p-[1px]">
        <div className="chamfer-oct-lg flex flex-col items-start justify-between gap-6 bg-[#F3EADC] p-8 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#C83E2B]">
              <Lock className="h-3 w-3" /> VERIFIED BUYER ACCESS
            </span>
            <h3 className="mt-1.5 text-xl font-semibold text-[#0E111B]">
              Looking for our full seasonal lookbook &amp; private-label archive?
            </h3>
            <p className="mt-1 max-w-[56ch] text-sm text-[#5A504B]">
              To protect our original eyewear designs, complete catalogs are
              shared exclusively with verified optical retailers and distributors.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsCatalogRequestOpen(true)}
            className="chamfer-oct-sm shrink-0 bg-[#0E111B] px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#FBF6EE] transition-colors hover:bg-[#C83E2B] active:scale-[0.97] cursor-pointer"
          >
            Request Private Catalog
          </button>
        </div>
      </div>
    </div>
  );
}
