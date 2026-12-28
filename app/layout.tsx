import type { Metadata, Viewport } from "next";
import { Host_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { MotionRoot } from "@/components/MotionRoot";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/content";
import "./globals.css";

const sans = Host_Grotesk({ variable: "--f-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s | IB Studio" },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: site.url,
    siteName: site.name,
    title: site.title,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#1746d1" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  alternateName: "ib.studio",
  url: site.url,
  image: `${site.url}/opengraph-image.jpg`,
  ...(site.email && { email: site.email }),
  telephone: "+34711555267",
  areaServed: "ES",
  address: { "@type": "PostalAddress", addressLocality: "Barcelona", addressCountry: "ES" },
  sameAs: [site.instagram],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={sans.variable}
    >
      <body>
        <a className="skip" href="#contenido">Saltar al contenido</a>
        <MotionRoot>
          <Header />
          <main id="contenido">{children}</main>
          <Footer />
        </MotionRoot>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Analytics />
      </body>
    </html>
  );
}
