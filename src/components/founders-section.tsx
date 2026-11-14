import React from "react";
import { FOUNDERS } from "@/data/eka-data";

export function FoundersSection() {
  return (
    <section className="border-t border-white/[0.08]">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs tracking-[0.2em] text-[#C8A26A]">
              03 · CLINICAL HERITAGE
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#F7F5F0] sm:text-4xl">
              Founded by Optometrists.{" "}
              <span className="font-serif font-normal italic text-[#C8A26A]">
                Trained in Italy.
              </span>
            </h2>
          </div>
          <p className="max-w-[48ch] text-sm leading-relaxed text-[#A1A1AA]">
            Started in 2021 by three college optometrist friends and strengthened by
            20+ years of optical distribution leadership, EKA bridges clinical fit
            science with global luxury design.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FOUNDERS.map((person) => (
            <div
              key={person.name}
              className="flex flex-col justify-between rounded-3xl border border-white/[0.09] bg-[#101014] p-6"
            >
              <div>
                <span className="font-mono text-[10px] tracking-widest text-[#C8A26A]">
                  {person.credential.toUpperCase()}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-[#F7F5F0]">
                  {person.name}
                </h3>
                <p className="text-xs font-medium text-[#A1A1AA]">{person.role}</p>
                <p className="mt-4 text-xs leading-relaxed text-[#9CA3AF]">
                  {person.bio}
                </p>
              </div>
              <div className="mt-6 h-px w-10 bg-[#C8A26A]/40" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
