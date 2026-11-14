"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import NumberFlow from "@number-flow/react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEka } from "@/components/eka-provider";

const EXPO = [0.16, 1, 0.3, 1] as const;

export function HeroSection() {
  const { setIsCmdOpen } = useEka();

  return (
    <section className="relative overflow-hidden border-b border-white/[0.08]">
      {/* Subtle architectural spotlight & optical grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[540px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(200,162,106,0.16),transparent_68%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_30%,transparent_100%)]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-24">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EXPO }}
            className="inline-flex items-center gap-2 rounded-full border border-[#C8A26A]/35 bg-[#C8A26A]/10 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.16em] text-[#C8A26A]"
          >
            <Sparkles className="h-3 w-3" />
            <span>OPTOMETRIST-FOUNDED · ITALIAN-TRAINED ATELIER</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.08, ease: EXPO }}
            className="mt-6 text-4xl font-semibold tracking-[-0.035em] text-[#F7F5F0] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.03]"
          >
            Make in India.{" "}
            <span className="font-serif font-normal italic text-[#C8A26A]">
              Made for the World.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease: EXPO }}
            className="mt-6 max-w-[58ch] text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
          >
            Precision-milled cellulose acetate eyewear engineered by clinical
            optometrists and Italian-trained designers. Built in Gujarat for global
            optical chains, independent boutiques, and private-label partners.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24, ease: EXPO }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <Link href="/collections">
              <Button variant="gold" size="lg">
                <span>Explore Collections</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg">
                Partner With Us (OEM / B2B)
              </Button>
            </Link>
            <button
              type="button"
              onClick={() => setIsCmdOpen(true)}
              className="hidden items-center gap-2 px-3 py-2 font-mono text-xs text-[#71717A] transition-colors hover:text-[#F7F5F0] sm:inline-flex cursor-pointer"
            >
              Press <kbd className="rounded border border-white/15 px-1.5 py-0.5">⌘K</kbd> to jump
            </button>
          </motion.div>

          {/* Animated Optical Capacity Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32, ease: EXPO }}
            className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-8"
          >
            <div>
              <div className="font-mono text-2xl font-semibold tabular-nums text-[#F7F5F0] sm:text-3xl">
                <NumberFlow value={30000} />+
              </div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#71717A]">
                Frames / Month
              </div>
            </div>
            <div>
              <div className="font-mono text-2xl font-semibold tabular-nums text-[#F7F5F0] sm:text-3xl">
                <NumberFlow value={15} />d
              </div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#71717A]">
                Avg. Turnaround
              </div>
            </div>
            <div>
              <div className="font-mono text-2xl font-semibold tabular-nums text-[#C8A26A] sm:text-3xl">
                99.8%
              </div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#71717A]">
                Clinical QC Pass
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Hero Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.14, ease: EXPO }}
          className="relative lg:col-span-5"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-white/15 bg-[#101014] shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
            <Image
              src="/images/hero-acetate.jpg"
              alt="EKA Eyewear handcrafted dual-color laminated cellulose acetate frame"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-transparent to-transparent" />
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 rounded-2xl border border-white/10 bg-black/55 p-4 backdrop-blur-md">
              <div>
                <div className="font-mono text-[10px] tracking-widest text-[#C8A26A]">
                  FLAGSHIP · FC003
                </div>
                <div className="mt-0.5 text-sm font-semibold text-[#F7F5F0]">
                  Fusion Elite Acetate
                </div>
              </div>
              <div className="text-right font-mono text-xs text-[#A1A1AA]">
                5-Barrel Hinge
                <div className="text-[#F7F5F0]">54□18-145</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
