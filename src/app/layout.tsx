import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  DM_Serif_Display,
  IBM_Plex_Mono,
  Inter,
  Manrope,
  Playfair_Display,
  Space_Grotesk,
} from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Loader } from "@/components/ui/Loader";
import "@/styles/globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-dm-serif",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://exvoriq.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "EXVORIQ — Exhibition Stall Design, Fabrication & Execution",
    template: "%s | EXVORIQ",
  },
  description:
    "EXVORIQ specializes in architectural exhibition stall design, custom structure fabrication, booth production, and complete on-site execution. DESIGN. FABRICATE. EXECUTE.",
  keywords: [
    "exhibition stall design",
    "expo stall fabrication",
    "custom booth production",
    "turnkey exhibition solutions",
    "trade show architecture",
    "EXVORIQ",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "EXVORIQ",
    title: "EXVORIQ — DESIGN. FABRICATE. EXECUTE.",
    description:
      "Bespoke exhibition stall design, precision fabrication, booth production, and on-site event execution.",
    images: [
      {
        url: "/images/hero/hero-pavilion.jpg",
        width: 1408,
        height: 768,
        alt: "EXVORIQ architectural exhibition pavilion",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "EXVORIQ — DESIGN. FABRICATE. EXECUTE.",
    description:
      "Bespoke exhibition stall design, precision fabrication, booth production, and on-site event execution.",
    images: ["/images/hero/hero-pavilion.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSerif.variable} ${cormorant.variable} ${manrope.variable} ${inter.variable} ${spaceGrotesk.variable} ${plexMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#F3F0E9] text-[#171716] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#171716] focus:text-[#F3F0E9] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest"
        >
          Skip to main content
        </a>
        <Loader />
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
