"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { ACETATE_SWATCHES } from "@/data/eka-data";
import { cn } from "@/lib/utils";

export function AcetateExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = ACETATE_SWATCHES[activeIndex];

  return (
    <div className="mx-auto max-w-5xl">
      <div className="grid items-center gap-10 md:grid-cols-12">
        {/* Interactive Light-Transmission Swatch Preview */}
        <div className="md:col-span-5">
          <motion.div
            key={current.id}
            initial={{ opacity: 0.7, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-square overflow-hidden rounded-3xl border border-[#14100E]/15 p-6 shadow-[0_20px_50px_rgba(20,16,14,0.12)]"
            style={{
              background: `radial-gradient(circle at 28% 25%, ${current.hex}, ${current.secondary} 75%)`,
            }}
          >
            {/* Simulated acetate sheen */}
            <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/20 blur-2xl" />
            <div className="relative z-10 flex h-full flex-col justify-between text-[#F7F3EC]">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-85">
                {current.lightPass}
              </span>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-80">
                  {current.finish}
                </div>
                <div className="mt-1 text-2xl font-semibold tracking-tight">
                  {current.name}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Swatch Selector & Tactile Details */}
        <div className="md:col-span-7">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B85D3B]">
            / MATERIALITY &amp; FINISH
          </span>
          <h3 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#14100E] sm:text-4xl">
            Seasoned Cellulose Acetate
          </h3>
          <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[#5C524B]">
            {current.note}
          </p>
          <p className="mt-2 font-mono text-xs text-[#5C524B]">
            {current.origin}
          </p>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {ACETATE_SWATCHES.map((swatch, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "flex flex-col items-start rounded-2xl border p-3 text-left transition-all duration-200 cursor-pointer",
                    active
                      ? "border-[#14100E] bg-white shadow-sm"
                      : "border-[#14100E]/12 bg-white/50 hover:border-[#14100E]/35"
                  )}
                >
                  <span
                    className="h-7 w-7 rounded-full border border-[#14100E]/20"
                    style={{
                      background: `linear-gradient(135deg, ${swatch.hex} 50%, ${swatch.secondary} 50%)`,
                    }}
                  />
                  <span className="mt-2.5 text-xs font-semibold text-[#14100E]">
                    {swatch.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
