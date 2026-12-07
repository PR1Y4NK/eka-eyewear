"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";

const EXPO = [0.16, 1, 0.3, 1] as const;

export function HeroSection() {
  return (
    <section
      data-surface="dark"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#14100E] px-5 pt-20 text-center text-[#F7F3EC] sm:px-8"
    >
      {/* Subtle ambient optical acetate photography + deep espresso veil (Olta Nachfolge restraint) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/images/hero-acetate.jpg"
          alt=""
          fill
          priority
          className="object-cover opacity-28 scale-105"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(20,16,14,0.45)_0%,rgba(20,16,14,0.92)_78%,#14100E_100%)]" />
      </div>

      {/* Centered Hero Statement */}
      <div className="relative z-10 mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EXPO }}
          className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#C59B5F]"
        >
          / OPTOMETRIST-FOUNDED · GUJARAT, INDIA
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.08, ease: EXPO }}
          className="mt-6 text-5xl font-semibold tracking-[-0.03em] text-[#F7F3EC] sm:text-6xl md:text-7xl md:leading-[1.05]"
        >
          Made in India.{" "}
          <span className="font-serif font-normal italic text-[#C59B5F]">
            Styled in Italy.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.18, ease: EXPO }}
          className="mx-auto mt-6 max-w-[52ch] text-base leading-relaxed text-[#A89F96] sm:text-lg"
        >
          An independent cellulose acetate eyewear atelier where Indian
          manufacturing heritage meets Italian design discipline—crafted for
          optical houses around the world.
        </motion.p>
      </div>

      {/* Bottom SCROLL Cue */}
      <motion.a
        href="#manifesto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.45 }}
        className="absolute bottom-9 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#A89F96] transition-colors hover:text-[#F7F3EC]"
      >
        <span>SCROLL</span>
        <span className="h-7 w-px bg-gradient-to-b from-[#C59B5F] to-transparent" />
      </motion.a>
    </section>
  );
}
