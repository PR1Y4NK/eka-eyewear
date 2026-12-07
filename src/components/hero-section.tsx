"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { LotusDivider } from "@/components/indian-motifs";

const EXPO = [0.16, 1, 0.3, 1] as const;

export function HeroSection() {
  return (
    <section
      data-surface="dark"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#0E111B] px-5 pt-20 text-center text-[#FBF6EE] sm:px-8"
    >
      {/* Indian Heritage Palace Jaali & Tile Filigree on Dark Obsidian */}
      <div
        aria-hidden="true"
        className="bg-jaali-dark pointer-events-none absolute inset-0 opacity-90"
      />

      {/* Ambient Acetates + Subtle Saffron & Sindoor Warmth */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/images/hero-acetate.jpg"
          alt=""
          fill
          priority
          className="object-cover opacity-22 mix-blend-luminosity scale-105"
          sizes="100vw"
        />
        <div className="absolute -left-24 top-1/4 h-[420px] w-[420px] rounded-full bg-[#B83B2E]/20 blur-[120px]" />
        <div className="absolute -right-24 bottom-1/4 h-[420px] w-[420px] rounded-full bg-[#136F63]/22 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(14,17,27,0.35)_0%,rgba(14,17,27,0.88)_78%,#0E111B_100%)]" />
      </div>

      {/* Centered Hero Statement */}
      <div className="relative z-10 mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EXPO }}
          className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#D4A24C]/35 bg-[#0E111B]/70 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#E09132] backdrop-blur-md sm:gap-2.5 sm:px-4 sm:text-[11px] sm:tracking-[0.22em]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#E09132]" />
          <span>HERITAGE OF INDIA · DESIGN OF ITALY</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.08, ease: EXPO }}
          className="mt-7 text-5xl font-semibold tracking-[-0.03em] text-[#FBF6EE] sm:text-6xl md:text-7xl md:leading-[1.05]"
        >
          Made in India.{" "}
          <span className="font-serif font-normal italic text-[#E09132]">
            Styled in Italy.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.18, ease: EXPO }}
          className="mx-auto mt-6 max-w-[54ch] text-base leading-relaxed text-[#C6BEB4] sm:text-lg"
        >
          Where the vibrant warmth of Indian craftsmanship meets Italian eyewear
          design discipline—an optometrist-founded cellulose acetate atelier
          crafted in Gujarat for optical houses worldwide.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-9"
        >
          <LotusDivider dark />
        </motion.div>
      </div>

      {/* Bottom SCROLL Cue */}
      <motion.a
        href="#manifesto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.45 }}
        className="absolute bottom-9 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#D4A24C] transition-colors hover:text-[#FBF6EE]"
      >
        <span>SCROLL</span>
        <span className="h-7 w-px bg-gradient-to-b from-[#E09132] to-transparent" />
      </motion.a>
    </section>
  );
}
