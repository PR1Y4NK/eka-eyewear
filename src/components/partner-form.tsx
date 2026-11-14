"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { Mail, MapPin, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const PARTNER_TYPES = [
  "Optical Chain",
  "International Distributor",
  "OEM / Private Label",
  "Independent Optometrist",
] as const;

export function PartnerForm() {
  const [partnerType, setPartnerType] = useState<string>(PARTNER_TYPES[0]);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [volume, setVolume] = useState("100 – 500 frames / order");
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

  return (
    <section className="border-t border-white/[0.08] bg-[#0B0B0E]">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <span className="font-mono text-xs tracking-[0.2em] text-[#C8A26A]">
            04 · GLOBAL B2B &amp; OEM DESK
          </span>
          <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#F7F5F0] sm:text-4xl">
            Partner With EKA Eyewear
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
            Whether you are scaling a private-label optical brand or curating
            high-margin cellulose acetate collections for international retail,
            our team delivers prototypes and production in 15 days.
          </p>

          <div className="mt-8 space-y-4 text-sm text-[#D4D4D8]">
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-[#C8A26A]" />
              <a href="mailto:info@ekaeyewear.com" className="hover:text-[#C8A26A]">
                info@ekaeyewear.com
              </a>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-[#C8A26A]" />
              <span>Manufacturing Atelier · Gujarat, India</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-4 w-4 text-[#C8A26A]" />
              <span>Mon–Fri · 9:00 AM – 6:00 PM IST (1–2 day response)</span>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-white/10 bg-[#101014] p-6 sm:p-8 lg:col-span-7"
        >
          <div className="mb-5">
            <label className="font-mono text-[11px] uppercase tracking-widest text-[#A1A1AA]">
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
                      ? "border-[#C8A26A] bg-[#C8A26A]/15 text-[#F7F5F0]"
                      : "border-white/10 bg-white/[0.02] text-[#A1A1AA] hover:border-white/25"
                  )}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="font-mono text-[11px] text-[#A1A1AA]">
                FULL NAME *
              </label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Priyank Patel"
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-[#F7F5F0] placeholder:text-[#52525B] focus:border-[#C8A26A] focus:outline-none"
              />
            </div>
            <div>
              <label className="font-mono text-[11px] text-[#A1A1AA]">
                COMPANY / OPTICAL BRAND *
              </label>
              <input
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Atelier Optics GmbH"
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-[#F7F5F0] placeholder:text-[#52525B] focus:border-[#C8A26A] focus:outline-none"
              />
            </div>
            <div>
              <label className="font-mono text-[11px] text-[#A1A1AA]">
                WORK EMAIL *
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="buyer@opticalgroup.com"
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-[#F7F5F0] placeholder:text-[#52525B] focus:border-[#C8A26A] focus:outline-none"
              />
            </div>
            <div>
              <label className="font-mono text-[11px] text-[#A1A1AA]">
                ESTIMATED VOLUME
              </label>
              <select
                value={volume}
                onChange={(e) => setVolume(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#141418] px-3.5 py-2.5 text-sm text-[#F7F5F0] focus:border-[#C8A26A] focus:outline-none"
              >
                <option>50 – 100 frames (Sample / Boutique)</option>
                <option>100 – 500 frames / order</option>
                <option>500 – 2,500 frames / order</option>
                <option>2,500+ frames (OEM Program)</option>
              </select>
            </div>
          </div>

          <div className="mt-4">
            <label className="font-mono text-[11px] text-[#A1A1AA]">
              COLLECTION / CUSTOMIZATION BRIEF
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Share target SKUs (e.g. FC001, MF003), private-label laser engraving, or custom acetate colorway requirements..."
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-[#F7F5F0] placeholder:text-[#52525B] focus:border-[#C8A26A] focus:outline-none"
            />
          </div>

          <div className="mt-6 flex items-center justify-end">
            <Button type="submit" variant="gold" size="lg">
              <Send className="h-4 w-4" />
              <span>Send B2B Inquiry</span>
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
