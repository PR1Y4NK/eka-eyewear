import React from "react";
import { FACTORY_TIMELINE, FOUNDERS } from "@/data/eka-data";

export function FoundersSection() {
  return (
    <div className="mx-auto max-w-6xl space-y-28">
      {/* 1. Board of Directors (4 Founders & Partners) */}
      <div>
        <div className="mx-auto max-w-[720px] text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B85D3B]">
            01 · BOARD OF DIRECTORS
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#14100E] sm:text-5xl">
            Four Leaders.{" "}
            <span className="font-serif font-normal italic text-[#B85D3B]">
              One Optical Heritage.
            </span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#5C524B]">
            Started by three college optometrist friends and strengthened by over
            two decades of optical distribution leadership, our board brings
            clinical science, Italian design training, and global trade mastery
            under one roof.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {FOUNDERS.map((person, idx) => (
            <article
              key={person.name}
              className="flex flex-col justify-between rounded-3xl border border-[#14100E]/12 bg-white p-7 shadow-[0_8px_30px_rgba(20,16,14,0.04)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#B85D3B]">
                    {person.credential}
                  </span>
                  <span className="font-mono text-xs text-[#A89F96]">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#14100E]">
                  {person.name}
                </h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[#5C524B]">
                  {person.role}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#5C524B]">
                  {person.bio}
                </p>
              </div>
              <div className="mt-6 h-px w-12 bg-[#B85D3B]/50" />
            </article>
          ))}
        </div>
      </div>

      {/* 2. Year-by-Year Factory History Timeline */}
      <div className="border-t border-[#14100E]/12 pt-20">
        <div className="mx-auto max-w-[720px] text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B85D3B]">
            02 · FACTORY HISTORY &amp; MILESTONES
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#14100E] sm:text-4xl">
            From Vision to International Atelier
          </h2>
        </div>

        <div className="mx-auto mt-14 max-w-3xl divide-y divide-[#14100E]/12 border-y border-[#14100E]/12">
          {FACTORY_TIMELINE.map((milestone) => (
            <div
              key={milestone.year}
              className="grid gap-4 py-8 sm:grid-cols-12 sm:items-baseline"
            >
              <div className="font-mono text-lg font-semibold text-[#B85D3B] sm:col-span-3">
                {milestone.year}
              </div>
              <div className="sm:col-span-9">
                <h3 className="text-xl font-semibold text-[#14100E]">
                  {milestone.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C524B]">
                  {milestone.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
