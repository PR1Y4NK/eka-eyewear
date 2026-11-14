import type { Metadata } from "next";
import { FoundersSection } from "@/components/founders-section";

export const metadata: Metadata = {
  title: "Our Story & Founders",
  description:
    "Founded in 2021 by clinical optometrists with Italian eyewear design training — Make in India. Made for the World.",
};

export default function OurStoryPage() {
  return (
    <div className="pt-4">
      <FoundersSection />
    </div>
  );
}
