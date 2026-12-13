"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ACETATE_SWATCHES } from "@/data/eka-data";
import { SignatureBadge } from "@/components/indian-motifs";
import { cn } from "@/lib/utils";

export function AcetateExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = ACETATE_SWATCHES[activeIndex];

  return (
    <div className="mx-auto max-w-7xl">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Octagon-Chamfered Swatch Specimen */}
        <div className="lg:col-span-5">
          <div className="chamfer-oct-lg bg-[#161214] p-[1.25px]">
            <div
              className="chamfer-oct-lg relative aspect-square overflow-hidden p-7 transition-colors duration-300"
              style={{ backgroundColor: current.hex }}
            >
              <div className="flex h-full flex-col justify-between text-[#FBF6EE]">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
                  {current.lightPass}
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-85">
                    {current.finish}
                  </div>
                  <div className="mt-1 font-serif text-3xl font-bold">
                    {current.name}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Swatch Controls */}
        <div className="lg:col-span-7">
          <SignatureBadge label="MATERIALITY & FINISH" />
          <h3 className="mt-5 font-serif text-3xl font-bold tracking-[-0.02em] text-[#161214] sm:text-4xl">
            Seasoned Cellulose Acetate
          </h3>
          <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[#524944]">
            {current.note}
          </p>
          <p className="mt-2 font-mono text-xs uppercase tracking-[0.12em] text-[#524944]">
            {current.origin}
          </p>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {ACETATE_SWATCHES.map((swatch, idx) => {
              const active = idx === activeIndex;
              return (
                <div
                  key={swatch.id}
                  className={cn(
                    "chamfer-oct-sm p-[1.2px] transition-colors",
                    active ? "bg-[#161214]" : "bg-[#161214]/25 hover:bg-[#161214]"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "chamfer-oct-sm flex h-full min-h-[44px] w-full flex-col items-start p-3 text-left transition-colors cursor-pointer",
                      active
                        ? "bg-[#161214] text-[#FBF6EE]"
                        : "bg-[#FBF6EE] text-[#161214]"
                    )}
                  >
                    <span
                      className="h-5 w-5 border border-[#161214]/30"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <span className="mt-2.5 text-xs font-semibold">
                      {swatch.name}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          <div className="mt-8">
            <div className="chamfer-oct-sm inline-block bg-[#161214] p-[1.2px]">
              <Link
                href="/atelier"
                className="chamfer-oct-sm inline-flex items-center bg-[#FBF6EE] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#161214] transition-colors hover:bg-[#161214] hover:text-[#FBF6EE]"
              >
                EXPLORE CRAFT, FACTORY &amp; FIT →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
