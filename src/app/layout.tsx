import type { Metadata, Viewport } from "next";
import { Jost, Playfair_Display } from "next/font/google";
import { BottomBar } from "@/components/layout/BottomBar";
import { ContactStrip } from "@/components/layout/ContactStrip";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { organizationSchema } from "@/lib/schema";
import "./globals.css";

// Both are variable fonts: one file holds every weight.
const jost = Jost({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jost",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

// Phones with a notch: the bar at the lower edge reads the safe area.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

// Index only the real production domain; staging (*.vercel.app) and local builds
// stay noindex. Flips on automatically once sbmpp.lublin.pl is the production domain.
const isIndexable =
  process.env.VERCEL_ENV === "production" &&
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "").endsWith("sbmpp.lublin.pl");

export const metadata: Metadata = {
  metadataBase: new URL("https://sbmpp.lublin.pl"),
  ...(isIndexable ? {} : { robots: { index: false, follow: false } }),
  title: {
    default: "SBMPP | Strona główna",
    template: "SBMPP | %s",
  },
  description:
    "Od 1925 roku działamy na rzecz mieszkańców Lublina. Poznaj historię najstarszej spółdzielni mieszkaniowej w mieście - 100 lat tradycji i zaangażowania.",
  openGraph: {
    type: "website",
    locale: "pl_PL",
    siteName: "SBMPP",
    images: [{ url: "/images/2025-12-07_10-26.png" }],
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" className={`${jost.variable} ${playfairDisplay.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema()),
          }}
        />
        <a className="skip-link" href="#tresc">
          Przejdź do treści
        </a>
        <ContactStrip />
        <Header />
        <main id="tresc" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <BottomBar />
      </body>
    </html>
  );
}
