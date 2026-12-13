import type { Metadata, Viewport } from "next";
import {
  Albert_Sans,
  Fragment_Mono,
  Playfair_Display,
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
  weight: ["400", "500", "600"],
  display: "swap",
});

const fragmentMono = Fragment_Mono({
  variable: "--font-fragment-mono",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "EKA Eyewear — Architectural Cellulose Acetate Atelier",
    template: "%s · EKA Eyewear",
  },
  description:
    "Hand-sculpted 8mm cellulose acetate eyewear defined by architectural 45° bevels. Optometrist-founded in Gujarat, India with Italian design discipline.",
  applicationName: "EKA Eyewear",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "EKA Eyewear",
  },
};

export const viewport: Viewport = {
  themeColor: "#FBF6EE",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${albertSans.variable} ${fragmentMono.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="bg-jaali-sandstone flex min-h-full flex-col text-[#161214]">
        <EkaProvider>
          <PwaRegister />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <LazyOverlays />
          <Toaster
            theme="light"
            position="bottom-right"
            toastOptions={{
              style: {
                background: "#FBF6EE",
                border: "1px solid #161214",
                color: "#161214",
                borderRadius: "0px",
              },
            }}
          />
        </EkaProvider>
      </body>
    </html>
  );
}
