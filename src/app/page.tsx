import { HeroSection } from "@/components/hero-section";
import { CollectionsShowcase } from "@/components/collections-showcase";
import { ManufacturingSection } from "@/components/manufacturing-section";
import { FoundersSection } from "@/components/founders-section";
import { PartnerForm } from "@/components/partner-form";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CollectionsShowcase compact />
      <ManufacturingSection />
      <FoundersSection />
      <PartnerForm />
    </>
  );
}
