"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface SplitTextProps {
  text: string;
  className?: string;
}

/**
 * Mechanical split-character Y-axis hover roll inspired by olta-nachfolge.com
 */
export function SplitText({ text, className }: SplitTextProps) {
  return (
    <span className={cn("inline-flex overflow-hidden leading-[1.15]", className)}>
      {text.split("").map((char, idx) => (
        <span
          key={`${char}-${idx}`}
          className="relative inline-block overflow-hidden"
        >
          <span
            className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full"
            style={{ transitionDelay: `${Math.min(idx * 16, 220)}ms` }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
          <span
            aria-hidden="true"
            className="absolute left-0 top-full inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full"
            style={{ transitionDelay: `${Math.min(idx * 16, 220)}ms` }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        </span>
      ))}
    </span>
  );
}

interface SplitLinkProps {
  href: string;
  children: string;
  className?: string;
  onClick?: () => void;
}

export function SplitLink({ href, children, className, onClick }: SplitLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "group inline-flex items-center gap-2 underline underline-offset-8 decoration-1 transition-colors",
        className
      )}
    >
      <SplitText text={children} />
    </Link>
  );
}
