import Image from "next/image";
import Link from "next/link";
import { HeroSection } from "@/components/hero-section";
import { AcetateExplorer } from "@/components/acetate-explorer";
import { SignatureBadge } from "@/components/indian-motifs";

export default function HomePage() {
  return (
    <>
      {/* Exact Concept 1 Flagship Showcase */}
      <HeroSection />

      {/* Editorial Craft Statement + Wide Chamfered Studio Focal Image */}
      <section className="border-t border-[#161214]/18 px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SignatureBadge label="MADE IN INDIA · STYLED IN ITALY" />
              <h2 className="mt-5 font-serif text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-[#161214] sm:text-5xl">
                Soul of India. Finish of Italy.
              </h2>
              <p className="mt-5 text-base leading-[1.75] text-[#524944]">
                Founded by clinical optometrists in Gujarat with formal eyewear
                design training in Italy, EKA Eyewear carves heavy 8–10mm
                cellulose acetate into architectural silhouettes for optical
                houses around the world.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/oem-studio"
                  className="chamfer-oct-sm inline-flex items-center bg-[#161214] px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#FBF6EE] transition-colors hover:bg-[#0F7B6C]"
                >
                  OEM STUDIO →
                </Link>
                <div className="chamfer-oct-sm bg-[#161214] p-[1.2px]">
                  <Link
                    href="/our-story"
                    className="chamfer-oct-sm inline-flex items-center bg-[#FBF6EE] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#161214] transition-colors hover:bg-[#161214] hover:text-[#FBF6EE]"
                  >
                    OUR STORY &amp; BOARD →
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="chamfer-oct-lg bg-[#161214] p-[1.25px]">
                <div className="chamfer-oct-lg relative aspect-[16/10] w-full overflow-hidden bg-[#161214]">
                  <Image
                    src="/images/hero-acetate.jpg"
                    alt="Sculpted 10mm cellulose acetate geometric eyewear frame"
                    fill
                    quality={84}
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 58vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tactile Cellulose Acetate Explorer */}
      <section className="border-t border-[#161214]/18 px-5 py-20 sm:px-8 sm:py-28">
        <AcetateExplorer />
      </section>
    </>
  );
}
