import React from "react";

/**
 * Jewel-toned Indian Heritage Tile Inlay Border Strip
 * Inspired by Athangudi & Rajasthani palace tilework (Saffron, Sindoor, Peacock Emerald, Gold)
 */
export function HeritageTileBorder() {
  return (
    <div
      aria-hidden="true"
      className="relative h-3 w-full overflow-hidden border-y border-[#D4A24C]/30 bg-[#0E111B]"
    >
      <div
        className="h-full w-full"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='48' height='12' viewBox='0 0 48 12' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 6 L6 1 L12 6 L6 11 Z' fill='%23F2992E'/%3E%3Cpath d='M12 6 L18 1 L24 6 L18 11 Z' fill='%23C83E2B'/%3E%3Cpath d='M24 6 L30 1 L36 6 L30 11 Z' fill='%230F7B6C'/%3E%3Cpath d='M36 6 L42 1 L48 6 L42 11 Z' fill='%23E5B84B'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat-x",
          backgroundSize: "48px 12px",
        }}
      />
    </div>
  );
}

/**
 * Indian Lotus & Architectural Arch Filigree Divider
 */
export function LotusDivider({ dark = false }: { dark?: boolean }) {
  const stroke = dark ? "#D4A24C" : "#B83B2E";
  const accent = dark ? "#E09132" : "#136F63";

  return (
    <div className="flex items-center justify-center gap-4" aria-hidden="true">
      <span
        className="h-px w-16 sm:w-24"
        style={{
          background: `linear-gradient(90deg, transparent, ${stroke})`,
        }}
      />
      <svg
        width="56"
        height="28"
        viewBox="0 0 56 28"
        fill="none"
        className="shrink-0"
      >
        {/* Center Lotus Petal */}
        <path
          d="M28 3 C32 10 32 18 28 24 C24 18 24 10 28 3 Z"
          stroke={stroke}
          strokeWidth="1.2"
          fill={accent}
          fillOpacity="0.18"
        />
        {/* Left & Right Petals */}
        <path
          d="M28 24 C20 21 15 15 14 8 C20 10 25 16 28 24 Z"
          stroke={stroke}
          strokeWidth="1.1"
        />
        <path
          d="M28 24 C36 21 41 15 42 8 C36 10 31 16 28 24 Z"
          stroke={stroke}
          strokeWidth="1.1"
        />
        {/* Outer Diamond Flourishes */}
        <path d="M5 14 L9 11 L13 14 L9 17 Z" fill={stroke} fillOpacity="0.65" />
        <path d="M43 14 L47 11 L51 14 L47 17 Z" fill={stroke} fillOpacity="0.65" />
      </svg>
      <span
        className="h-px w-16 sm:w-24"
        style={{
          background: `linear-gradient(270deg, transparent, ${stroke})`,
        }}
      />
    </div>
  );
}
