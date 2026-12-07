"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ShoppingBag, X } from "lucide-react";
import NumberFlow from "@number-flow/react";
import { AnimatePresence, motion } from "motion/react";
import { useEka } from "@/components/eka-provider";
import { CURRENCIES, type CurrencyCode } from "@/data/eka-data";
import { SplitText } from "@/components/split-link";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home", tag: "00" },
  { href: "/collections", label: "Collections", tag: "01" },
  { href: "/oem-studio", label: "OEM Studio", tag: "02" },
  { href: "/atelier", label: "Atelier & Fit", tag: "03" },
  { href: "/our-story", label: "Our Story", tag: "04" },
  { href: "/contact", label: "Partner With Us", tag: "05" },
];

export function Navbar() {
  const pathname = usePathname();
  const { currency, setCurrency, sampleKit, setIsKitOpen, setIsCmdOpen, setIsCatalogRequestOpen } =
    useEka();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLightSurface, setIsLightSurface] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const kitCount = sampleKit.reduce((sum, item) => sum + item.quantity, 0);

  // Adaptive color inversion based on underlying [data-surface="light"|"dark"]
  useEffect(() => {
    const detectSurface = () => {
      setIsScrolled(window.scrollY > 24);
      const sections = document.querySelectorAll<HTMLElement>("[data-surface]");
      const probeY = 36;
      for (const el of sections) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          setIsLightSurface(el.dataset.surface === "light");
          return;
        }
      }
      setIsLightSurface(false);
    };

    detectSurface();
    window.addEventListener("scroll", detectSurface, { passive: true });
    window.addEventListener("resize", detectSurface);
    return () => {
      window.removeEventListener("scroll", detectSurface);
      window.removeEventListener("resize", detectSurface);
    };
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300",
          isLightSurface ? "text-[#161214]" : "text-[#FBF6EE]",
          isScrolled &&
            (isLightSurface
              ? "bg-[#FBF6EE]/88 backdrop-blur-md border-b border-[#D4A24C]/25"
              : "bg-[#0E111B]/82 backdrop-blur-md border-b border-[#D4A24C]/20")
        )}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Wordmark */}
          <Link
            href="/"
            className="group flex items-center gap-3 focus-visible:outline-none"
          >
            <span
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full border font-mono text-[10px] tracking-widest transition-colors duration-300",
                isLightSurface
                  ? "border-[#14100E]/30 text-[#14100E]"
                  : "border-[#C59B5F]/50 text-[#C59B5F]"
              )}
            >
              EKA
            </span>
            <div className="flex flex-col leading-none">
              <span className="text-sm font-semibold tracking-[0.2em]">
                EKA EYEWEAR
              </span>
              <span
                className={cn(
                  "mt-1 font-mono text-[9px] tracking-[0.18em] transition-colors duration-300",
                  isLightSurface ? "text-[#5C524B]" : "text-[#A89F96]"
                )}
              >
                INDIA · ITALY
              </span>
            </div>
          </Link>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() => setIsCmdOpen(true)}
              className={cn(
                "hidden items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-opacity hover:opacity-70 md:inline-flex cursor-pointer"
              )}
              aria-label="Open command palette"
            >
              <Search className="h-3.5 w-3.5" />
              <span>⌘K</span>
            </button>

            <select
              aria-label="Select currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className={cn(
                "bg-transparent font-mono text-[11px] uppercase tracking-[0.12em] outline-none cursor-pointer",
                isLightSurface ? "text-[#14100E]" : "text-[#F7F3EC]"
              )}
            >
              {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
                <option
                  key={code}
                  value={code}
                  className="bg-[#14100E] text-[#F7F3EC]"
                >
                  {code}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setIsKitOpen(true)}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-opacity hover:opacity-70 cursor-pointer"
              aria-label="Open Sample Kit"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span className="tabular-nums">
                <NumberFlow value={kitCount} />
              </span>
            </button>

            {/* Olta-inspired Mechanical Split-Character MENU Trigger */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="group font-mono text-xs uppercase tracking-[0.2em] cursor-pointer"
              aria-label="Open navigation menu"
            >
              <SplitText text="MENU" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Height Slide-Over Navigation Drawer (Olta Nachfolge style) */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-[#14100E]/65 backdrop-blur-md"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex h-full w-full max-w-md flex-col justify-between border-l border-[#F7F3EC]/10 bg-[#14100E] p-8 text-[#F7F3EC] sm:p-10"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C59B5F]">
                  / NAVIGATION
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#F7F3EC] cursor-pointer"
                >
                  <SplitText text="CLOSE" />
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="my-auto flex flex-col gap-4 py-8" aria-label="Primary drawer">
                {NAV_LINKS.map((link) => {
                  const active = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={cn(
                        "group flex items-baseline gap-4 text-3xl font-medium tracking-tight transition-colors sm:text-4xl",
                        active
                          ? "text-[#C59B5F]"
                          : "text-[#F7F3EC] hover:text-[#C59B5F]"
                      )}
                    >
                      <span className="font-mono text-xs text-[#A89F96]">
                        {link.tag}
                      </span>
                      <SplitText text={link.label} />
                    </Link>
                  );
                })}
              </nav>

              <div className="space-y-4 border-t border-[#F7F3EC]/12 pt-6">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setIsCatalogRequestOpen(true);
                  }}
                  className="w-full rounded-full bg-[#F7F3EC] px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#14100E] transition-transform active:scale-[0.98] cursor-pointer"
                >
                  Request Private Catalog
                </button>
                <div className="flex items-center justify-between font-mono text-[11px] text-[#A89F96]">
                  <a
                    href="mailto:info@ekaeyewear.com"
                    className="hover:text-[#F7F3EC]"
                  >
                    info@ekaeyewear.com
                  </a>
                  <span>Gujarat, India</span>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
