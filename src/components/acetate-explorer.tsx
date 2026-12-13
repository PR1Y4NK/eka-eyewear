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
        {/* 45° Chamfered Swatch Plate */}
        <div className="md:col-span-5">
          <div className="chamfer-lg bg-[#0E111B]/25 p-[1px]">
            <div
              className="chamfer-lg relative aspect-square overflow-hidden p-7 transition-colors duration-300"
              style={{ backgroundColor: current.hex }}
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
        </div>

        {/* Swatch Selector & Tactile Details */}
        <div className="md:col-span-7">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C83E2B]">
            MATERIALITY &amp; FINISH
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
                <div
                  key={swatch.id}
                  className={cn(
                    "chamfer-sm p-[1px] transition-colors duration-200",
                    active ? "bg-[#0E111B]" : "bg-[#0E111B]/18 hover:bg-[#0E111B]/45"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "chamfer-sm flex h-full min-h-[44px] w-full flex-col items-start p-3 text-left transition-colors duration-200 cursor-pointer",
                      active ? "bg-white" : "bg-white/75 hover:bg-white"
                    )}
                  >
                    <span
                      className="chamfer-sm h-6 w-6 border border-[#161214]/20"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <span className="mt-2.5 text-xs font-semibold text-[#161214]">
                      {swatch.name}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
