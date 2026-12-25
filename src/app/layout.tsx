import type { Metadata } from "next";
import { Anek_Malayalam } from "next/font/google";
import Script from "next/script";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { site } from "@/config/site";
import "./globals.css";

const anek = Anek_Malayalam({ subsets: ["latin", "malayalam"], axes: ["wdth"], variable: "--font-anek" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "NOOLARA | Custom uniforms and group clothing, Pattambi, Kerala", template: "%s | NOOLARA" },
  description: site.description,
  robots: { index: !!site.whatsapp },
  openGraph: { siteName: site.name, type: "website", locale: "en_IN", images: "/og.png" },
  twitter: { card: "summary_large_image" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  slogan: site.tagline,
  description: site.description,
  url: site.url,
  image: `${site.url}/og.png`,
  address: { "@type": "PostalAddress", addressLocality: "Pattambi", addressRegion: "Kerala", addressCountry: "IN" },
  areaServed: site.areas,
  telephone: site.phone || undefined,
  email: site.email || undefined,
  sameAs: site.instagram || undefined,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={anek.variable}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:block focus:bg-secondary focus:p-4">Skip to content</a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        {site.umami.websiteId && <Script src={site.umami.src} data-website-id={site.umami.websiteId} />}
      </body>
    </html>
  );
}
