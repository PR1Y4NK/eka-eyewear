"use client";

import React, { useState } from "react";
import { ACETATE_SWATCHES } from "@/data/eka-data";
import { cn } from "@/lib/utils";

export function AcetateExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = ACETATE_SWATCHES[activeIndex];

  return (
    <div className="mx-auto max-w-5xl">
      <div className="grid items-center gap-10 md:grid-cols-12">
        {/* Interactive Light-Transmission Swatch Preview (Pure CSS, Zero Motion JS) */}
        <div className="md:col-span-5">
          <div
            className="relative aspect-square overflow-hidden rounded-3xl border border-[#14100E]/15 p-6 transition-all duration-300"
            style={{
              background: `linear-gradient(145deg, ${current.hex} 0%, ${current.secondary} 100%)`,
            }}
          >
            <div className="relative z-10 flex h-full flex-col justify-between text-[#FBF6EE]">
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
          </div>
        </div>

        {/* Swatch Selector & Tactile Details */}
        <div className="md:col-span-7">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B83B2E]">
            / MATERIALITY &amp; FINISH
          </span>
          <h3 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#161214] sm:text-4xl">
            Seasoned Cellulose Acetate
          </h3>
          <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[#5A504B]">
            {current.note}
          </p>
          <p className="mt-2 font-mono text-xs text-[#5A504B]">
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
                    "flex min-h-[44px] flex-col items-start rounded-2xl border p-3 text-left transition-colors duration-200 cursor-pointer",
                    active
                      ? "border-[#161214] bg-white shadow-sm"
                      : "border-[#161214]/12 bg-white/60 hover:border-[#161214]/35"
                  )}
                >
                  <span
                    className="h-7 w-7 rounded-full border border-[#161214]/20"
                    style={{
                      background: `linear-gradient(135deg, ${swatch.hex} 50%, ${swatch.secondary} 50%)`,
                    }}
                  />
                  <span className="mt-2.5 text-xs font-semibold text-[#161214]">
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
