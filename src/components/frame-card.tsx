"use client";

import React from "react";
import Image from "next/image";
import NumberFlow from "@number-flow/react";
import { ArrowUpRight, Plus } from "lucide-react";
import { useEka } from "@/components/eka-provider";
import { CURRENCIES, type FrameSKU } from "@/data/eka-data";

export function FrameCard({ frame }: { frame: FrameSKU }) {
  const { currency, setSelectedFrame, addToKit } = useEka();
  const rate = CURRENCIES[currency].rate;
  const symbol = CURRENCIES[currency].symbol;
  const price = Math.round(frame.priceUsd * rate);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#14100E]/12 bg-white transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#B85D3B]/50 hover:shadow-[0_18px_40px_rgba(20,16,14,0.08)]">
      <div
        onClick={() => setSelectedFrame(frame)}
        className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#EFE9DE]"
      >
        <Image
          src={frame.image}
          alt={frame.name}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute left-3.5 top-3.5 flex items-center gap-1.5">
          <span className="rounded-full bg-[#14100E]/85 px-2.5 py-1 font-mono text-[10px] tracking-widest text-[#F7F3EC] backdrop-blur-sm">
            {frame.sku}
          </span>
          <span className="rounded-full bg-[#F7F3EC]/90 px-2.5 py-1 font-mono text-[10px] text-[#14100E] backdrop-blur-sm">
            {frame.finish}
          </span>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setSelectedFrame(frame);
          }}
          className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#14100E]/85 text-[#F7F3EC] opacity-0 transition-opacity duration-200 group-hover:opacity-100 hover:bg-[#B85D3B] cursor-pointer"
          aria-label={`Inspect ${frame.name}`}
        >
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 text-[#14100E]">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#B85D3B]">
                {frame.collectionName}
              </p>
              <h3
                onClick={() => setSelectedFrame(frame)}
                className="mt-1 cursor-pointer text-lg font-semibold tracking-tight text-[#14100E] transition-colors group-hover:text-[#B85D3B]"
              >
                {frame.name}
              </h3>
            </div>
            <div className="text-right font-mono text-base font-semibold tabular-nums text-[#14100E]">
              {symbol}
              <NumberFlow value={price} />
            </div>
          </div>

          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#5C524B]">
            {frame.description}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#14100E]/10 pt-4">
          <div className="flex items-center gap-1.5">
            {frame.colorways.map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="h-3.5 w-3.5 rounded-full border border-[#14100E]/20"
                style={{
                  background: c.secondaryHex
                    ? `linear-gradient(135deg, ${c.hex} 50%, ${c.secondaryHex} 50%)`
                    : c.hex,
                }}
              />
            ))}
            <span className="ml-2 font-mono text-[11px] tabular-nums text-[#5C524B]">
              {frame.lensWidth}□{frame.bridge}-{frame.temple}
            </span>
          </div>

          <button
            type="button"
            onClick={() => addToKit(frame)}
            className="inline-flex items-center gap-1 rounded-full border border-[#14100E]/20 bg-[#F7F3EC] px-3 py-1.5 text-xs font-medium text-[#14100E] transition-all duration-200 hover:border-[#14100E] hover:bg-[#14100E] hover:text-[#F7F3EC] active:scale-[0.97] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Sample</span>
          </button>
        </div>
      </div>
    </article>
  );
}
