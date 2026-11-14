import type { Metadata } from "next";
import { CollectionsShowcase } from "@/components/collections-showcase";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore EKA Eyewear's Fusion of Two Colors, Matt Finish, and Basics cellulose acetate collections.",
};

export default function CollectionsPage() {
  return (
    <div className="pt-4">
      <CollectionsShowcase />
    </div>
  );
}
