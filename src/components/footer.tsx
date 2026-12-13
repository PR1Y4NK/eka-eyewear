"use client";

import React from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { useEka } from "@/components/eka-provider";
import { WHATSAPP_BASE_URL } from "@/data/eka-data";
import { SignatureBadge } from "@/components/indian-motifs";

export function Footer() {
  const { setIsCatalogRequestOpen } = useEka();

  const whatsappHref = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
    "Hello EKA Eyewear Trade Desk — I would like to discuss B2B eyewear collections / OEM manufacturing."
  )}`;

  return (
    <footer className="border-t border-[#161214]/25 bg-[#FBF6EE] text-[#161214]">
      {/* Architectural Partner CTA Band */}
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SignatureBadge label="GLOBAL B2B & PRIVATE LABEL" />
            <h2 className="mt-5 font-serif text-4xl font-bold tracking-[-0.02em] text-[#161214] sm:text-5xl">
              Begin a conversation with our atelier.
            </h2>
            <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[#524944]">
              Hand-sculpted cellulose acetate collections and confidential OEM
              manufacturing from Gujarat, India—crafted with Italian design
              discipline for optical houses worldwide.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Link
              href="/contact"
              className="chamfer-oct-sm inline-flex items-center justify-center bg-[#161214] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-[#FBF6EE] transition-colors hover:bg-[#C0392B]"
            >
              PARTNER WITH US →
            </Link>
            <div className="chamfer-oct-sm bg-[#161214] p-[1.2px]">
              <button
                type="button"
                onClick={() => setIsCatalogRequestOpen(true)}
                className="chamfer-oct-sm inline-flex items-center justify-center bg-[#FBF6EE] px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#161214] transition-colors hover:bg-[#161214] hover:text-[#FBF6EE] cursor-pointer"
              >
                PRIVATE CATALOG
              </button>
            </div>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="chamfer-oct-sm inline-flex items-center gap-2 bg-[#0F7B6C] px-5 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-[#FBF6EE] transition-colors hover:bg-[#0B6357]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WHATSAPP</span>
            </a>
          </div>
        </div>
      </div>

      {/* Crisp Hairline Directory */}
      <div className="border-t border-[#161214]/18">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-3 sm:px-8">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0F7B6C]">
              NAVIGATION
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 font-mono text-xs tracking-[0.1em] text-[#161214]">
              <li>
                <Link href="/" className="hover:text-[#C0392B]">
                  HOME
                </Link>
              </li>
              <li>
                <Link href="/collections" className="hover:text-[#C0392B]">
                  COLLECTIONS
                </Link>
              </li>
              <li>
                <Link href="/oem-studio" className="hover:text-[#C0392B]">
                  OEM STUDIO
                </Link>
              </li>
              <li>
                <Link href="/atelier" className="hover:text-[#C0392B]">
                  ATELIER
                </Link>
              </li>
              <li>
                <Link href="/our-story" className="hover:text-[#C0392B]">
                  OUR STORY
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#C0392B]">
                  CONTACT
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E5941A]">
              ATELIER DESK
            </div>
            <ul className="mt-4 space-y-2 text-sm text-[#161214]">
              <li>
                <a
                  href="mailto:info@ekaeyewear.com"
                  className="underline underline-offset-4 hover:text-[#C0392B]"
                >
                  info@ekaeyewear.com
                </a>
              </li>
              <li className="text-[#524944]">Gujarat, India</li>
              <li className="font-mono text-xs text-[#524944]">
                MON–FRI · 09:00–18:00 IST
              </li>
            </ul>
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C0392B]">
                ORIGIN
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#524944]">
                Optometrist-founded cellulose acetate eyewear atelier. Made in
                India, styled with Italian design discipline.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-[#161214]/15 px-5 py-5 text-center font-mono text-[11px] tracking-[0.14em] text-[#524944]">
          © 2026 EKA EYEWEAR · GUJARAT, INDIA · EST. 2021
        </div>
      </div>
    </footer>
  );
}
