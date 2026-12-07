"use client";

import React from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { useEka } from "@/components/eka-provider";
import { WHATSAPP_BASE_URL } from "@/data/eka-data";
import { SplitText } from "@/components/split-link";
import { HeritageTileBorder } from "@/components/indian-motifs";

export function Footer() {
  const { setIsCatalogRequestOpen } = useEka();

  const whatsappHref = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
    "Hello EKA Eyewear Trade Desk — I would like to discuss B2B eyewear collections / OEM manufacturing."
  )}`;

  return (
    <footer
      data-surface="dark"
      className="relative bg-[#0E111B] text-[#FBF6EE]"
    >
      <HeritageTileBorder />

      {/* Subtle Indian Jaali Heritage Filigree Background */}
      <div className="bg-jaali-dark relative">
        {/* Act 5: Closing Editorial CTA */}
        <div className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 sm:py-32">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E09132]">
            / GLOBAL B2B &amp; PRIVATE LABEL
          </span>
          <h2 className="mt-5 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl lg:text-6xl">
            Begin a conversation with{" "}
            <span className="font-serif font-normal italic text-[#E09132]">
              our atelier.
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-[54ch] text-base leading-relaxed text-[#B2A99F]">
            Experience Indian hospitality and Italian design discipline. Whether
            you are curating an international optical house or building a
            private-label acetate line, our team in Gujarat is ready to
            collaborate.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center rounded-full bg-[#E09132] px-8 py-3.5 text-sm font-semibold text-[#0E111B] transition-transform duration-200 hover:bg-[#EEA345] active:scale-[0.97]"
            >
              <SplitText text="Partner With Us" />
            </Link>
            <button
              type="button"
              onClick={() => setIsCatalogRequestOpen(true)}
              className="inline-flex items-center justify-center rounded-full border border-[#FBF6EE]/25 bg-[#0E111B]/70 px-7 py-3.5 text-sm font-medium text-[#FBF6EE] transition-colors hover:border-[#E09132] hover:text-[#E09132] active:scale-[0.97] cursor-pointer"
            >
              Request Private Catalog
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#136F63] bg-[#136F63]/25 px-6 py-3.5 text-sm font-medium text-[#FBF6EE] transition-colors hover:bg-[#136F63]/45 active:scale-[0.97]"
            >
              <MessageCircle className="h-4 w-4 text-[#E09132]" />
              <span>WhatsApp Trade Desk</span>
            </a>
          </div>
        </div>

        {/* 2-Column Monospaced Directory */}
        <div className="border-t border-[#D4A24C]/20 bg-[#0E111B]/90">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:grid-cols-2 sm:px-8">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E09132]">
                / WEBSITE LINKS
              </div>
              <ul className="mt-5 grid grid-cols-2 gap-y-3 text-sm text-[#FBF6EE]">
                <li>
                  <Link href="/" className="hover:text-[#E09132]">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/collections" className="hover:text-[#E09132]">
                    Collections
                  </Link>
                </li>
                <li>
                  <Link href="/oem-studio" className="hover:text-[#E09132]">
                    OEM Studio
                  </Link>
                </li>
                <li>
                  <Link href="/atelier" className="hover:text-[#E09132]">
                    Atelier &amp; Fit
                  </Link>
                </li>
                <li>
                  <Link href="/our-story" className="hover:text-[#E09132]">
                    Our Story &amp; Board
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#E09132]">
                    Partner With Us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E09132]">
                / CONTACT &amp; ATELIER
              </div>
              <ul className="mt-5 space-y-2.5 text-sm text-[#FBF6EE]">
                <li>
                  <a
                    href="mailto:info@ekaeyewear.com"
                    className="underline underline-offset-4 decoration-[#E09132]/60 hover:text-[#E09132]"
                  >
                    info@ekaeyewear.com
                  </a>
                </li>
                <li className="text-[#B2A99F]">
                  Manufacturing Atelier · Gujarat, India
                </li>
                <li className="font-mono text-xs text-[#B2A99F]">
                  Mon–Fri · 09:00–18:00 IST
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-[#FBF6EE]/10 px-5 py-6 text-center font-mono text-[11px] tracking-[0.14em] text-[#B2A99F]">
            © 2026 EKA EYEWEAR · MADE IN INDIA · STYLED IN ITALY
          </div>
        </div>
      </div>
    </footer>
  );
}
