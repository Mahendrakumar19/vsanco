import type { Metadata } from "next";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@/styles/globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { QuickContactPill } from "@/components/ui/QuickContactPill";
import { TalkToUsWidget } from "@/components/ui/TalkToUsWidget";

export const metadata: Metadata = {
  metadataBase: new URL("https://vsanco.com"),
  title: {
    default: "Vsanco Technologies | Authorised Partner Of TATA Tele Business Services",
    template: "%s | Vsanco Technologies (TTBS Authorised Partner)",
  },
  description:
    "Vsanco Technologies is an Authorised Partner of Tata Tele Business Services (TTBS) in Sector 62, Noida. Explore Smart Internet, Smartflo, Smartflo AI, SIP Trunk, SD-WAN iFLX, Smart VPN-MPLS, WhatsApp Business Platform, Azure AI, Smart DDoS, and Vaultastic.",
  keywords: [
    "Vsanco Technologies",
    "Tata Tele Business Services Noida",
    "TTBS authorised partner",
    "Smart Internet",
    "Smartflo",
    "Smartflo AI",
    "SIP Trunk",
    "Smart VPN-MPLS",
    "SD-WAN iFLX",
    "WhatsApp Business Platform",
    "SMS Solutions",
    "Microsoft 365",
    "Google Workspace",
    "Azure AI",
    "Smart DDoS",
    "Vaultastic",
    "Managed Wi-Fi",
  ],
  authors: [{ name: "Vsanco Technologies" }],
  creator: "Vsanco Technologies",
  publisher: "Vsanco Technologies",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Vsanco Technologies | Authorised Partner Of TATA Tele Business Services",
    description:
      "Enterprise connectivity and cloud communications powered by Tata Tele Business Services. Visit our advisory desk at Room No. 501, 5th Floor, Tower C, Green Boulevard, Sector 62, Noida or call / WhatsApp +91 92505 92505.",
    url: "https://vsanco.com",
    siteName: "Vsanco Technologies — TTBS Partner Solutions",
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Vsanco Technologies",
    alternateName: "Vsanco Technologies — Authorised Partner Of TATA Tele Business Services",
    url: "https://vsanco.com",
    description:
      "Authorised Partner for Tata Tele Business Services (TTBS) offering Smart Internet, Smartflo, Smartflo AI, SIP Trunk, SD-WAN iFLX, Smart VPN-MPLS, WhatsApp Business Platform, Azure AI, Smart DDoS, and Vaultastic.",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Room No. 501, 5th Floor, Tower C, Block C, Green Boulevard, B-9/A, Sector 62, Near Noida Electronic City Metro Station",
      addressLocality: "Noida",
      addressRegion: "Uttar Pradesh",
      postalCode: "201301",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-9250592505",
      contactType: "sales",
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
    },
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-ink antialiased font-sans">
        <SiteHeader />
        <main id="main-content" className="flex-grow">
          {children}
        </main>
        <SiteFooter />
        <TalkToUsWidget />
        <QuickContactPill />
      </body>
    </html>
  );
}
