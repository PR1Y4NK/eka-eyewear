"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Search, ShoppingBag, X } from "lucide-react";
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
  const {
    currency,
    setCurrency,
    sampleKit,
    setIsKitOpen,
    setIsCmdOpen,
    setIsCatalogRequestOpen,
  } = useEka();
  const [menuOpen, setMenuOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [isLightSurface, setIsLightSurface] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const rafRef = useRef<number | null>(null);
  const currencyMenuRef = useRef<HTMLDivElement | null>(null);

  const kitCount = sampleKit.reduce((sum, item) => sum + item.quantity, 0);

  // Zero-jank rAF-throttled surface detection
  useEffect(() => {
    const detectSurface = () => {
      rafRef.current = null;
      setIsScrolled(window.scrollY > 16);
      const sections = document.querySelectorAll<HTMLElement>("[data-surface]");
      const probeY = 44;
      for (const el of sections) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          setIsLightSurface(el.dataset.surface === "light");
          return;
        }
      }
      setIsLightSurface(false);
    };

    const onScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(detectSurface);
    };

    detectSurface();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Close currency popover on outside click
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
    setMenuOpen(false);
    setCurrencyOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-colors duration-200",
          isLightSurface
            ? "bg-[#FBF6EE]/96 text-[#161214] border-b border-[#D4A24C]/25"
            : isScrolled
              ? "bg-[#0E111B]/95 text-[#FBF6EE] border-b border-[#D4A24C]/20"
              : "bg-transparent text-[#FBF6EE]"
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-8">
          {/* Wordmark */}
          <Link
            href="/"
            className="group flex h-11 items-center gap-2.5 focus-visible:outline-none sm:gap-3"
          >
            <span
              className={cn(
                "chamfer-sm flex h-8 w-8 shrink-0 items-center justify-center border font-mono text-[10px] tracking-widest transition-colors duration-200",
                isLightSurface
                  ? "border-[#161214]/35 text-[#161214]"
                  : "border-[#F2992E]/65 text-[#F2992E]"
              )}
            >
              EKA
            </span>
            <div className="flex flex-col leading-none">
              <span className="text-xs font-semibold tracking-[0.18em] sm:text-sm sm:tracking-[0.2em]">
                EKA EYEWEAR
              </span>
              <span
                className={cn(
                  "mt-1 font-mono text-[9px] tracking-[0.14em] transition-colors duration-200",
                  isLightSurface ? "text-[#5A504B]" : "text-[#B2A99F]"
                )}
              >
                GUJARAT, INDIA · EST. 2021
              </span>
            </div>
          </Link>

          {/* Right Action Cluster — Every control shares exact h-11 flex items-center baseline */}
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() => setIsCmdOpen(true)}
              className="hidden h-11 items-center gap-1.5 font-mono text-[11px] leading-none uppercase tracking-[0.14em] transition-opacity hover:opacity-70 md:inline-flex cursor-pointer"
              aria-label="Open command palette"
            >
              <Search className="h-3.5 w-3.5" />
              <span>⌘K</span>
            </button>

            {/* Custom Currency Button + Popover (Zero native <select> misalignment) */}
            <div ref={currencyMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setCurrencyOpen((o) => !o)}
                aria-haspopup="listbox"
                aria-expanded={currencyOpen}
                aria-label="Select currency"
                className="inline-flex h-11 items-center gap-1 font-mono text-[11px] leading-none uppercase tracking-[0.12em] text-current transition-opacity hover:opacity-75 cursor-pointer"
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
                  className="chamfer-sm absolute right-0 top-11 z-50 w-28 bg-[#D4A24C]/40 p-[1px] shadow-xl"
                >
                  <div className="chamfer-sm bg-[#0E111B] p-1 text-[#FBF6EE]">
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
                          "chamfer-sm flex w-full items-center justify-between px-2.5 py-2 font-mono text-[11px] transition-colors cursor-pointer",
                          currency === code
                            ? "bg-[#F2992E] text-[#0E111B] font-semibold"
                            : "text-[#FBF6EE] hover:bg-[#FBF6EE]/10"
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
              className="inline-flex h-11 items-center gap-1.5 font-mono text-[11px] leading-none uppercase tracking-[0.12em] text-current transition-opacity hover:opacity-75 cursor-pointer"
              aria-label="Open Sample Kit"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span className="tabular-nums">{kitCount}</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="group inline-flex h-11 items-center font-mono text-[11px] leading-none uppercase tracking-[0.18em] text-current cursor-pointer"
              aria-label="Open navigation menu"
            >
              <SplitText text="MENU" />
            </button>
          </div>
        </div>
      </header>

      {/* Pure CSS GPU-Composited Slide-Over Navigation Drawer */}
      <div
        aria-hidden={!menuOpen}
        className={cn(
          "fixed inset-0 z-50 flex justify-end overflow-hidden transition-opacity duration-300",
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        )}
      >
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 bg-[#0E111B]/75"
        />

        <aside
          className={cn(
            "relative z-10 flex h-full w-full max-w-[100vw] flex-col justify-between overflow-y-auto border-l border-[#D4A24C]/20 bg-[#0E111B] p-6 text-[#FBF6EE] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:max-w-md sm:p-10",
            menuOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F2992E]">
              / NAVIGATION
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="group inline-flex h-11 items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#FBF6EE] cursor-pointer"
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
                      ? "text-[#F2992E]"
                      : "text-[#FBF6EE] hover:text-[#F2992E]"
                  )}
                >
                  <span className="font-mono text-xs text-[#B2A99F]">
                    {link.tag}
                  </span>
                  <SplitText text={link.label} />
                </Link>
              );
            })}
          </nav>

          <div className="space-y-4 border-t border-[#FBF6EE]/12 pt-6">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setIsCatalogRequestOpen(true);
              }}
              className="chamfer-sm w-full bg-[#FBF6EE] px-5 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#0E111B] transition-transform active:scale-[0.98] cursor-pointer"
            >
              Request Private Catalog
            </button>
            <div className="flex items-center justify-between font-mono text-[11px] text-[#B2A99F]">
              <a
                href="mailto:info@ekaeyewear.com"
                className="hover:text-[#FBF6EE]"
              >
                info@ekaeyewear.com
              </a>
              <span>Gujarat, India</span>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
