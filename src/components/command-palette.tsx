"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { ArrowRight, Coins, Compass, Glasses, Search } from "lucide-react";
import { useEka } from "@/components/eka-provider";
import { CURRENCIES, FRAMES, type CurrencyCode } from "@/data/eka-data";

export function CommandPalette() {
  const router = useRouter();
  const { isCmdOpen, setIsCmdOpen, setSelectedFrame, setCurrency } = useEka();

  if (!isCmdOpen) return null;

  const navigate = (href: string) => {
    setIsCmdOpen(false);
    router.push(href);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 p-4 pt-[14vh] backdrop-blur-sm"
      onClick={() => setIsCmdOpen(false)}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#101014] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Command label="EKA Atelier Command Palette" className="flex flex-col">
          <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
            <Search className="h-4 w-4 text-[#C8A26A]" />
            <Command.Input
              autoFocus
              placeholder="Search SKUs (FC001, MF002), collections, or pages..."
              className="w-full bg-transparent text-sm text-[#F7F5F0] placeholder:text-[#71717A] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setIsCmdOpen(false)}
              className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[10px] text-[#A1A1AA] hover:text-white cursor-pointer"
            >
              ESC
            </button>
          </div>

          <Command.List className="max-h-[360px] overflow-y-auto p-2">
            <Command.Empty className="py-8 text-center text-sm text-[#A1A1AA]">
              No matching frames or pages found.
            </Command.Empty>

            <Command.Group
              heading="Frames & Optical SKUs"
              className="px-2 py-1.5 font-mono text-[10px] uppercase tracking-widest text-[#71717A]"
            >
              {FRAMES.map((frame) => (
                <Command.Item
                  key={frame.sku}
                  value={`${frame.sku} ${frame.name} ${frame.collectionName} ${frame.finish}`}
                  onSelect={() => {
                    setIsCmdOpen(false);
                    setSelectedFrame(frame);
                  }}
                  className="mt-1 flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm text-[#F7F5F0] aria-selected:bg-white/[0.08]"
                >
                  <div className="flex items-center gap-3">
                    <Glasses className="h-4 w-4 text-[#C8A26A]" />
                    <div>
                      <span className="font-medium">{frame.name}</span>
                      <span className="ml-2 font-mono text-xs text-[#A1A1AA]">
                        {frame.sku}
                      </span>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-[#A1A1AA]">
                    {frame.lensWidth}□{frame.bridge}-{frame.temple}
                  </span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group
              heading="Pages"
              className="mt-2 px-2 py-1.5 font-mono text-[10px] uppercase tracking-widest text-[#71717A]"
            >
              {[
                { label: "Atelier Home", href: "/" },
                { label: "Collections & Catalog", href: "/collections" },
                { label: "10-Step CNC Manufacturing", href: "/manufacturing" },
                { label: "Our Story & Founders", href: "/our-story" },
                { label: "Partner With Us (B2B)", href: "/contact" },
              ].map((page) => (
                <Command.Item
                  key={page.href}
                  value={page.label}
                  onSelect={() => navigate(page.href)}
                  className="mt-1 flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-sm text-[#F7F5F0] aria-selected:bg-white/[0.08]"
                >
                  <span className="flex items-center gap-3">
                    <Compass className="h-4 w-4 text-[#A1A1AA]" />
                    {page.label}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#71717A]" />
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group
              heading="Switch Currency"
              className="mt-2 px-2 py-1.5 font-mono text-[10px] uppercase tracking-widest text-[#71717A]"
            >
              {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
                <Command.Item
                  key={code}
                  value={`currency ${code} ${CURRENCIES[code].label}`}
                  onSelect={() => {
                    setCurrency(code);
                    setIsCmdOpen(false);
                  }}
                  className="mt-1 flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-sm text-[#F7F5F0] aria-selected:bg-white/[0.08]"
                >
                  <span className="flex items-center gap-3">
                    <Coins className="h-4 w-4 text-[#C8A26A]" />
                    {CURRENCIES[code].label}
                  </span>
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
