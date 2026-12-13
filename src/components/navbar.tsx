"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useEka } from "@/components/eka-provider";
import { CURRENCIES, type CurrencyCode } from "@/data/eka-data";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/collections", label: "COLLECTIONS" },
  { href: "/oem-studio", label: "OEM STUDIO" },
  { href: "/atelier", label: "ATELIER" },
  { href: "/our-story", label: "OUR STORY" },
  { href: "/contact", label: "CONTACT" },
];

export function Navbar() {
  const pathname = usePathname();
  const {
    currency,
    setCurrency,
    sampleKit,
    setIsKitOpen,
    setIsCmdOpen,
  } = useEka();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const currencyMenuRef = useRef<HTMLDivElement | null>(null);

  const kitCount = sampleKit.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    if (!currencyOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (
        currencyMenuRef.current &&
        !currencyMenuRef.current.contains(e.target as Node)
      ) {
        setCurrencyOpen(false);
      }
    };
    window.addEventListener("mousedown", onPointerDown);
    return () => window.removeEventListener("mousedown", onPointerDown);
  }, [currencyOpen]);

  useEffect(() => {
    setMobileOpen(false);
    setCurrencyOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#161214]/20 bg-[#FBF6EE]/96 text-[#161214]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-8">
        {/* Wordmark — Exact Concept 1 Clean Architectural Header */}
        <Link
          href="/"
          className="flex h-11 flex-col justify-center leading-none focus-visible:outline-none"
        >
          <span className="text-lg font-medium tracking-[0.14em] text-[#161214] sm:text-xl">
            EKA EYEWEAR
          </span>
          <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[#524944]">
            GUJARAT, INDIA · EST. 2021
          </span>
        </Link>

        {/* Desktop Navigation Links — Exact Concept 1 Monospaced Bar */}
        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "font-mono text-xs tracking-[0.14em] transition-colors",
                  active
                    ? "text-[#C0392B] underline underline-offset-8 decoration-[#C0392B]"
                    : "text-[#161214] hover:text-[#0F7B6C]"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Utility Controls — Pixel-Aligned Flex Baseline */}
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => setIsCmdOpen(true)}
            className="hidden h-11 items-center gap-1.5 font-mono text-[11px] leading-none tracking-[0.12em] text-[#524944] transition-colors hover:text-[#161214] xl:inline-flex cursor-pointer"
            aria-label="Search catalog"
          >
            <Search className="h-3.5 w-3.5" />
            <span>⌘K</span>
          </button>

          {/* Custom Currency Button + Popover */}
          <div ref={currencyMenuRef} className="relative">
            <button
              type="button"
              onClick={() => setCurrencyOpen((o) => !o)}
              aria-haspopup="listbox"
              aria-expanded={currencyOpen}
              aria-label="Select currency"
              className="inline-flex h-11 items-center gap-1 font-mono text-[11px] leading-none uppercase tracking-[0.12em] text-[#161214] transition-colors hover:text-[#0F7B6C] cursor-pointer"
            >
              <span>{currency}</span>
              <ChevronDown
                className={cn(
                  "h-3 w-3 transition-transform duration-150",
                  currencyOpen && "rotate-180"
                )}
              />
            </button>

            {currencyOpen && (
              <div
                role="listbox"
                className="chamfer-oct-sm absolute right-0 top-11 z-50 w-28 bg-[#161214] p-[1.2px] shadow-lg"
              >
                <div className="chamfer-oct-sm bg-[#FBF6EE] p-1 text-[#161214]">
                  {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
                    <button
                      key={code}
                      type="button"
                      role="option"
                      aria-selected={currency === code}
                      onClick={() => {
                        setCurrency(code);
                        setCurrencyOpen(false);
                      }}
                      className={cn(
                        "flex w-full items-center justify-between px-2.5 py-2 font-mono text-[11px] transition-colors cursor-pointer",
                        currency === code
                          ? "bg-[#161214] text-[#FBF6EE]"
                          : "text-[#161214] hover:bg-[#161214]/8"
                      )}
                    >
                      <span>{code}</span>
                      <span>{CURRENCIES[code].symbol}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsKitOpen(true)}
            className="inline-flex h-11 items-center gap-1.5 font-mono text-[11px] leading-none uppercase tracking-[0.12em] text-[#161214] transition-colors hover:text-[#C0392B] cursor-pointer"
            aria-label="Open Sample Kit"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span className="tabular-nums">{kitCount}</span>
          </button>

          {/* Mobile Menu Toggle (< lg) */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="inline-flex h-11 w-11 items-center justify-center text-[#161214] lg:hidden cursor-pointer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Clean Light Mobile Menu Panel */}
      {mobileOpen && (
        <div className="border-t border-[#161214]/20 bg-[#FBF6EE] px-5 py-5 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={cn(
                "py-2.5 font-mono text-xs tracking-[0.16em]",
                pathname === "/" ? "text-[#C0392B] font-semibold" : "text-[#161214]"
              )}
            >
              HOME
            </Link>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "py-2.5 font-mono text-xs tracking-[0.16em]",
                  pathname === link.href
                    ? "text-[#C0392B] font-semibold"
                    : "text-[#161214]"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
