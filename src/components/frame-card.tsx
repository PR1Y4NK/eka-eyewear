"use client";

import React from "react";
import Image from "next/image";
import NumberFlow from "@number-flow/react";
import { Plus } from "lucide-react";
import { useEka } from "@/components/eka-provider";
import { CURRENCIES, type FrameSKU } from "@/data/eka-data";

const COLLECTION_SWATCH: Record<FrameSKU["collectionId"], { label: string; hex: string }> = {
  fusion: { label: "PEACOCK EMERALD", hex: "#0F7B6C" },
  matt: { label: "MARIGOLD SAFFRON", hex: "#E5941A" },
  basics: { label: "SINDOOR VERMILION", hex: "#C0392B" },
};

export function FrameCard({ frame }: { frame: FrameSKU }) {
  const { currency, setSelectedFrame, addToKit } = useEka();
  const rate = CURRENCIES[currency].rate;
  const symbol = CURRENCIES[currency].symbol;
  const price = Math.round(frame.priceUsd * rate);
  const swatch = COLLECTION_SWATCH[frame.collectionId];

  return (
    <div className="chamfer-oct-lg group bg-[#161214] p-[1.25px] transition-transform duration-300 hover:-translate-y-1">
      <article className="chamfer-oct-lg flex h-full flex-col bg-[#FBF6EE]">
        {/* Exact Concept 1 Top Bar with SKU + Jewel Color Block */}
        <div className="flex h-11 items-stretch justify-between border-b border-[#161214]">
          <span className="flex items-center px-4 font-mono text-xs font-medium text-[#161214]">
            {frame.sku}
          </span>
          <div className="flex items-stretch">
            <span className="flex items-center pr-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#524944]">
              {swatch.label}
            </span>
            <span
              className="w-10 shrink-0 border-l border-[#161214]"
              style={{ backgroundColor: swatch.hex }}
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Inset Octagon-Chamfered Image Well */}
        <div
          onClick={() => setSelectedFrame(frame)}
          className="cursor-pointer p-4 pb-3"
        >
          <div className="chamfer-oct-md bg-[#161214] p-[1.2px]">
            <div className="chamfer-oct-md relative aspect-[4/3] w-full overflow-hidden bg-[#F4ECE0]">
              <Image
                src={frame.image}
                alt={frame.name}
                fill
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col justify-between px-4 pb-5 pt-1 text-[#161214]">
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <h3
                onClick={() => setSelectedFrame(frame)}
                className="cursor-pointer font-serif text-2xl font-bold tracking-[-0.015em] text-[#161214] transition-colors group-hover:text-[#C0392B]"
              >
                {frame.name}
              </h3>
              <span className="font-mono text-sm font-semibold tabular-nums text-[#161214]">
                {symbol}
                <NumberFlow value={price} />
              </span>
            </div>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#524944]">
              {frame.finish} · {frame.lensWidth}□{frame.bridge}-{frame.temple} · 8MM ACETATE
            </p>
          </div>

          <div className="mt-5 flex items-center justify-between gap-2">
            <div className="chamfer-oct-sm bg-[#161214] p-[1.2px]">
              <button
                type="button"
                onClick={() => setSelectedFrame(frame)}
                className="chamfer-oct-sm inline-flex items-center gap-1.5 bg-[#FBF6EE] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#161214] transition-colors hover:bg-[#161214] hover:text-[#FBF6EE] cursor-pointer"
              >
                INSPECT →
              </button>
            </div>
            <button
              type="button"
              onClick={() => addToKit(frame)}
              className="chamfer-oct-sm inline-flex items-center gap-1 bg-[#161214] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FBF6EE] transition-colors hover:bg-[#0F7B6C] cursor-pointer"
            >
              <Plus className="h-3 w-3" />
              <span>SAMPLE</span>
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
