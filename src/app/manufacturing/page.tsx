import type { Metadata } from "next";
import { ManufacturingSection } from "@/components/manufacturing-section";

export const metadata: Metadata = {
  title: "Design & CNC Manufacturing",
  description:
    "10-step precision cellulose acetate eyewear manufacturing in Gujarat, India — 30,000+ frames/month capacity.",
};

export default function ManufacturingPage() {
  return (
    <div className="pt-4">
      <ManufacturingSection />
    </div>
  );
}
