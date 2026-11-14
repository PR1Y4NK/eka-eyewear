"use client";

import React from "react";
import Link from "next/link";
import { Drawer } from "vaul";
import NumberFlow from "@number-flow/react";
import { ArrowRight, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { useEka } from "@/components/eka-provider";
import { CURRENCIES } from "@/data/eka-data";
import { Button } from "@/components/ui/button";

export function SampleKitDrawer() {
  const { isKitOpen, setIsKitOpen, sampleKit, removeFromKit, clearKit, currency } =
    useEka();

  const rate = CURRENCIES[currency].rate;
  const symbol = CURRENCIES[currency].symbol;
  const totalValue = sampleKit.reduce(
    (sum, item) => sum + Math.round(item.frame.priceUsd * rate) * item.quantity,
    0
  );

  const handleRequestQuote = () => {
    if (sampleKit.length === 0) return;
    toast.success("Sample Kit inquiry prepared", {
      description: `Sent ${sampleKit.length} SKU selection(s) to info@ekaeyewear.com — response within 1–2 business days.`,
    });
    clearKit();
    setIsKitOpen(false);
  };

  return (
    <Drawer.Root open={isKitOpen} onOpenChange={setIsKitOpen}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm" />
        <Drawer.Content className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[85vh] max-w-xl flex-col rounded-t-3xl border border-white/15 bg-[#0F0F12] p-6 outline-none">
          <div className="mx-auto mb-5 h-1.5 w-12 shrink-0 rounded-full bg-white/20" />
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <Drawer.Title className="text-lg font-semibold text-[#F7F5F0]">
                B2B Sample Kit
              </Drawer.Title>
              <p className="font-mono text-xs text-[#A1A1AA]">
                PRIVATE-LABEL &amp; WHOLESALE DISPATCH · 15-DAY LEAD TIME
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsKitOpen(false)}
              className="rounded-full border border-white/10 p-2 text-[#A1A1AA] hover:text-white cursor-pointer"
              aria-label="Close Sample Kit"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="my-4 flex-1 space-y-3 overflow-y-auto">
            {sampleKit.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-white/15 p-8 text-center">
                <p className="text-sm text-[#A1A1AA]">
                  Your sample kit is empty. Select any frame from our collections to inspect
                  specs and add samples.
                </p>
                <Link
                  href="/collections"
                  onClick={() => setIsKitOpen(false)}
                  className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#C8A26A] hover:underline"
                >
                  Explore Collections <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ) : (
              sampleKit.map((item) => (
                <div
                  key={`${item.frame.sku}-${item.colorway}`}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3"
                >
                  <div>
                    <div className="text-sm font-medium text-[#F7F5F0]">
                      {item.frame.name}{" "}
                      <span className="font-mono text-xs text-[#C8A26A]">
                        {item.frame.sku}
                      </span>
                    </div>
                    <div className="mt-0.5 font-mono text-xs text-[#A1A1AA]">
                      {item.colorway} · Qty {item.quantity}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm tabular-nums text-[#F7F5F0]">
                      {symbol}
                      {Math.round(item.frame.priceUsd * rate) * item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFromKit(item.frame.sku, item.colorway)}
                      className="rounded-full p-1.5 text-[#71717A] hover:text-red-400 cursor-pointer"
                      aria-label={`Remove ${item.frame.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {sampleKit.length > 0 && (
            <div className="flex items-center justify-between border-t border-white/10 pt-4">
              <div>
                <div className="font-mono text-[10px] text-[#71717A]">
                  ESTIMATED SAMPLE TOTAL
                </div>
                <div className="font-mono text-xl font-semibold tabular-nums text-[#F7F5F0]">
                  {symbol}
                  <NumberFlow value={totalValue} />
                </div>
              </div>
              <Button variant="gold" size="md" onClick={handleRequestQuote}>
                Request B2B Quote
              </Button>
            </div>
          )}
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
