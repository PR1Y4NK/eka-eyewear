"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Drawer } from "vaul";
import NumberFlow from "@number-flow/react";
import { Check, Copy, Minus, Plus, X } from "lucide-react";
import { toast } from "sonner";
import { useEka } from "@/components/eka-provider";
import { CURRENCIES } from "@/data/eka-data";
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
    toast.success("Optical specifications copied");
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
        <Drawer.Overlay className="fixed inset-0 z-50 bg-[#14100E]/75 backdrop-blur-sm" />
        <Drawer.Content className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[90vh] max-w-2xl flex-col rounded-t-3xl border border-[#F7F3EC]/15 bg-[#14100E] p-6 text-[#F7F3EC] outline-none">
          <div className="mx-auto mb-5 h-1.5 w-12 shrink-0 rounded-full bg-[#F7F3EC]/20" />

          {selectedFrame && (
            <div className="overflow-y-auto pr-1">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C59B5F]">
                    {selectedFrame.collectionName} · {selectedFrame.sku}
                  </span>
                  <Drawer.Title className="mt-1 text-2xl font-semibold tracking-tight text-[#F7F3EC]">
                    {selectedFrame.name}
                  </Drawer.Title>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedFrame(null)}
                  className="rounded-full border border-[#F7F3EC]/15 p-2 text-[#A89F96] hover:text-[#F7F3EC] cursor-pointer"
                  aria-label="Close drawer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 grid gap-6 sm:grid-cols-2">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#F7F3EC]/12 bg-black/40">
                  <Image
                    src={selectedFrame.image}
                    alt={selectedFrame.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 320px"
                  />
                </div>

                <div className="flex flex-col justify-between gap-4">
                  <p className="text-sm leading-relaxed text-[#A89F96]">
                    {selectedFrame.description}
                  </p>

                  {/* Optical Dimensions */}
                  <div className="grid grid-cols-3 gap-2 rounded-2xl border border-[#F7F3EC]/12 bg-[#F7F3EC]/[0.03] p-3 text-center">
                    <div>
                      <div className="font-mono text-[10px] text-[#A89F96]">LENS</div>
                      <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#F7F3EC]">
                        {selectedFrame.lensWidth}mm
                      </div>
                    </div>
                    <div className="border-x border-[#F7F3EC]/12">
                      <div className="font-mono text-[10px] text-[#A89F96]">BRIDGE</div>
                      <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#F7F3EC]">
                        {selectedFrame.bridge}mm
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] text-[#A89F96]">TEMPLE</div>
                      <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#F7F3EC]">
                        {selectedFrame.temple}mm
                      </div>
                    </div>
                  </div>

                  {/* Colorways */}
                  <div>
                    <div className="mb-2 flex items-center justify-between text-xs">
                      <span className="font-mono text-[#A89F96]">ACETATE FINISH</span>
                      <span className="text-[#F7F3EC]">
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
                              ? "scale-110 border-[#C59B5F] ring-2 ring-[#C59B5F]/35"
                              : "border-[#F7F3EC]/25 hover:scale-105"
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
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#F7F3EC]/12 pt-5">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#A89F96]">
                    Sample Estimate · MOQ {selectedFrame.moq} pcs
                  </div>
                  <div className="mt-1 flex items-baseline gap-1 font-mono text-2xl font-semibold tabular-nums text-[#F7F3EC]">
                    <span>{symbol}</span>
                    <NumberFlow value={totalEstimate} />
                    <span className="ml-1 text-xs font-normal text-[#A89F96]">
                      ({symbol}
                      {unitPrice}/frame)
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="flex items-center rounded-full border border-[#F7F3EC]/20 bg-[#F7F3EC]/[0.04] px-1.5 py-1">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="rounded-full p-1.5 text-[#A89F96] hover:text-[#F7F3EC] cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center font-mono text-xs tabular-nums text-[#F7F3EC]">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      className="rounded-full p-1.5 text-[#A89F96] hover:text-[#F7F3EC] cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={copySpecs}
                    className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#F7F3EC]/20 px-4 text-xs font-medium text-[#F7F3EC] transition-colors hover:border-[#C59B5F] cursor-pointer"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>Specs</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      addToKit(
                        selectedFrame,
                        selectedFrame.colorways[selectedColorIndex]?.name,
                        qty
                      );
                      setSelectedFrame(null);
                    }}
                    className="inline-flex h-10 items-center justify-center rounded-full bg-[#F7F3EC] px-5 text-xs font-medium text-[#14100E] transition-transform hover:bg-white active:scale-[0.97] cursor-pointer"
                  >
                    Add to Sample Kit
                  </button>
                </div>
              </div>
            </div>
          )}
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
