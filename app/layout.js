import localFont from "next/font/local";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import StickyCTA from "./components/StickyCTA";
import Reveal from "./components/Reveal";
import Analytics from "./components/Analytics";
import AnalyticsEvents from "./components/AnalyticsEvents";
import CookieConsent from "./components/CookieConsent";
import { SaleBar } from "./components/FlashSale";
import "./globals.css";

// Fonts are self-hosted (latin subset, variable files) so the build never depends on
// fonts.googleapis.com, whose download failed in the Cloudflare build on 2026-12-15.
const display = localFont({
  src: [
    { path: "./fonts/fraunces-latin-normal.woff2", weight: "500 700", style: "normal" },
    { path: "./fonts/fraunces-latin-italic.woff2", weight: "500 700", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const body = localFont({
  src: [{ path: "./fonts/plus-jakarta-sans-latin.woff2", weight: "400 800", style: "normal" }],
  variable: "--font-body",
  display: "swap",
  adjustFontFallback: "Arial",
});

export const metadata = {
  metadataBase: new URL("https://mvascruisedeals.com"),
  title: {
    default: "MVAS Cruise Deals: Margaritaville at Sea Deals & Group Rates",
    template: "%s | MVAS Cruise Deals",
  },
  description:
    "MVAS Cruise Deals finds the best fares and group rates on Margaritaville at Sea cruises, from Bahamas getaways to week-long Caribbean sailings. Get a free quote.",
  keywords: [
    "Margaritaville at Sea deals",
    "Margaritaville at Sea group rates",
    "Margaritaville cruise deals",
    "Bahamas cruise from Palm Beach",
    "Tampa Caribbean cruise",
    "International Parrothead Day Cruise",
    "MVAS Cruise Deals",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "MVAS Cruise Deals",
    url: "/",
    title: "MVAS Cruise Deals: Margaritaville at Sea Deals & Group Rates",
    description:
      "Best fares and group rates on Margaritaville at Sea cruises, with $0 booking fees and a dedicated advisor from quote to gangway.",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "MVAS Cruise Deals: Margaritaville at Sea deals and group rates",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MVAS Cruise Deals: Margaritaville at Sea Deals & Group Rates",
    description:
      "Best fares and group rates on Margaritaville at Sea cruises, with $0 booking fees and a dedicated advisor from quote to gangway.",
    images: ["/og.jpg"],
  },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "@id": "https://mvascruisedeals.com/#agency",
  name: "MVAS Cruise Deals",
  description:
    "Margaritaville at Sea cruise deals and group rates. Best available fares, $0 booking fees, and a dedicated agent from quote to gangway.",
  url: "https://mvascruisedeals.com",
  telephone: "+1-561-777-9911",
  email: "brentb@cruisestoursandtravel.com",
  image: "https://mvascruisedeals.com/og.jpg",
  logo: "https://mvascruisedeals.com/margaritaville-at-sea-logo.png",
  areaServed: "US",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressRegion: "FL",
    addressCountry: "US",
  },
  founder: { "@type": "Person", name: "Brent Beasley" },
  identifier: {
    "@type": "PropertyValue",
    propertyID: "FL Seller of Travel",
    value: "TI128169",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SaleBar />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <StickyCTA />
        <Reveal />
        <Analytics />
        <AnalyticsEvents />
        <CookieConsent />
      </body>
    </html>
  );
}
