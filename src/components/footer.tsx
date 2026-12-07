"use client";

import React from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { useEka } from "@/components/eka-provider";
import { WHATSAPP_BASE_URL } from "@/data/eka-data";
import { SplitText } from "@/components/split-link";

export function Footer() {
  const { setIsCatalogRequestOpen } = useEka();

  const whatsappHref = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
    "Hello EKA Eyewear Trade Desk — I would like to discuss B2B eyewear collections / OEM manufacturing."
  )}`;

  return (
    <footer
      data-surface="dark"
      className="bg-[#14100E] text-[#F7F3EC]"
    >
      {/* Act 5: Closing Editorial CTA */}
      <div className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 sm:py-32">
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C59B5F]">
          / GLOBAL B2B &amp; PRIVATE LABEL
        </span>
        <h2 className="mt-5 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl lg:text-6xl">
          Begin a conversation with{" "}
          <span className="font-serif font-normal italic text-[#C59B5F]">
            our atelier.
          </span>
        </h2>
        <p className="mx-auto mt-5 max-w-[54ch] text-base leading-relaxed text-[#A89F96]">
          Whether you are curating an international optical house or developing a
          private-label cellulose acetate line, our team in Gujarat is ready to
          collaborate.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/contact"
            className="group inline-flex items-center justify-center rounded-full bg-[#F7F3EC] px-8 py-3.5 text-sm font-medium text-[#14100E] transition-transform duration-200 hover:bg-white active:scale-[0.97]"
          >
            <SplitText text="Partner With Us" />
          </Link>
          <button
            type="button"
            onClick={() => setIsCatalogRequestOpen(true)}
            className="inline-flex items-center justify-center rounded-full border border-[#F7F3EC]/25 px-7 py-3.5 text-sm font-medium text-[#F7F3EC] transition-colors hover:border-[#C59B5F] hover:text-[#C59B5F] active:scale-[0.97] cursor-pointer"
          >
            Request Private Catalog
          </button>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#B85D3B]/60 bg-[#B85D3B]/15 px-6 py-3.5 text-sm font-medium text-[#F7F3EC] transition-colors hover:bg-[#B85D3B]/30 active:scale-[0.97]"
          >
            <MessageCircle className="h-4 w-4 text-[#C59B5F]" />
            <span>WhatsApp Trade Desk</span>
          </a>
        </div>
      </div>

      {/* 2-Column Monospaced Directory (Olta Nachfolge style) */}
      <div className="border-t border-[#F7F3EC]/12">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:grid-cols-2 sm:px-8">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A89F96]">
              / WEBSITE LINKS
            </div>
            <ul className="mt-5 grid grid-cols-2 gap-y-3 text-sm text-[#F7F3EC]">
              <li>
                <Link href="/" className="hover:text-[#C59B5F]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/collections" className="hover:text-[#C59B5F]">
                  Collections
                </Link>
              </li>
              <li>
                <Link href="/oem-studio" className="hover:text-[#C59B5F]">
                  OEM Studio
                </Link>
              </li>
              <li>
                <Link href="/atelier" className="hover:text-[#C59B5F]">
                  Atelier &amp; Fit
                </Link>
              </li>
              <li>
                <Link href="/our-story" className="hover:text-[#C59B5F]">
                  Our Story &amp; Board
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#C59B5F]">
                  Partner With Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A89F96]">
              / CONTACT &amp; ATELIER
            </div>
            <ul className="mt-5 space-y-2.5 text-sm text-[#F7F3EC]">
              <li>
                <a
                  href="mailto:info@ekaeyewear.com"
                  className="underline underline-offset-4 decoration-[#C59B5F]/50 hover:text-[#C59B5F]"
                >
                  info@ekaeyewear.com
                </a>
              </li>
              <li className="text-[#A89F96]">
                Manufacturing Atelier · Gujarat, India
              </li>
              <li className="font-mono text-xs text-[#A89F96]">
                Mon–Fri · 09:00–18:00 IST
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#F7F3EC]/10 px-5 py-6 text-center font-mono text-[11px] tracking-[0.14em] text-[#A89F96]">
          © 2026 EKA EYEWEAR · MADE IN INDIA · STYLED IN ITALY
        </div>
      </div>
    </footer>
  );
}
