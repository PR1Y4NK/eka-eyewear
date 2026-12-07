"use client";

import React from "react";
import Link from "next/link";
import { Drawer } from "vaul";
import NumberFlow from "@number-flow/react";
import { ArrowRight, MessageCircle, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { useEka } from "@/components/eka-provider";
import { CURRENCIES, WHATSAPP_BASE_URL } from "@/data/eka-data";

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
    toast.success("Sample Kit order inquiry sent", {
      description: `Submitted ${sampleKit.length} selection(s) to info@ekaeyewear.com — reply within 1–2 business days.`,
    });
    clearKit();
    setIsKitOpen(false);
  };

  const whatsappSummary = sampleKit
    .map(
      (i) =>
        `• ${i.frame.name} (${i.frame.sku}) — ${i.colorway} x${i.quantity}${
          i.customNote ? ` [${i.customNote}]` : ""
        }`
    )
    .join("\n");

  const whatsappUrl = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
    `Hello EKA Eyewear Trade Desk,\nI would like to order/request this Sample Kit (${currency} est. ${symbol}${totalValue}):\n${whatsappSummary}`
  )}`;

  return (
    <Drawer.Root open={isKitOpen} onOpenChange={setIsKitOpen}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-50 bg-[#14100E]/75 backdrop-blur-sm" />
        <Drawer.Content className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[85vh] max-w-xl flex-col rounded-t-3xl border border-[#F7F3EC]/15 bg-[#14100E] p-6 text-[#F7F3EC] outline-none">
          <div className="mx-auto mb-5 h-1.5 w-12 shrink-0 rounded-full bg-[#F7F3EC]/20" />
          <div className="flex items-center justify-between border-b border-[#F7F3EC]/12 pb-4">
            <div>
              <Drawer.Title className="text-lg font-semibold">
                Direct Order &amp; Sample Kit
              </Drawer.Title>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#C59B5F]">
                WHOLESALE &amp; PRIVATE-LABEL DISPATCH
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsKitOpen(false)}
              className="rounded-full border border-[#F7F3EC]/15 p-2 text-[#A89F96] hover:text-[#F7F3EC] cursor-pointer"
              aria-label="Close Sample Kit"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="my-4 flex-1 space-y-3 overflow-y-auto">
            {sampleKit.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#F7F3EC]/20 p-8 text-center">
                <p className="text-sm text-[#A89F96]">
                  Your sample kit is empty. Explore our collections or customize a
                  private-label frame in the OEM Studio.
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-4">
                  <Link
                    href="/collections"
                    onClick={() => setIsKitOpen(false)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C59B5F] hover:underline"
                  >
                    Collections <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/oem-studio"
                    onClick={() => setIsKitOpen(false)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F7F3EC] hover:underline"
                  >
                    OEM Studio <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ) : (
              sampleKit.map((item, idx) => (
                <div
                  key={`${item.frame.sku}-${item.colorway}-${idx}`}
                  className="flex items-center justify-between rounded-2xl border border-[#F7F3EC]/10 bg-[#F7F3EC]/[0.04] px-4 py-3"
                >
                  <div>
                    <div className="text-sm font-medium text-[#F7F3EC]">
                      {item.frame.name}{" "}
                      <span className="font-mono text-xs text-[#C59B5F]">
                        {item.frame.sku}
                      </span>
                    </div>
                    <div className="mt-0.5 font-mono text-xs text-[#A89F96]">
                      {item.colorway} · Qty {item.quantity}
                    </div>
                    {item.customNote && (
                      <div className="mt-1 font-mono text-[10px] text-[#B85D3B]">
                        {item.customNote}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm tabular-nums text-[#F7F3EC]">
                      {symbol}
                      {Math.round(item.frame.priceUsd * rate) * item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFromKit(item.frame.sku, item.colorway)}
                      className="rounded-full p-1.5 text-[#A89F96] hover:text-red-400 cursor-pointer"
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
            <div className="space-y-3 border-t border-[#F7F3EC]/12 pt-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#A89F96]">
                  Estimated Sample Total
                </span>
                <span className="font-mono text-xl font-semibold tabular-nums text-[#F7F3EC]">
                  {symbol}
                  <NumberFlow value={totalValue} />
                </span>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B85D3B]/60 bg-[#B85D3B]/20 px-4 py-2.5 text-xs font-medium text-[#F7F3EC] transition-colors hover:bg-[#B85D3B]/35"
                >
                  <MessageCircle className="h-4 w-4 text-[#C59B5F]" />
                  <span>Send via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleRequestQuote}
                  className="inline-flex items-center justify-center rounded-full bg-[#F7F3EC] px-4 py-2.5 text-xs font-medium text-[#14100E] transition-transform hover:bg-white active:scale-[0.98] cursor-pointer"
                >
                  Request Official Quote
                </button>
              </div>
            </div>
          )}
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
