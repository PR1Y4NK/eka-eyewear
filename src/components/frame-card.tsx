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
    <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/[0.09] bg-[#101014] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#C8A26A]/40">
      <div
        onClick={() => setSelectedFrame(frame)}
        className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-black/50"
      >
        <Image
          src={frame.image}
          alt={frame.name}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101014] via-transparent to-transparent opacity-70" />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="rounded-full border border-white/15 bg-black/60 px-2.5 py-1 font-mono text-[10px] tracking-widest text-[#F7F5F0] backdrop-blur-md">
            {frame.sku}
          </span>
          <span className="rounded-full border border-white/10 bg-black/50 px-2.5 py-1 font-mono text-[10px] text-[#A1A1AA] backdrop-blur-md">
            {frame.finish}
          </span>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setSelectedFrame(frame);
          }}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/60 text-[#F7F5F0] opacity-0 backdrop-blur-md transition-all duration-200 group-hover:opacity-100 hover:border-[#C8A26A] hover:text-[#C8A26A] cursor-pointer"
          aria-label={`Inspect ${frame.name}`}
        >
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-mono text-[10px] tracking-widest text-[#C8A26A]">
                {frame.collectionName.toUpperCase()}
              </p>
              <h3
                onClick={() => setSelectedFrame(frame)}
                className="mt-1 cursor-pointer text-lg font-semibold tracking-tight text-[#F7F5F0] transition-colors group-hover:text-[#C8A26A]"
              >
                {frame.name}
              </h3>
            </div>
            <div className="text-right font-mono text-base font-semibold tabular-nums text-[#F7F5F0]">
              {symbol}
              <NumberFlow value={price} />
            </div>
          </div>

          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#A1A1AA]">
            {frame.description}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4">
          <div className="flex items-center gap-1.5">
            {frame.colorways.map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="h-3.5 w-3.5 rounded-full border border-white/20"
                style={{
                  background: c.secondaryHex
                    ? `linear-gradient(135deg, ${c.hex} 50%, ${c.secondaryHex} 50%)`
                    : c.hex,
                }}
              />
            ))}
            <span className="ml-2 font-mono text-[11px] tabular-nums text-[#71717A]">
              {frame.lensWidth}□{frame.bridge}-{frame.temple}
            </span>
          </div>

          <button
            type="button"
            onClick={() => addToKit(frame)}
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#F7F5F0] transition-all duration-200 hover:border-[#C8A26A]/60 hover:bg-[#C8A26A]/15 active:scale-[0.97] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5 text-[#C8A26A]" />
            <span>Sample</span>
          </button>
        </div>
      </div>
    </article>
  );
}
