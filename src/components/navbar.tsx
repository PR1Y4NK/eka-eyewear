"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import NumberFlow from "@number-flow/react";
import { Drawer } from "vaul";
import { useEka } from "@/components/eka-provider";
import { CURRENCIES, type CurrencyCode } from "@/data/eka-data";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Atelier" },
  { href: "/collections", label: "Collections" },
  { href: "/manufacturing", label: "Manufacturing" },
  { href: "/our-story", label: "Our Story" },
  { href: "/contact", label: "Partner With Us" },
];

export function Navbar() {
  const pathname = usePathname();
  const { currency, setCurrency, sampleKit, setIsKitOpen, setIsCmdOpen } = useEka();
  const [mobileOpen, setMobileOpen] = useState(false);

  const kitCount = sampleKit.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/[0.08] bg-[#09090B]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus-visible:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C8A26A]/40 bg-[#C8A26A]/10 text-xs font-semibold tracking-widest text-[#C8A26A] transition-transform duration-200 group-hover:scale-105">
            EKA
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-[0.18em] text-[#F7F5F0]">
              EKA EYEWEAR
            </span>
            <span className="mt-1 font-mono text-[10px] tracking-[0.16em] text-[#A1A1AA]">
              MAKE IN INDIA · GLOBAL
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors duration-200",
                  active
                    ? "bg-white/[0.08] text-[#F7F5F0]"
                    : "text-[#A1A1AA] hover:text-[#F7F5F0]"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* Command Palette Trigger */}
          <button
            type="button"
            onClick={() => setIsCmdOpen(true)}
            className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-[#A1A1AA] transition-colors hover:border-white/20 hover:text-[#F7F5F0] sm:inline-flex cursor-pointer"
            aria-label="Open command palette"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Search</span>
            <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-[#F7F5F0]">
              ⌘K
            </kbd>
          </button>

          {/* Currency Selector */}
          <select
            aria-label="Select currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
            className="h-8 rounded-full border border-white/10 bg-white/[0.03] px-2.5 font-mono text-xs text-[#F7F5F0] outline-none transition-colors hover:border-white/25 cursor-pointer"
          >
            {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
              <option key={code} value={code} className="bg-[#09090B] text-[#F7F5F0]">
                {code}
              </option>
            ))}
          </select>

          {/* Sample Kit Button */}
          <button
            type="button"
            onClick={() => setIsKitOpen(true)}
            className="relative inline-flex h-8 items-center gap-2 rounded-full border border-[#C8A26A]/35 bg-[#C8A26A]/10 px-3 text-xs font-medium text-[#F7F5F0] transition-all hover:bg-[#C8A26A]/20 active:scale-[0.97] cursor-pointer"
            aria-label="Open B2B Sample Kit"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#C8A26A]" />
            <span className="hidden sm:inline">Kit</span>
            <span className="tabular-nums font-mono text-[11px] text-[#C8A26A]">
              <NumberFlow value={kitCount} />
            </span>
          </button>

          {/* Mobile Drawer Trigger */}
          <Drawer.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <Drawer.Trigger asChild>
              <button
                type="button"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-[#F7F5F0] md:hidden cursor-pointer"
                aria-label="Open navigation menu"
              >
                <Menu className="h-4 w-4" />
              </button>
            </Drawer.Trigger>
            <Drawer.Portal>
              <Drawer.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm" />
              <Drawer.Content className="fixed inset-x-0 bottom-0 z-50 flex flex-col rounded-t-3xl border-t border-white/15 bg-[#0F0F12] p-6 outline-none">
                <div className="mx-auto mb-5 h-1.5 w-12 rounded-full bg-white/20" />
                <div className="mb-4 flex items-center justify-between">
                  <Drawer.Title className="font-mono text-xs tracking-widest text-[#A1A1AA]">
                    NAVIGATION
                  </Drawer.Title>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-full p-1.5 text-[#A1A1AA] hover:text-white"
                    aria-label="Close navigation menu"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex flex-col gap-2">
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "rounded-2xl px-4 py-3 text-base font-medium transition-colors",
                        pathname === link.href
                          ? "bg-white/10 text-[#F7F5F0]"
                          : "text-[#A1A1AA] hover:bg-white/5 hover:text-[#F7F5F0]"
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      setIsCmdOpen(true);
                    }}
                    className="mt-2 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-[#F7F5F0]"
                  >
                    <span className="flex items-center gap-2">
                      <Search className="h-4 w-4 text-[#C8A26A]" />
                      Search Frames &amp; SKUs
                    </span>
                    <kbd className="font-mono text-xs text-[#A1A1AA]">⌘K</kbd>
                  </button>
                </div>
              </Drawer.Content>
            </Drawer.Portal>
          </Drawer.Root>
        </div>
      </div>
    </header>
  );
}
