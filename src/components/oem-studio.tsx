"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { MessageCircle, Plus, RotateCw, Sparkles } from "lucide-react";
import { useEka } from "@/components/eka-provider";
import { ACETATE_SWATCHES, FRAMES, WHATSAPP_BASE_URL } from "@/data/eka-data";
import { cn } from "@/lib/utils";

const SILHOUETTES = [
  { frame: FRAMES[0], shape: "panto" as const, tag: "Architectural Panto" },
  { frame: FRAMES[3], shape: "rectangle" as const, tag: "Sculpted Rectangle" },
  { frame: FRAMES[6], shape: "round" as const, tag: "Full-Acetate Round" },
];

const FINISHES = [
  { id: "gloss", label: "Hand-Tumbled Gloss" },
  { id: "matte", label: "Tactile Matte" },
  { id: "laminated", label: "Dual-Tone Laminated" },
] as const;

const HINGES = [
  { id: "brass", label: "Antique Brass", hex: "#C59B5F" },
  { id: "silver", label: "German Silver", hex: "#D4D4D8" },
  { id: "gunmetal", label: "Gunmetal", hex: "#52525B" },
] as const;

const LENS_TINTS = [
  { id: "clear", label: "Clear Optical", fill: "rgba(247,243,236,0.14)" },
  { id: "amber", label: "Warm Amber Sun", fill: "rgba(200,125,50,0.34)" },
  { id: "smoke", label: "Smoke Sun", fill: "rgba(20,16,14,0.48)" },
] as const;

const PACKAGING = [
  "Linen Atelier Case",
  "Rigid Espresso Box",
  "Minimalist Travel Pouch",
] as const;

