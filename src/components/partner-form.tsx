"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { Clock, Lock, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { useEka } from "@/components/eka-provider";
import { WHATSAPP_BASE_URL } from "@/data/eka-data";
import { cn } from "@/lib/utils";

const PARTNER_TYPES = [
  "Optical Chain",
  "International Distributor",
  "OEM / Private Label",
  "Independent Optometrist",
] as const;

export function PartnerForm() {
  const { setIsCatalogRequestOpen } = useEka();
  const [partnerType, setPartnerType] = useState<string>(PARTNER_TYPES[0]);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Partnership inquiry submitted", {
      description: `Thank you ${name || "Partner"} (${partnerType}). Our Gujarat atelier desk will reply within 1–2 business days.`,
    });
    setName("");
    setCompany("");
    setEmail("");
    setNotes("");
  };

  const whatsappUrl = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
    `Hello EKA Eyewear Trade Desk — I am reaching out regarding ${partnerType} opportunities.`
  )}`;

  return (
    <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C83E2B]">
          / GLOBAL B2B &amp; OEM DESK
        </span>
        <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#0E111B] sm:text-4xl">
          Direct Trade &amp; Private-Label Inquiries
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-[#5A504B]">
          Connect with our Gujarat atelier for wholesale cellulose acetate
          collections, custom OEM programs, or physical sample kits dispatched
          worldwide.
        </p>

        <div className="mt-8 space-y-4 text-sm text-[#0E111B]">
          <div className="flex items-center gap-3">
            <Mail className="h-4 w-4 text-[#C83E2B]" />
            <a href="mailto:info@ekaeyewear.com" className="hover:text-[#C83E2B]">
              info@ekaeyewear.com
            </a>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="h-4 w-4 text-[#C83E2B]" />
            <span>Manufacturing Atelier · Gujarat, India</span>
          </div>
          <div className="flex items-center gap-3">
            <Clock className="h-4 w-4 text-[#C83E2B]" />
            <span>Mon–Fri · 9:00 AM – 6:00 PM IST</span>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0E111B] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#FBF6EE] transition-transform hover:bg-[#192033] active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4 text-[#F2992E]" />
            <span>Message WhatsApp Trade Desk</span>
          </a>
          <button
            type="button"
            onClick={() => setIsCatalogRequestOpen(true)}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0E111B]/20 bg-white px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#0E111B] transition-colors hover:border-[#C83E2B] hover:text-[#C83E2B] cursor-pointer"
          >
            <Lock className="h-3.5 w-3.5" />
            <span>Request Private Catalog</span>
          </button>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-[#0E111B]/12 bg-white p-6 shadow-[0_12px_40px_rgba(20,16,14,0.05)] sm:p-8 lg:col-span-7"
      >
        <div className="mb-6">
          <label className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5A504B]">
            Business Segment
          </label>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {PARTNER_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setPartnerType(type)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                  partnerType === type
                    ? "border-[#0E111B] bg-[#0E111B] text-[#FBF6EE]"
                    : "border-[#0E111B]/15 bg-[#FBF6EE]/60 text-[#5A504B] hover:border-[#0E111B]/40"
                )}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="font-mono text-[10px] uppercase tracking-widest text-[#5A504B]">
              Full Name *
            </label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Elena Rossi"
              className="mt-1.5 w-full rounded-xl border border-[#0E111B]/15 bg-[#FBF6EE]/45 px-3.5 py-2.5 text-sm text-[#0E111B] placeholder:text-[#5A504B]/50 focus:border-[#C83E2B] focus:outline-none"
            />
          </div>
          <div>
            <label className="font-mono text-[10px] uppercase tracking-widest text-[#5A504B]">
              Company / Optical House *
            </label>
            <input
              required
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Atelier Optics Europe"
              className="mt-1.5 w-full rounded-xl border border-[#0E111B]/15 bg-[#FBF6EE]/45 px-3.5 py-2.5 text-sm text-[#0E111B] placeholder:text-[#5A504B]/50 focus:border-[#C83E2B] focus:outline-none"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="font-mono text-[10px] uppercase tracking-widest text-[#5A504B]">
              Business Email *
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="buyer@opticalhouse.com"
              className="mt-1.5 w-full rounded-xl border border-[#0E111B]/15 bg-[#FBF6EE]/45 px-3.5 py-2.5 text-sm text-[#0E111B] placeholder:text-[#5A504B]/50 focus:border-[#C83E2B] focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-4">
          <label className="font-mono text-[10px] uppercase tracking-widest text-[#5A504B]">
            Collection / OEM Brief
          </label>
          <textarea
            rows={4}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Share target SKUs (e.g. FC001, MF003), custom acetate finishes, or sample kit delivery region..."
            className="mt-1.5 w-full rounded-xl border border-[#0E111B]/15 bg-[#FBF6EE]/45 px-3.5 py-2.5 text-sm text-[#0E111B] placeholder:text-[#5A504B]/50 focus:border-[#C83E2B] focus:outline-none"
          />
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-[#C83E2B] px-7 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#FBF6EE] transition-transform hover:bg-[#A93221] active:scale-[0.98] cursor-pointer"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Send B2B Inquiry</span>
          </button>
        </div>
      </form>
    </div>
  );
}
