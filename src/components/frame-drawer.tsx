"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Drawer } from "vaul";
import NumberFlow from "@number-flow/react";
import { Check, Copy, Minus, Plus, X } from "lucide-react";
import { toast } from "sonner";
import { useEka } from "@/components/eka-provider";
import { CURRENCIES } from "@/data/eka-data";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function FrameDrawer() {
  const { selectedFrame, setSelectedFrame, currency, addToKit } = useEka();
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setSelectedColorIndex(0);
    setQty(1);
    setCopied(false);
  }, [selectedFrame]);

  const rate = CURRENCIES[currency].rate;
  const symbol = CURRENCIES[currency].symbol;
  const unitPrice = selectedFrame ? Math.round(selectedFrame.priceUsd * rate) : 0;
  const totalEstimate = unitPrice * qty;

  const copySpecs = () => {
    if (!selectedFrame) return;
    const text = `${selectedFrame.name} (${selectedFrame.sku}) | ${selectedFrame.lensWidth}-${selectedFrame.bridge}-${selectedFrame.temple}mm | ${selectedFrame.material} | ${selectedFrame.hinge}`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    toast.success("Optical spec sheet copied to clipboard");
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Drawer.Root
      open={Boolean(selectedFrame)}
      onOpenChange={(open) => {
        if (!open) setSelectedFrame(null);
      }}
    >
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm" />
        <Drawer.Content className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[90vh] max-w-2xl flex-col rounded-t-3xl border border-white/15 bg-[#0F0F12] p-6 outline-none">
          <div className="mx-auto mb-5 h-1.5 w-12 shrink-0 rounded-full bg-white/20" />

          {selectedFrame && (
            <div className="overflow-y-auto pr-1">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs tracking-widest text-[#C8A26A]">
                    {selectedFrame.collectionName.toUpperCase()} · {selectedFrame.sku}
                  </span>
                  <Drawer.Title className="mt-1 text-2xl font-semibold tracking-tight text-[#F7F5F0]">
                    {selectedFrame.name}
                  </Drawer.Title>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedFrame(null)}
                  className="rounded-full border border-white/10 p-2 text-[#A1A1AA] hover:text-white cursor-pointer"
                  aria-label="Close drawer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 grid gap-6 sm:grid-cols-2">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-black/40">
                  <Image
                    src={selectedFrame.image}
                    alt={selectedFrame.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 320px"
                  />
                </div>

                <div className="flex flex-col justify-between gap-4">
                  <p className="text-sm leading-relaxed text-[#A1A1AA]">
                    {selectedFrame.description}
                  </p>

                  {/* Optical Dimensions */}
                  <div className="grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-white/[0.02] p-3 text-center">
                    <div>
                      <div className="font-mono text-[10px] text-[#71717A]">LENS</div>
                      <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#F7F5F0]">
                        {selectedFrame.lensWidth}mm
                      </div>
                    </div>
                    <div className="border-x border-white/10">
                      <div className="font-mono text-[10px] text-[#71717A]">BRIDGE</div>
                      <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#F7F5F0]">
                        {selectedFrame.bridge}mm
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] text-[#71717A]">TEMPLE</div>
                      <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#F7F5F0]">
                        {selectedFrame.temple}mm
                      </div>
                    </div>
                  </div>

                  {/* Colorways */}
                  <div>
                    <div className="mb-2 flex items-center justify-between text-xs">
                      <span className="font-mono text-[#71717A]">COLORWAY</span>
                      <span className="text-[#F7F5F0]">
                        {selectedFrame.colorways[selectedColorIndex]?.name}
                      </span>
                    </div>
                    <div className="flex gap-2.5">
                      {selectedFrame.colorways.map((c, idx) => (
                        <button
                          key={c.name}
                          type="button"
                          onClick={() => setSelectedColorIndex(idx)}
                          className={cn(
                            "flex h-8 w-8 items-center justify-center rounded-full border transition-transform cursor-pointer",
                            idx === selectedColorIndex
                              ? "scale-110 border-[#C8A26A] ring-2 ring-[#C8A26A]/30"
                              : "border-white/20 hover:scale-105"
                          )}
                          style={{
                            background: c.secondaryHex
                              ? `linear-gradient(135deg, ${c.hex} 50%, ${c.secondaryHex} 50%)`
                              : c.hex,
                          }}
                          aria-label={c.name}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Specs & Pricing Footer */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div>
                  <div className="font-mono text-[11px] text-[#71717A]">
                    SAMPLE ESTIMATE · MOQ {selectedFrame.moq} PCS
                  </div>
                  <div className="mt-1 flex items-baseline gap-1 font-mono text-2xl font-semibold tabular-nums text-[#F7F5F0]">
                    <span>{symbol}</span>
                    <NumberFlow value={totalEstimate} />
                    <span className="ml-1 text-xs font-normal text-[#A1A1AA]">
                      ({symbol}
                      {unitPrice}/frame)
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="flex items-center rounded-full border border-white/15 bg-white/[0.03] px-1.5 py-1">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="rounded-full p-1.5 text-[#A1A1AA] hover:text-white cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center font-mono text-xs tabular-nums text-[#F7F5F0]">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      className="rounded-full p-1.5 text-[#A1A1AA] hover:text-white cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <Button variant="outline" size="md" onClick={copySpecs}>
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>Specs</span>
                  </Button>

                  <Button
                    variant="gold"
                    size="md"
                    onClick={() => {
                      addToKit(
                        selectedFrame,
                        selectedFrame.colorways[selectedColorIndex]?.name,
                        qty
                      );
                      setSelectedFrame(null);
                    }}
                  >
                    Add to Sample Kit
                  </Button>
                </div>
              </div>
            </div>
          )}
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
