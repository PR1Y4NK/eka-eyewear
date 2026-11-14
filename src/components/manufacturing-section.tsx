"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { MANUFACTURING_STEPS, MATERIAL_ROADMAP } from "@/data/eka-data";
import { cn } from "@/lib/utils";

export function ManufacturingSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="border-t border-white/[0.08] bg-[#0B0B0E]">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Atelier Visual & Active Step Detail */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <span className="font-mono text-xs tracking-[0.2em] text-[#C8A26A]">
              02 · GUJARAT CNC ATELIER
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#F7F5F0] sm:text-4xl">
              10-Step Precision Workflow
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
              From Italian-trained CAD architecture to multi-axis CNC milling,
              5-barrel hinge seating, and 99.8% clinical QC inspection.
            </p>

            <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-3xl border border-white/15 bg-black">
              <Image
                src="/images/atelier-craft.jpg"
                alt="CNC milled cellulose acetate frame and 5-barrel optical hinges"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute inset-x-5 bottom-5">
                <span className="font-mono text-xs text-[#C8A26A]">
                  STAGE {MANUFACTURING_STEPS[activeStep].step} / 10
                </span>
                <h3 className="mt-1 text-lg font-semibold text-[#F7F5F0]">
                  {MANUFACTURING_STEPS[activeStep].title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#D4D4D8]">
                  {MANUFACTURING_STEPS[activeStep].detail}
                </p>
              </div>
            </div>
          </div>

          {/* Right Interactive 10-Step List */}
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {MANUFACTURING_STEPS.map((item, idx) => {
              const active = idx === activeStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  onMouseEnter={() => setActiveStep(idx)}
                  className={cn(
                    "relative rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer",
                    active
                      ? "border-[#C8A26A]/60 bg-[#C8A26A]/10"
                      : "border-white/[0.08] bg-white/[0.02] hover:border-white/20"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#C8A26A]">
                      {item.step}
                    </span>
                    {active && (
                      <motion.span
                        layoutId="stepDot"
                        className="h-2 w-2 rounded-full bg-[#C8A26A]"
                      />
                    )}
                  </div>
                  <div className="mt-2 text-sm font-semibold text-[#F7F5F0]">
                    {item.title}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                    {item.detail}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Material & R&D Roadmap */}
        <div className="mt-20 border-t border-white/10 pt-14">
          <span className="font-mono text-xs tracking-[0.2em] text-[#C8A26A]">
            MATERIAL &amp; TECH ROADMAP
          </span>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MATERIAL_ROADMAP.map((road) => (
              <div
                key={road.title}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5"
              >
                <span className="inline-block rounded-full border border-[#C8A26A]/30 bg-[#C8A26A]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#C8A26A]">
                  {road.phase}
                </span>
                <h3 className="mt-3 text-base font-semibold text-[#F7F5F0]">
                  {road.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                  {road.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
