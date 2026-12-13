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
    <div className="chamfer-lg group bg-[#0E111B]/20 p-[1px] transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-[#C83E2B]">
      <article className="chamfer-lg relative flex h-full flex-col overflow-hidden bg-white">
        <div
          onClick={() => setSelectedFrame(frame)}
          className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#F3EADC]"
        >
          <Image
            src={frame.image}
            alt={frame.name}
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute left-3.5 top-3.5 flex items-center gap-1.5">
            <span className="chamfer-sm bg-[#0E111B] px-2.5 py-1 font-mono text-[10px] tracking-widest text-[#FBF6EE]">
              {frame.sku}
            </span>
            <span className="chamfer-sm bg-[#FBF6EE] px-2.5 py-1 font-mono text-[10px] text-[#0E111B]">
              {frame.finish}
            </span>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedFrame(frame);
            }}
            className="chamfer-sm absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center bg-[#0E111B] text-[#FBF6EE] opacity-0 transition-opacity duration-200 group-hover:opacity-100 hover:bg-[#C83E2B] cursor-pointer"
            aria-label={`Inspect ${frame.name}`}
          >
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-1 flex-col justify-between p-5 text-[#0E111B]">
          <div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C83E2B]">
                  {frame.collectionName}
                </p>
                <h3
                  onClick={() => setSelectedFrame(frame)}
                  className="mt-1 cursor-pointer text-lg font-semibold tracking-tight text-[#0E111B] transition-colors group-hover:text-[#C83E2B]"
                >
                  {frame.name}
                </h3>
              </div>
              <div className="text-right font-mono text-base font-semibold tabular-nums text-[#0E111B]">
                {symbol}
                <NumberFlow value={price} />
              </div>
            </div>

            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#5A504B]">
              {frame.description}
            </p>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-[#0E111B]/10 pt-4">
            <div className="flex items-center gap-1.5">
              {frame.colorways.map((c) => (
                <span
                  key={c.name}
                  title={c.name}
                  className="h-3.5 w-3.5 border border-[#0E111B]/25"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
              <span className="ml-2 font-mono text-[11px] tabular-nums text-[#5A504B]">
                {frame.lensWidth}□{frame.bridge}-{frame.temple}
              </span>
            </div>

            <button
              type="button"
              onClick={() => addToKit(frame)}
              className="chamfer-sm inline-flex items-center gap-1 bg-[#0E111B] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FBF6EE] transition-colors duration-200 hover:bg-[#C83E2B] active:scale-[0.97] cursor-pointer"
            >
              <Plus className="h-3 w-3" />
              <span>Sample</span>
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