export function OemStudio() {
  const { addToKit } = useEka();
  const [silhouetteIdx, setSilhouetteIdx] = useState(0);
  const [selectedSwatch, setSelectedSwatch] = useState(ACETATE_SWATCHES[0]);
  const [finish, setFinish] = useState<(typeof FINISHES)[number]>(FINISHES[0]);
  const [hinge, setHinge] = useState<(typeof HINGES)[number]>(HINGES[0]);
  const [lensTint, setLensTint] = useState<(typeof LENS_TINTS)[number]>(LENS_TINTS[0]);
  const [packaging, setPackaging] = useState<string>(PACKAGING[0]);
  const [brandName, setBrandName] = useState("ATELIER MILANO");
  const [viewMode, setViewMode] = useState<"front" | "temple">("front");

  const activeSilhouette = SILHOUETTES[silhouetteIdx];
  const selectedFrame = activeSilhouette.frame;
  const cleanBrand = brandName.trim() || "YOUR BRAND";
  const customBrief = `OEM: "${cleanBrand}" · ${finish.label} · ${hinge.label} · ${lensTint.label} · ${packaging}`;

  const whatsappUrl = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
    `Hello EKA Eyewear OEM Desk,\nI configured a Private-Label concept:\n• Base Silhouette: ${selectedFrame.name} (${selectedFrame.sku})\n• Acetate Colorway: ${selectedSwatch.name}\n• Surface Finish: ${finish.label}\n• 5-Barrel Hinge: ${hinge.label}\n• Lens: ${lensTint.label}\n• Temple Engraving: ${cleanBrand}\n• Packaging: ${packaging}`
  )}`;

  // SVG paths for 100% full cellulose acetate silhouettes
  const renderFrontFrameSvg = () => {
    const isLaminated = finish.id === "laminated";
    const isGloss = finish.id === "gloss" || isLaminated;

    return (
      <svg
        viewBox="0 0 640 280"
        className="h-full w-full drop-shadow-[0_22px_36px_rgba(0,0,0,0.55)]"
        role="img"
        aria-label={`${selectedFrame.name} in ${selectedSwatch.name} ${finish.label}`}
      >
        <defs>
          {/* Live Acetate Fill Gradient */}
          <linearGradient id="acetateGrad" x1="0%" y1="0%" x2={isLaminated ? "0%" : "100%"} y2="100%">
            <stop offset="0%" stopColor={selectedSwatch.hex} />
            {isLaminated ? (
              <>
                <stop offset="48%" stopColor={selectedSwatch.hex} />
                <stop offset="56%" stopColor="#F7F3EC" stopOpacity="0.88" />
                <stop offset="100%" stopColor={selectedSwatch.secondary} />
              </>
            ) : (
              <stop offset="100%" stopColor={selectedSwatch.secondary} />
            )}
          </linearGradient>

          {/* Specular Gloss Highlight */}
          <linearGradient id="glossSheen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.42" />
            <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.06" />
            <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.22" />
          </linearGradient>

          {/* Lens Reflection */}
          <linearGradient id="lensSheen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
            <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.02" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.12" />
          </linearGradient>
        </defs>

        {/* Subtle Architectural Caliper Guide Lines */}
        <line x1="60" y1="242" x2="580" y2="242" stroke="#F7F3EC" strokeOpacity="0.12" strokeDasharray="4 4" />
        <text x="320" y="264" textAnchor="middle" fill="#D4A24C" fontSize="14" fontFamily="monospace" letterSpacing="2">
          {`${selectedFrame.lensWidth}mm LENS  ·  ${selectedFrame.bridge}mm BRIDGE  ·  ${selectedFrame.temple}mm TEMPLE`}
        </text>

        {/* Silhouette Geometry (Full Cellulose Acetate) */}
        {activeSilhouette.shape === "panto" && (
          <g>
            {/* Outer Acetate Front */}
            <path
              d="M72 92 C72 64 114 54 182 54 C244 54 276 66 286 92 C296 106 306 94 320 94 C334 94 344 106 354 92 C364 66 396 54 458 54 C526 54 568 64 568 92 L560 112 C552 178 518 214 448 214 C382 214 352 176 346 130 C338 118 330 114 320 114 C310 114 302 118 294 130 C288 176 258 214 192 214 C122 214 88 178 80 112 Z"
              fill="url(#acetateGrad)"
              stroke={isGloss ? "url(#glossSheen)" : "rgba(255,255,255,0.1)"}
              strokeWidth={isGloss ? "2.5" : "1"}
            />
            {/* Left Lens Cutout */}
            <path
              d="M104 96 C104 76 136 70 182 70 C230 70 264 78 268 104 C272 152 246 194 192 194 C134 194 104 162 104 96 Z"
              fill={lensTint.fill}
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.2"
            />
            <path
              d="M104 96 C104 76 136 70 182 70 C230 70 264 78 268 104 C272 152 246 194 192 194 C134 194 104 162 104 96 Z"
              fill="url(#lensSheen)"
            />
            {/* Right Lens Cutout */}
            <path
              d="M536 96 C536 76 504 70 458 70 C410 70 376 78 372 104 C368 152 394 194 448 194 C506 194 536 162 536 96 Z"
              fill={lensTint.fill}
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.2"
            />
            <path
              d="M536 96 C536 76 504 70 458 70 C410 70 376 78 372 104 C368 152 394 194 448 194 C506 194 536 162 536 96 Z"
              fill="url(#lensSheen)"
            />
          </g>
        )}

        {activeSilhouette.shape === "rectangle" && (
          <g>
            {/* Bold Sculpted Acetate Rectangle */}
            <path
              d="M66 74 C66 58 84 54 180 54 L276 58 C294 60 302 82 320 82 C338 82 346 60 364 58 L460 54 C556 54 574 58 574 74 L568 176 C566 198 542 206 460 206 C384 206 356 194 348 144 C344 120 334 112 320 112 C306 112 296 120 292 144 C284 194 256 206 180 206 C98 206 74 198 72 176 Z"
              fill="url(#acetateGrad)"
              stroke={isGloss ? "url(#glossSheen)" : "rgba(255,255,255,0.1)"}
              strokeWidth={isGloss ? "2.5" : "1"}
            />
            {/* Left Lens */}
            <rect
              x="94"
              y="74"
              width="176"
              height="112"
              rx="22"
              fill={lensTint.fill}
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.2"
            />
            <rect x="94" y="74" width="176" height="112" rx="22" fill="url(#lensSheen)" />
            {/* Right Lens */}
            <rect
              x="370"
              y="74"
              width="176"
              height="112"
              rx="22"
              fill={lensTint.fill}
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.2"
            />
            <rect x="370" y="74" width="176" height="112" rx="22" fill="url(#lensSheen)" />
          </g>
        )}

        {activeSilhouette.shape === "round" && (
          <g>
            {/* 100% Full Cellulose Acetate Round with Keyhole Bridge */}
            <path
              d="M84 128 C84 68 130 42 192 42 C248 42 284 72 294 102 C304 94 312 90 320 90 C328 90 336 94 346 102 C356 72 392 42 448 42 C510 42 556 68 556 128 C556 190 508 222 448 222 C388 222 346 188 342 132 C338 118 330 112 320 112 C310 112 302 118 298 132 C294 188 252 222 192 222 C132 222 84 190 84 128 Z"
              fill="url(#acetateGrad)"
              stroke={isGloss ? "url(#glossSheen)" : "rgba(255,255,255,0.1)"}
              strokeWidth={isGloss ? "2.5" : "1"}
            />
            {/* Left Round Lens */}
            <circle
              cx="192"
              cy="132"
              r="70"
              fill={lensTint.fill}
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.2"
            />
            <circle cx="192" cy="132" r="70" fill="url(#lensSheen)" />
            {/* Right Round Lens */}
            <circle
              cx="448"
              cy="132"
              r="70"
              fill={lensTint.fill}
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.2"
            />
            <circle cx="448" cy="132" r="70" fill="url(#lensSheen)" />
          </g>
        )}

        {/* 5-Barrel Hinge Rivet Pins (Left & Right) */}
        <g fill={hinge.hex}>
          <circle cx="84" cy="86" r="3" />
          <circle cx="94" cy="86" r="3" />
          <circle cx="546" cy="86" r="3" />
          <circle cx="556" cy="86" r="3" />
        </g>
      </svg>
    );
  };

  const renderTempleSvg = () => (
    <svg
      viewBox="0 0 640 280"
      className="h-full w-full drop-shadow-[0_22px_36px_rgba(0,0,0,0.55)]"
      role="img"
      aria-label={`Temple laser engraving preview for ${cleanBrand}`}
    >
      <defs>
        <linearGradient id="templeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={selectedSwatch.secondary} />
          <stop offset="55%" stopColor={selectedSwatch.hex} />
          <stop offset="100%" stopColor={selectedSwatch.secondary} />
        </linearGradient>
      </defs>

      {/* Sculpted Acetate Temple Profile */}
      <path
        d="M52 108 L452 100 C518 98 552 114 584 188 C590 202 574 214 560 204 C532 162 504 146 446 146 L52 156 Z"
        fill="url(#templeGrad)"
        stroke="rgba(247,243,236,0.28)"
        strokeWidth="1.5"
      />

      {/* Visible Metal Core Wire */}
      <line
        x1="74"
        y1="130"
        x2="465"
        y2="122"
        stroke={hinge.hex}
        strokeOpacity="0.45"
        strokeWidth="3"
        strokeDasharray="6 3"
      />

      {/* 5-Barrel Hinge Block */}
      <rect x="44" y="114" width="24" height="34" rx="4" fill={hinge.hex} />
      <line x1="56" y1="114" x2="56" y2="148" stroke="#14100E" strokeWidth="1.5" />

      {/* Live Laser-Engraved Brand Mark */}
      <text
        x="245"
        y="135"
        textAnchor="middle"
        fill="#F7F3EC"
        fontSize="20"
        fontFamily="Georgia, serif"
        letterSpacing="5"
      >
        {cleanBrand.toUpperCase()}
      </text>

      <text
        x="320"
        y="248"
        textAnchor="middle"
        fill="#D4A24C"
        fontSize="14"
        fontFamily="monospace"
        letterSpacing="2"
      >
        {`${selectedFrame.sku}  ·  ${selectedFrame.lensWidth}□${selectedFrame.bridge}-${selectedFrame.temple}  ·  HANDCRAFTED IN INDIA`}
      </text>
    </svg>
  );

  return (
    <div className="mx-auto max-w-6xl">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left: Live Interactive Acetate Canvas */}
        <div className="lg:sticky lg:top-28 lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-[#14100E]/15 bg-[#14100E] p-6 text-[#F7F3EC] shadow-xl sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C59B5F]">
                INTERACTIVE ACETATE STUDIO · {selectedFrame.sku}
              </span>
              <div className="flex rounded-full border border-[#F7F3EC]/15 bg-[#F7F3EC]/[0.05] p-1">
                <button
                  type="button"
                  onClick={() => setViewMode("front")}
                  className={cn(
                    "min-h-[36px] rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer",
                    viewMode === "front"
                      ? "bg-[#F7F3EC] text-[#14100E]"
                      : "text-[#A89F96] hover:text-[#F7F3EC]"
                  )}
                >
                  Front View
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("temple")}
                  className={cn(
                    "min-h-[36px] rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer",
                    viewMode === "temple"
                      ? "bg-[#F7F3EC] text-[#14100E]"
                      : "text-[#A89F96] hover:text-[#F7F3EC]"
                  )}
                >
                  Temple Engraving
                </button>
              </div>
            </div>

            {/* Live Reactive SVG Stage */}
            <motion.div
              key={`${activeSilhouette.shape}-${selectedSwatch.id}-${finish.id}-${viewMode}`}
              initial={{ opacity: 0.75, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative mt-5 flex aspect-[16/10] items-center justify-center rounded-2xl border border-[#F7F3EC]/10 bg-[radial-gradient(ellipse_at_center,#231C18_0%,#14100E_78%)] p-4"
            >
              {viewMode === "front" ? renderFrontFrameSvg() : renderTempleSvg()}
            </motion.div>

            {/* Live Spec Summary Bar */}
            <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-[#F7F3EC]/12 bg-[#1D1714] p-4 font-mono text-[11px] sm:grid-cols-4">
              <div>
                <div className="text-[9px] text-[#A89F96]">COLORWAY</div>
                <div className="mt-0.5 text-[#F7F3EC]">{selectedSwatch.name}</div>
              </div>
              <div>
                <div className="text-[9px] text-[#A89F96]">FINISH</div>
                <div className="mt-0.5 text-[#F7F3EC]">{finish.label}</div>
              </div>
              <div>
                <div className="text-[9px] text-[#A89F96]">5-BARREL HINGE</div>
                <div className="mt-0.5 text-[#F7F3EC]">{hinge.label}</div>
              </div>
              <div>
                <div className="text-[9px] text-[#A89F96]">ENGRAVING</div>
                <div className="mt-0.5 truncate text-[#C59B5F]">
                  {cleanBrand.toUpperCase()}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setViewMode((v) => (v === "front" ? "temple" : "front"))
              }
              className="mt-4 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#C59B5F] hover:text-[#F7F3EC] cursor-pointer"
            >
              <RotateCw className="h-3.5 w-3.5" />
              <span>
                Switch to {viewMode === "front" ? "Temple Engraving View" : "Front Silhouette View"}
              </span>
            </button>
          </div>
        </div>

        {/* Right: Interactive Controls */}
        <div className="space-y-7 rounded-3xl border border-[#14100E]/12 bg-white p-6 text-[#14100E] sm:p-8 lg:col-span-6">
          {/* 1. Brand Engraving */}
          <div>
            <label
              htmlFor="oem-brand-input"
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B85D3B]"
            >
              01 · Your Brand / Optical House Name
            </label>
            <input
              id="oem-brand-input"
              value={brandName}
              onChange={(e) => {
                setBrandName(e.target.value);
                setViewMode("temple");
              }}
              maxLength={22}
              placeholder="Enter brand name for temple laser engraving"
              className="mt-2.5 w-full rounded-xl border border-[#14100E]/20 bg-[#F7F3EC]/60 px-4 py-3 text-base font-medium text-[#14100E] focus:border-[#B85D3B] focus:outline-none"
            />
          </div>

          {/* 2. Base Acetate Silhouette */}
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B85D3B]">
              02 · Full Cellulose Acetate Silhouette
            </div>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
              {SILHOUETTES.map((item, idx) => {
                const active = silhouetteIdx === idx;
                return (
                  <button
                    key={item.frame.sku}
                    type="button"
                    onClick={() => {
                      setSilhouetteIdx(idx);
                      setViewMode("front");
                    }}
                    className={cn(
                      "rounded-2xl border p-3.5 text-left transition-all cursor-pointer",
                      active
                        ? "border-[#14100E] bg-[#14100E] text-[#F7F3EC]"
                        : "border-[#14100E]/15 bg-[#F7F3EC]/50 text-[#14100E] hover:border-[#14100E]/40"
                    )}
                  >
                    <div className="font-mono text-[10px] opacity-75">
                      {item.frame.sku}
                    </div>
                    <div className="mt-1 text-sm font-semibold">
                      {item.frame.name}
                    </div>
                    <div className="mt-0.5 text-[11px] opacity-70">{item.tag}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Cellulose Acetate Palette */}
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B85D3B]">
              03 · Cellulose Acetate Colorway (Live Update)
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              {ACETATE_SWATCHES.map((swatch) => {
                const active = selectedSwatch.id === swatch.id;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    onClick={() => setSelectedSwatch(swatch)}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl border p-3 text-left transition-all cursor-pointer",
                      active
                        ? "border-[#14100E] bg-[#F7F3EC] ring-1 ring-[#14100E]"
                        : "border-[#14100E]/12 hover:border-[#14100E]/35"
                    )}
                  >
                    <span
                      className="h-6 w-6 shrink-0 rounded-full border border-[#14100E]/20"
                      style={{
                        background: `linear-gradient(135deg, ${swatch.hex} 50%, ${swatch.secondary} 50%)`,
                      }}
                    />
                    <span className="text-xs font-semibold text-[#14100E]">
                      {swatch.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Surface Finish & Hinge Hardware */}
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B85D3B]">
                04 · Surface Finish
              </div>
              <div className="mt-2.5 flex flex-col gap-2">
                {FINISHES.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFinish(f)}
                    className={cn(
                      "rounded-xl border px-3.5 py-2 text-left text-xs font-medium transition-colors cursor-pointer",
                      finish.id === f.id
                        ? "border-[#14100E] bg-[#14100E] text-[#F7F3EC]"
                        : "border-[#14100E]/15 text-[#5C524B] hover:border-[#14100E]/40"
                    )}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B85D3B]">
                05 · 5-Barrel Hinge &amp; Lens
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {HINGES.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => setHinge(h)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium transition-colors cursor-pointer",
                      hinge.id === h.id
                        ? "border-[#14100E] bg-[#14100E] text-[#F7F3EC]"
                        : "border-[#14100E]/15 text-[#5C524B]"
                    )}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: h.hex }}
                    />
                    {h.label}
                  </button>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {LENS_TINTS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setLensTint(t);
                      setViewMode("front");
                    }}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-[11px] font-medium transition-colors cursor-pointer",
                      lensTint.id === t.id
                        ? "border-[#B85D3B] bg-[#B85D3B]/15 text-[#14100E]"
                        : "border-[#14100E]/15 text-[#5C524B]"
                    )}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 5. Packaging */}
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B85D3B]">
              06 · Custom Packaging
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {PACKAGING.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPackaging(p)}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                    packaging === p
                      ? "border-[#14100E] bg-[#14100E] text-[#F7F3EC]"
                      : "border-[#14100E]/15 text-[#5C524B] hover:border-[#14100E]/40"
                  )}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-3 border-t border-[#14100E]/10 pt-6">
            <button
              type="button"
              onClick={() =>
                addToKit(selectedFrame, selectedSwatch.name, 1, customBrief)
              }
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#14100E] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-[#F7F3EC] transition-transform hover:bg-[#241D1A] active:scale-[0.98] cursor-pointer"
            >
              <Plus className="h-4 w-4 text-[#C59B5F]" />
              <span>Add Custom Brief to Kit</span>
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B85D3B] bg-[#B85D3B]/10 px-5 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-[#B85D3B] transition-colors hover:bg-[#B85D3B] hover:text-[#F7F3EC]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp OEM Desk</span>
            </a>
          </div>
          <p className="flex items-center gap-2 text-xs text-[#5C524B]">
            <Sparkles className="h-3.5 w-3.5 text-[#B85D3B]" />
            All private-label CAD specifications are developed confidentially under NDA.
          </p>
        </div>
      </div>
    </div>
  );
}
