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
import { LazyOverlays } from "@/components/lazy-overlays";
import { PwaRegister } from "@/components/pwa-register";

const albertSans = Albert_Sans({
  variable: "--font-albert-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const fragmentMono = Fragment_Mono({
  variable: "--font-fragment-mono",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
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
  themeColor: "#0E111B",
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
      <body className="flex min-h-full flex-col bg-[#0E111B] text-[#FBF6EE]">
        <EkaProvider>
          <PwaRegister />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <LazyOverlays />
          <Toaster
            theme="dark"
            position="bottom-right"
            toastOptions={{
              style: {
                background: "#0E111B",
                border: "1px solid rgba(251,246,238,0.16)",
                color: "#FBF6EE",
              },
            }}
          />
        </EkaProvider>
      </body>
    </html>
  );
}
