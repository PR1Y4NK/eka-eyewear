import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import { EkaProvider } from "@/components/eka-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CommandPalette } from "@/components/command-palette";
import { FrameDrawer } from "@/components/frame-drawer";
import { SampleKitDrawer } from "@/components/sample-kit-drawer";
import { PwaRegister } from "@/components/pwa-register";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "EKA Eyewear — Make in India. Made for the World.",
    template: "%s · EKA Eyewear",
  },
  description:
    "India's optometrist-founded luxury eyewear design & 5-axis CNC cellulose acetate manufacturing atelier. 30,000+ frames/month with 15-day turnaround.",
  applicationName: "EKA Eyewear",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "EKA Eyewear",
  },
};

export const viewport: Viewport = {
  themeColor: "#09090B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#09090B] text-[#F7F5F0]">
        <EkaProvider>
          <PwaRegister />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CommandPalette />
          <FrameDrawer />
          <SampleKitDrawer />
          <Toaster
            theme="dark"
            position="bottom-right"
            toastOptions={{
              style: {
                background: "#121216",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "#F7F5F0",
              },
            }}
          />
        </EkaProvider>
      </body>
    </html>
  );
}
