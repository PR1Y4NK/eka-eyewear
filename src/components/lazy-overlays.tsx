"use client";

import dynamic from "next/dynamic";
import { useEka } from "@/components/eka-provider";

const CommandPalette = dynamic(
  () => import("@/components/command-palette").then((m) => m.CommandPalette),
  { ssr: false }
);
const FrameDrawer = dynamic(
  () => import("@/components/frame-drawer").then((m) => m.FrameDrawer),
  { ssr: false }
);
const SampleKitDrawer = dynamic(
  () => import("@/components/sample-kit-drawer").then((m) => m.SampleKitDrawer),
  { ssr: false }
);
const PrivateCatalogDrawer = dynamic(
  () =>
    import("@/components/private-catalog-drawer").then(
      (m) => m.PrivateCatalogDrawer
    ),
  { ssr: false }
);

/**
 * Only downloads & mounts heavy interactive drawers/command palette when actually opened.
 * Keeps initial JS bundle & hydration ultra-fast on mobile and low-power devices.
 */
export function LazyOverlays() {
  const { isCmdOpen, selectedFrame, isKitOpen, isCatalogRequestOpen } = useEka();

  return (
    <>
      {isCmdOpen && <CommandPalette />}
      {selectedFrame && <FrameDrawer />}
      {isKitOpen && <SampleKitDrawer />}
      {isCatalogRequestOpen && <PrivateCatalogDrawer />}
    </>
  );
}
