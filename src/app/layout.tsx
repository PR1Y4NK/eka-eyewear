import type { Metadata, Viewport } from "next";
import {
  Albert_Sans,
  Fragment_Mono,
  Instrument_Serif,
} from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import { EkaProvider } from "@/components/eka-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CommandPalette } from "@/components/command-palette";
import { FrameDrawer } from "@/components/frame-drawer";
import { SampleKitDrawer } from "@/components/sample-kit-drawer";
import { PrivateCatalogDrawer } from "@/components/private-catalog-drawer";
import { PwaRegister } from "@/components/pwa-register";
import { SmoothScroll } from "@/components/smooth-scroll";

const albertSans = Albert_Sans({
  variable: "--font-albert-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const fragmentMono = Fragment_Mono({
  variable: "--font-fragment-mono",
  weight: "400",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "EKA Eyewear — Made in India. Styled in Italy.",
    template: "%s · EKA Eyewear",
  },
  description:
    "India's optometrist-founded luxury eyewear atelier combining Italian eyewear design discipline with precision cellulose acetate craftsmanship in Gujarat.",
  applicationName: "EKA Eyewear",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "EKA Eyewear",
  },
};

export const viewport: Viewport = {
  themeColor: "#14100E",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${albertSans.variable} ${fragmentMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#14100E] text-[#F7F3EC]">
        <EkaProvider>
          <SmoothScroll />
          <PwaRegister />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CommandPalette />
          <FrameDrawer />
          <SampleKitDrawer />
          <PrivateCatalogDrawer />
          <Toaster
            theme="dark"
            position="bottom-right"
            toastOptions={{
              style: {
                background: "#14100E",
                border: "1px solid rgba(247,243,236,0.16)",
                color: "#F7F3EC",
              },
            }}
          />
        </EkaProvider>
      </body>
    </html>
  );
}
