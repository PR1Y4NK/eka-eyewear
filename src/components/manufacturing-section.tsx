"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import {
  EXPORT_STANDARDS,
  FIT_PRINCIPLES,
  MANUFACTURING_STEPS,
  MATERIAL_ROADMAP,
} from "@/data/eka-data";
import { cn } from "@/lib/utils";

export function ManufacturingSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [activeFit, setActiveFit] = useState(0);

  return (
    <div className="mx-auto max-w-7xl space-y-28">
      {/* 1. Optometrist-Led Clinical Fit & Ergonomics Guide */}
      <div>
        <div className="max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B85D3B]">
            01 · CLINICAL OPTOMETRY AUTHORITY
          </span>
          <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#14100E] sm:text-4xl">
            Optometrist-Led Fit &amp; Ergonomics
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5C524B]">
            Unlike generic factories, EKA is led by practicing optometrists. Every
            silhouette is calibrated for optical comfort, lens weight balance, and
            all-day wearability across global face shapes.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {FIT_PRINCIPLES.map((item, idx) => {
            const active = idx === activeFit;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => setActiveFit(idx)}
                className={cn(
                  "flex flex-col justify-between rounded-2xl border p-6 text-left transition-all duration-200 cursor-pointer",
                  active
                    ? "border-[#14100E] bg-[#14100E] text-[#F7F3EC] shadow-lg"
                    : "border-[#14100E]/12 bg-white text-[#14100E] hover:border-[#B85D3B]/50"
                )}
              >
                <div>
                  <span
                    className={cn(
                      "font-mono text-[10px] uppercase tracking-[0.18em]",
                      active ? "text-[#C59B5F]" : "text-[#B85D3B]"
                    )}
                  >
                    {item.code}
                  </span>
                  <h3 className="mt-2.5 text-lg font-semibold leading-snug">
                    {item.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-2.5 text-xs leading-relaxed",
                      active ? "text-[#A89F96]" : "text-[#5C524B]"
                    )}
                  >
                    {item.detail}
                  </p>
                </div>
                <div
                  className={cn(
                    "mt-5 border-t pt-3 font-mono text-xs",
                    active
                      ? "border-[#F7F3EC]/15 text-[#C59B5F]"
                      : "border-[#14100E]/10 text-[#14100E]"
                  )}
                >
                  {item.metric}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Interactive 10-Step CNC Manufacturing Workflow */}
      <div className="border-t border-[#14100E]/12 pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B85D3B]">
              02 · GUJARAT CNC ATELIER
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#14100E] sm:text-4xl">
              10-Step Precision Workflow
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C524B]">
              From Italian-trained CAD architecture to multi-axis CNC milling,
              5-barrel hinge seating, and 99.8% clinical quality inspection.
            </p>

            <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-3xl border border-[#14100E]/15 bg-[#14100E]">
              <Image
                src="/images/atelier-craft.jpg"
                alt="CNC milled cellulose acetate frame and 5-barrel optical hinges"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14100E]/90 via-[#14100E]/20 to-transparent" />
              <div className="absolute inset-x-5 bottom-5 text-[#F7F3EC]">
                <span className="font-mono text-xs text-[#C59B5F]">
                  STAGE {MANUFACTURING_STEPS[activeStep].step} / 10
                </span>
                <h3 className="mt-1 text-lg font-semibold">
                  {MANUFACTURING_STEPS[activeStep].title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#D6CEC5]">
                  {MANUFACTURING_STEPS[activeStep].detail}
                </p>
              </div>
            </div>
          </div>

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
                      ? "border-[#14100E] bg-[#14100E] text-[#F7F3EC]"
                      : "border-[#14100E]/12 bg-white text-[#14100E] hover:border-[#B85D3B]/50"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "font-mono text-xs",
                        active ? "text-[#C59B5F]" : "text-[#B85D3B]"
                      )}
                    >
                      {item.step}
                    </span>
                    {active && (
                      <motion.span
                        layoutId="stepDot"
                        className="h-2 w-2 rounded-full bg-[#C59B5F]"
                      />
                    )}
                  </div>
                  <div className="mt-2 text-sm font-semibold">{item.title}</div>
                  <p
                    className={cn(
                      "mt-1 text-xs leading-relaxed",
                      active ? "text-[#A89F96]" : "text-[#5C524B]"
                    )}
                  >
                    {item.detail}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. Inside Our Gujarat Atelier — Factory Gallery */}
      <div className="border-t border-[#14100E]/12 pt-20">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B85D3B]">
              03 · INSIDE THE GUJARAT ATELIER
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#14100E] sm:text-4xl">
              Precision Floor &amp; Finishing Stations
            </h2>
          </div>
          <p className="max-w-[46ch] text-sm leading-relaxed text-[#5C524B]">
            A look across our multi-axis CNC machining bays, wood-chip barrel
            tumbling drums, and optometrist-led inspection benches.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              src: "/images/factory-cnc.jpg",
              tag: "BAY 01 · CNC MILLING",
              title: "5-Axis Acetate Machining",
              caption:
                "Seasoned cellulose acetate fronts milled to micron-level bridge and bevel geometry.",
            },
            {
              src: "/images/factory-polishing.jpg",
              tag: "BAY 02 · FINISHING",
              title: "Barrel Tumbling & Hand Buffing",
              caption:
                "Multi-stage beechwood drumming followed by artisanal cotton-wheel polishing.",
            },
            {
              src: "/images/factory-qc.jpg",
              tag: "BAY 03 · CLINICAL QC",
              title: "Optometrist Inspection Bench",
              caption:
                "Caliper alignment, 5-barrel hinge torque checks, and optical finish verification.",
            },
          ].map((photo) => (
            <figure
              key={photo.tag}
              className="group overflow-hidden rounded-3xl border border-[#14100E]/12 bg-white"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#14100E]">
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <figcaption className="p-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#B85D3B]">
                  {photo.tag}
                </span>
                <h3 className="mt-1 text-lg font-semibold text-[#14100E]">
                  {photo.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5C524B]">
                  {photo.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* 4. Export Readiness & Material Roadmap */}
      <div className="border-t border-[#14100E]/12 pt-20">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B85D3B]">
          04 · EXPORT READINESS &amp; MATERIAL ROADMAP
        </span>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EXPORT_STANDARDS.map((std) => (
            <div
              key={std.title}
              className="rounded-2xl border border-[#14100E]/12 bg-white p-5"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#B85D3B]">
                {std.label}
              </span>
              <h3 className="mt-2 text-base font-semibold text-[#14100E]">
                {std.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5C524B]">
                {std.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MATERIAL_ROADMAP.map((road) => (
            <div
              key={road.title}
              className="rounded-2xl border border-[#14100E]/10 bg-[#EFE9DE] p-5"
            >
              <span className="inline-block rounded-full border border-[#B85D3B]/35 bg-[#B85D3B]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#B85D3B]">
                {road.phase}
              </span>
              <h3 className="mt-3 text-base font-semibold text-[#14100E]">
                {road.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5C524B]">
                {road.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
