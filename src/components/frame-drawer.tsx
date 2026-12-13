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
        <Drawer.Overlay className="fixed inset-0 z-50 bg-[#0E111B]/75 backdrop-blur-sm" />
        <Drawer.Content className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[90vh] max-w-2xl flex-col rounded-t-3xl border border-[#FBF6EE]/15 bg-[#0E111B] p-6 text-[#FBF6EE] outline-none">
          <div className="mx-auto mb-5 h-1.5 w-12 shrink-0 rounded-full bg-[#FBF6EE]/20" />

          {selectedFrame && (
            <div className="overflow-y-auto pr-1">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F2992E]">
                    {selectedFrame.collectionName} · {selectedFrame.sku}
                  </span>
                  <Drawer.Title className="mt-1 text-2xl font-semibold tracking-tight text-[#FBF6EE]">
                    {selectedFrame.name}
                  </Drawer.Title>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedFrame(null)}
                  className="rounded-full border border-[#FBF6EE]/15 p-2 text-[#B2A99F] hover:text-[#FBF6EE] cursor-pointer"
                  aria-label="Close drawer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 grid gap-6 sm:grid-cols-2">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#FBF6EE]/12 bg-black/40">
                  <Image
                    src={selectedFrame.image}
                    alt={selectedFrame.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 320px"
                  />
                </div>

                <div className="flex flex-col justify-between gap-4">
                  <p className="text-sm leading-relaxed text-[#B2A99F]">
                    {selectedFrame.description}
                  </p>

                  {/* Optical Dimensions */}
                  <div className="grid grid-cols-3 gap-2 rounded-2xl border border-[#FBF6EE]/12 bg-[#FBF6EE]/[0.03] p-3 text-center">
                    <div>
                      <div className="font-mono text-[10px] text-[#B2A99F]">LENS</div>
                      <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#FBF6EE]">
                        {selectedFrame.lensWidth}mm
                      </div>
                    </div>
                    <div className="border-x border-[#FBF6EE]/12">
                      <div className="font-mono text-[10px] text-[#B2A99F]">BRIDGE</div>
                      <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#FBF6EE]">
                        {selectedFrame.bridge}mm
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] text-[#B2A99F]">TEMPLE</div>
                      <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#FBF6EE]">
                        {selectedFrame.temple}mm
                      </div>
                    </div>
                  </div>

                  {/* Colorways */}
                  <div>
                    <div className="mb-2 flex items-center justify-between text-xs">
                      <span className="font-mono text-[#B2A99F]">ACETATE FINISH</span>
                      <span className="text-[#FBF6EE]">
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
                              ? "scale-110 border-[#F2992E] ring-2 ring-[#F2992E]/35"
                              : "border-[#FBF6EE]/25 hover:scale-105"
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
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#FBF6EE]/12 pt-5">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#B2A99F]">
                    Sample Estimate · MOQ {selectedFrame.moq} pcs
                  </div>
                  <div className="mt-1 flex items-baseline gap-1 font-mono text-2xl font-semibold tabular-nums text-[#FBF6EE]">
                    <span>{symbol}</span>
                    <NumberFlow value={totalEstimate} />
                    <span className="ml-1 text-xs font-normal text-[#B2A99F]">
                      ({symbol}
                      {unitPrice}/frame)
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="flex items-center rounded-full border border-[#FBF6EE]/20 bg-[#FBF6EE]/[0.04] px-1.5 py-1">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="rounded-full p-1.5 text-[#B2A99F] hover:text-[#FBF6EE] cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center font-mono text-xs tabular-nums text-[#FBF6EE]">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      className="rounded-full p-1.5 text-[#B2A99F] hover:text-[#FBF6EE] cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={copySpecs}
                    className="chamfer-oct-sm inline-flex h-10 items-center gap-1.5 border border-[#FBF6EE]/25 px-4 font-mono text-[11px] uppercase tracking-wider text-[#FBF6EE] transition-colors hover:border-[#F2992E] cursor-pointer"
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
                    className="chamfer-oct-sm inline-flex h-10 items-center justify-center bg-[#F2992E] px-5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0E111B] transition-colors hover:bg-[#FFA83E] active:scale-[0.97] cursor-pointer"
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
