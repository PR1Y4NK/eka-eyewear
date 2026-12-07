"use client";

import React, { useState } from "react";
import { Drawer } from "vaul";
import { Lock, Send, X } from "lucide-react";
import { toast } from "sonner";
import { useEka } from "@/components/eka-provider";

export function PrivateCatalogDrawer() {
  const { isCatalogRequestOpen, setIsCatalogRequestOpen } = useEka();
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Private Catalog access requested", {
      description: `Thank you ${name}. Once verified, our Gujarat desk will share your watermarked private lookbook via email.`,
    });
    setName("");
    setCompany("");
    setEmail("");
    setCountry("");
    setIsCatalogRequestOpen(false);
  };

  return (
    <Drawer.Root
      open={isCatalogRequestOpen}
      onOpenChange={setIsCatalogRequestOpen}
    >
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-50 bg-[#14100E]/75 backdrop-blur-sm" />
        <Drawer.Content className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[88vh] max-w-lg flex-col rounded-t-3xl border border-[#F7F3EC]/15 bg-[#14100E] p-6 text-[#F7F3EC] outline-none sm:p-8">
          <div className="mx-auto mb-5 h-1.5 w-12 shrink-0 rounded-full bg-[#F7F3EC]/20" />

          <div className="flex items-start justify-between gap-4 border-b border-[#F7F3EC]/10 pb-4">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#C59B5F]">
                <Lock className="h-3 w-3" /> VERIFIED BUYERS ONLY
              </span>
              <Drawer.Title className="mt-1 text-xl font-semibold">
                Request Private Catalog
              </Drawer.Title>
              <p className="mt-1 text-xs leading-relaxed text-[#A89F96]">
                To protect our original eyewear designs and partner IP, full
                lookbooks and technical sheets are shared privately after buyer
                verification.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsCatalogRequestOpen(false)}
              className="rounded-full border border-[#F7F3EC]/15 p-2 text-[#A89F96] hover:text-[#F7F3EC] cursor-pointer"
              aria-label="Close private catalog modal"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4 overflow-y-auto">
            <div>
              <label className="font-mono text-[10px] uppercase tracking-widest text-[#A89F96]">
                Full Name *
              </label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Marco Bellini"
                className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/15 bg-[#F7F3EC]/[0.04] px-3.5 py-2.5 text-sm text-[#F7F3EC] placeholder:text-[#A89F96]/50 focus:border-[#C59B5F] focus:outline-none"
              />
            </div>

            <div>
              <label className="font-mono text-[10px] uppercase tracking-widest text-[#A89F96]">
                Optical Store / Brand / Distributor *
              </label>
              <input
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Ottica Milano S.r.l."
                className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/15 bg-[#F7F3EC]/[0.04] px-3.5 py-2.5 text-sm text-[#F7F3EC] placeholder:text-[#A89F96]/50 focus:border-[#C59B5F] focus:outline-none"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-[#A89F96]">
                  Business Email *
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="buyer@opticalhouse.eu"
                  className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/15 bg-[#F7F3EC]/[0.04] px-3.5 py-2.5 text-sm text-[#F7F3EC] placeholder:text-[#A89F96]/50 focus:border-[#C59B5F] focus:outline-none"
                />
              </div>
              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-[#A89F96]">
                  Country / Region *
                </label>
                <input
                  required
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="Italy / Germany / UAE"
                  className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/15 bg-[#F7F3EC]/[0.04] px-3.5 py-2.5 text-sm text-[#F7F3EC] placeholder:text-[#A89F96]/50 focus:border-[#C59B5F] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F7F3EC] px-6 py-3 text-sm font-medium text-[#14100E] transition-transform hover:bg-white active:scale-[0.98] cursor-pointer"
            >
              <Send className="h-4 w-4" />
              <span>Submit Verification Request</span>
            </button>
          </form>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
