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
        <Drawer.Overlay className="fixed inset-0 z-50 bg-[#0E111B]/75 backdrop-blur-sm" />
        <Drawer.Content className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[85vh] max-w-xl flex-col rounded-t-3xl border border-[#FBF6EE]/15 bg-[#0E111B] p-6 text-[#FBF6EE] outline-none">
          <div className="mx-auto mb-5 h-1.5 w-12 shrink-0 rounded-full bg-[#FBF6EE]/20" />
          <div className="flex items-center justify-between border-b border-[#FBF6EE]/12 pb-4">
            <div>
              <Drawer.Title className="text-lg font-semibold">
                Direct Order &amp; Sample Kit
              </Drawer.Title>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#F2992E]">
                WHOLESALE &amp; PRIVATE-LABEL DISPATCH
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsKitOpen(false)}
              className="rounded-full border border-[#FBF6EE]/15 p-2 text-[#B2A99F] hover:text-[#FBF6EE] cursor-pointer"
              aria-label="Close Sample Kit"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="my-4 flex-1 space-y-3 overflow-y-auto">
            {sampleKit.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#FBF6EE]/20 p-8 text-center">
                <p className="text-sm text-[#B2A99F]">
                  Your sample kit is empty. Explore our collections or customize a
                  private-label frame in the OEM Studio.
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-4">
                  <Link
                    href="/collections"
                    onClick={() => setIsKitOpen(false)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F2992E] hover:underline"
                  >
                    Collections <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/oem-studio"
                    onClick={() => setIsKitOpen(false)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FBF6EE] hover:underline"
                  >
                    OEM Studio <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ) : (
              sampleKit.map((item, idx) => (
                <div
                  key={`${item.frame.sku}-${item.colorway}-${idx}`}
                  className="flex items-center justify-between rounded-2xl border border-[#FBF6EE]/10 bg-[#FBF6EE]/[0.04] px-4 py-3"
                >
                  <div>
                    <div className="text-sm font-medium text-[#FBF6EE]">
                      {item.frame.name}{" "}
                      <span className="font-mono text-xs text-[#F2992E]">
                        {item.frame.sku}
                      </span>
                    </div>
                    <div className="mt-0.5 font-mono text-xs text-[#B2A99F]">
                      {item.colorway} · Qty {item.quantity}
                    </div>
                    {item.customNote && (
                      <div className="mt-1 font-mono text-[10px] text-[#C83E2B]">
                        {item.customNote}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm tabular-nums text-[#FBF6EE]">
                      {symbol}
                      {Math.round(item.frame.priceUsd * rate) * item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFromKit(item.frame.sku, item.colorway)}
                      className="rounded-full p-1.5 text-[#B2A99F] hover:text-red-400 cursor-pointer"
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
            <div className="space-y-3 border-t border-[#FBF6EE]/12 pt-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#B2A99F]">
                  Estimated Sample Total
                </span>
                <span className="font-mono text-xl font-semibold tabular-nums text-[#FBF6EE]">
                  {symbol}
                  <NumberFlow value={totalValue} />
                </span>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="chamfer-oct-sm inline-flex items-center justify-center gap-2 bg-[#0F7B6C] px-4 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#FBF6EE] transition-colors hover:bg-[#139180]"
                >
                  <MessageCircle className="h-4 w-4 text-[#F2992E]" />
                  <span>Send via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleRequestQuote}
                  className="chamfer-oct-sm inline-flex items-center justify-center bg-[#F2992E] px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0E111B] transition-colors hover:bg-[#FFA83E] active:scale-[0.98] cursor-pointer"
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
