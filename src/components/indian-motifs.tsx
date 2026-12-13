import React from "react";

/**
 * Exact Concept 1 Top-Left Chamfered Signature Eyebrow Tag with Tri-Color Jewel Block
 * (#0F7B6C Peacock Emerald | #E5941A Marigold Saffron | #C0392B Sindoor Vermilion)
 */
export function SignatureBadge({ label }: { label: string }) {
  return (
    <div className="chamfer-tag inline-flex bg-[#161214] p-[1.25px]">
      <div className="chamfer-tag inline-flex items-stretch bg-[#FBF6EE]">
        <span className="px-4 py-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#161214]">
          {label}
        </span>
        <span className="flex border-l border-[#161214]" aria-hidden="true">
          <span className="w-1.5 bg-[#0F7B6C]" />
          <span className="w-1.5 bg-[#E5941A]" />
          <span className="w-1.5 bg-[#C0392B]" />
        </span>
      </div>
    </div>
  );
}
