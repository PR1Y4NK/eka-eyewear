import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#070709]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#C8A26A]/40 bg-[#C8A26A]/10 font-mono text-[10px] font-semibold text-[#C8A26A]">
              EKA
            </span>
            <span className="text-sm font-semibold tracking-[0.18em] text-[#F7F5F0]">
              EKA EYEWEAR
            </span>
          </div>
          <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-[#A1A1AA]">
            Make in India. Made for the World. India&apos;s optometrist-founded luxury
            acetate eyewear atelier combining Italian design training with 5-axis CNC
            precision in Gujarat.
          </p>
          <div className="mt-5 flex flex-wrap gap-3 font-mono text-[11px] text-[#71717A]">
            <span className="rounded-full border border-white/10 px-3 py-1">
              30,000+ FRAMES / MO
            </span>
            <span className="rounded-full border border-white/10 px-3 py-1">
              15-DAY TURNAROUND
            </span>
            <span className="rounded-full border border-white/10 px-3 py-1">
              99.8% QC PASS
            </span>
          </div>
        </div>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-widest text-[#F7F5F0]">
            Explore
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-[#A1A1AA]">
            <li>
              <Link href="/collections" className="hover:text-[#F7F5F0]">
                Collections
              </Link>
            </li>
            <li>
              <Link href="/manufacturing" className="hover:text-[#F7F5F0]">
                10-Step Manufacturing
              </Link>
            </li>
            <li>
              <Link href="/our-story" className="hover:text-[#F7F5F0]">
                Our Story &amp; Founders
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#F7F5F0]">
                Partner With Us
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-widest text-[#F7F5F0]">
            Global Desk
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-[#A1A1AA]">
            <li>
              <a href="mailto:info@ekaeyewear.com" className="hover:text-[#C8A26A]">
                info@ekaeyewear.com
              </a>
            </li>
            <li>Gujarat, India</li>
            <li className="font-mono text-xs text-[#71717A]">
              Mon–Fri · 09:00–18:00 IST
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/[0.06] px-4 py-5 text-center font-mono text-[11px] text-[#71717A]">
        © 2026 EKA EYEWEAR · PROUDLY MADE IN INDIA · PWA ENABLED
      </div>
    </footer>
  );
}
