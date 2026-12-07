"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MessageCircle, Plus, Sparkles } from "lucide-react";
import { useEka } from "@/components/eka-provider";
import { ACETATE_SWATCHES, FRAMES, WHATSAPP_BASE_URL } from "@/data/eka-data";
import { cn } from "@/lib/utils";

const SILHOUETTES = [FRAMES[0], FRAMES[3], FRAMES[6]]; // Fusion Classic, Matt Professional, Basic Round
const FINISHES = ["Hand-Tumbled Gloss", "Tactile Matte", "Dual-Tone Laminated"] as const;
const PACKAGING = ["Linen Atelier Case", "Rigid Espresso Box", "Minimalist Travel Pouch"] as const;

export function OemStudio() {
  const { addToKit } = useEka();
  const [selectedFrame, setSelectedFrame] = useState(SILHOUETTES[0]);
  const [selectedSwatch, setSelectedSwatch] = useState(ACETATE_SWATCHES[0]);
  const [finish, setFinish] = useState<string>(FINISHES[0]);
  const [packaging, setPackaging] = useState<string>(PACKAGING[0]);
  const [brandName, setBrandName] = useState("ATELIER MILANO");

  const cleanBrand = brandName.trim() || "YOUR BRAND";
  const customBrief = `OEM: "${cleanBrand}" · ${finish} · ${packaging}`;

  const whatsappUrl = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
    `Hello EKA Eyewear OEM Desk,\nI configured a Private-Label concept:\n• Base Silhouette: ${selectedFrame.name} (${selectedFrame.sku})\n• Acetate Colorway: ${selectedSwatch.name}\n• Finish: ${finish}\n• Temple Laser Engraving: ${cleanBrand}\n• Packaging: ${packaging}`
  )}`;

  return (
    <div className="mx-auto max-w-6xl">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left: Live Temple Engraving & Acetate Preview */}
        <div className="lg:sticky lg:top-28 lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-[#14100E]/15 bg-[#14100E] p-6 text-[#F7F3EC] shadow-xl sm:p-8">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#C59B5F]">
              <span>LIVE PRIVATE-LABEL PREVIEW</span>
              <span>{selectedFrame.sku} BASE</span>
            </div>

            <div className="relative mt-5 aspect-[16/10] overflow-hidden rounded-2xl border border-[#F7F3EC]/12">
              <Image
                src={selectedFrame.image}
                alt={selectedFrame.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div
                className="absolute inset-0 opacity-25 mix-blend-color"
                style={{ backgroundColor: selectedSwatch.hex }}
              />
            </div>

            {/* Simulated Inner Temple Laser-Engraving Bar */}
            <div className="mt-6 rounded-2xl border border-[#F7F3EC]/15 bg-[#1D1714] p-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A89F96]">
                INNER TEMPLE LASER MARKING PREVIEW
              </div>
              <div
                className="mt-3 flex items-center justify-between rounded-xl border border-[#F7F3EC]/15 px-5 py-4"
                style={{
                  background: `linear-gradient(90deg, ${selectedSwatch.secondary}, ${selectedSwatch.hex})`,
                }}
              >
                <span className="font-serif text-lg tracking-[0.26em] text-[#F7F3EC] drop-shadow-sm sm:text-xl">
                  {cleanBrand.toUpperCase()}
                </span>
                <span className="font-mono text-[10px] tracking-widest text-[#F7F3EC]/80">
                  {selectedFrame.lensWidth}□{selectedFrame.bridge}-{selectedFrame.temple} · HANDCRAFTED IN INDIA
                </span>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#A89F96]">
                <span>Finish: {finish}</span>
                <span>Case: {packaging}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Interactive Controls */}
        <div className="space-y-8 rounded-3xl border border-[#14100E]/12 bg-white p-6 text-[#14100E] sm:p-8 lg:col-span-6">
          {/* 1. Brand Engraving */}
          <div>
            <label
              htmlFor="oem-brand-input"
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B85D3B]"
            >
              01 · Your Brand / Optical House Name
            </label>
            <input
              id="oem-brand-input"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              maxLength={24}
              placeholder="Enter brand name for temple laser engraving"
              className="mt-2.5 w-full rounded-xl border border-[#14100E]/20 bg-[#F7F3EC]/60 px-4 py-3 text-base font-medium text-[#14100E] focus:border-[#B85D3B] focus:outline-none"
            />
          </div>

          {/* 2. Base Silhouette */}
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B85D3B]">
              02 · Select Base Silhouette
            </div>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
              {SILHOUETTES.map((frame) => {
                const active = selectedFrame.sku === frame.sku;
                return (
                  <button
                    key={frame.sku}
                    type="button"
                    onClick={() => setSelectedFrame(frame)}
                    className={cn(
                      "rounded-2xl border p-3.5 text-left transition-all cursor-pointer",
                      active
                        ? "border-[#14100E] bg-[#14100E] text-[#F7F3EC]"
                        : "border-[#14100E]/15 bg-[#F7F3EC]/50 text-[#14100E] hover:border-[#14100E]/40"
                    )}
                  >
                    <div className="font-mono text-[10px] opacity-75">{frame.sku}</div>
                    <div className="mt-1 text-sm font-semibold">{frame.name}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Cellulose Acetate Palette */}
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B85D3B]">
              03 · Cellulose Acetate Colorway
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              {ACETATE_SWATCHES.map((swatch) => {
                const active = selectedSwatch.id === swatch.id;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    onClick={() => setSelectedSwatch(swatch)}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl border p-3 text-left transition-all cursor-pointer",
                      active
                        ? "border-[#14100E] bg-[#F7F3EC]"
                        : "border-[#14100E]/12 hover:border-[#14100E]/35"
                    )}
                  >
                    <span
                      className="h-6 w-6 shrink-0 rounded-full border border-[#14100E]/20"
                      style={{
                        background: `linear-gradient(135deg, ${swatch.hex} 50%, ${swatch.secondary} 50%)`,
                      }}
                    />
                    <span className="text-xs font-semibold text-[#14100E]">
                      {swatch.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Surface Finish & Packaging */}
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B85D3B]">
                04 · Surface Finish
              </div>
              <div className="mt-2.5 flex flex-col gap-2">
                {FINISHES.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFinish(f)}
                    className={cn(
                      "rounded-xl border px-3.5 py-2 text-left text-xs font-medium transition-colors cursor-pointer",
                      finish === f
                        ? "border-[#14100E] bg-[#14100E] text-[#F7F3EC]"
                        : "border-[#14100E]/15 text-[#5C524B] hover:border-[#14100E]/40"
                    )}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B85D3B]">
                05 · Custom Packaging
              </div>
              <div className="mt-2.5 flex flex-col gap-2">
                {PACKAGING.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPackaging(p)}
                    className={cn(
                      "rounded-xl border px-3.5 py-2 text-left text-xs font-medium transition-colors cursor-pointer",
                      packaging === p
                        ? "border-[#14100E] bg-[#14100E] text-[#F7F3EC]"
                        : "border-[#14100E]/15 text-[#5C524B] hover:border-[#14100E]/40"
                    )}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-3 border-t border-[#14100E]/10 pt-6">
            <button
              type="button"
              onClick={() =>
                addToKit(selectedFrame, selectedSwatch.name, 1, customBrief)
              }
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#14100E] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-[#F7F3EC] transition-transform hover:bg-[#241D1A] active:scale-[0.98] cursor-pointer"
            >
              <Plus className="h-4 w-4 text-[#C59B5F]" />
              <span>Add Custom Brief to Kit</span>
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B85D3B] bg-[#B85D3B]/10 px-5 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-[#B85D3B] transition-colors hover:bg-[#B85D3B] hover:text-[#F7F3EC]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp OEM Desk</span>
            </a>
          </div>
          <p className="flex items-center gap-2 text-xs text-[#5C524B]">
            <Sparkles className="h-3.5 w-3.5 text-[#B85D3B]" />
            All private-label CAD specifications are developed confidentially under NDA.
          </p>
        </div>
      </div>
    </div>
  );
}
