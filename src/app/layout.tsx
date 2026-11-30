import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import photodp from "./assets/images/pdp.png";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const socialImages =
  siteUrl || process.env.VERCEL_URL ? [{ url: photodp.src, width: photodp.width, height: photodp.height }] : undefined;
const title = "Landry RANDRIANANDRASANA | Développeur full-stack MERN & Shopify";
const description =
  "Développeur full-stack MERN et spécialiste Shopify basé à Madagascar : sites e-commerce modernes, performants et accessibles (Next.js, React, Remix, Storyblok).";

export const metadata: Metadata = {
  ...(siteUrl && { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } }),
  title,
  description,
  applicationName: "Portfolio de Landry",
  authors: [{ name: "RANDRIANANDRASANA Rado Lalaina Landry" }],
  keywords: [
    "développeur full-stack",
    "MERN",
    "Shopify",
    "Next.js",
    "React",
    "e-commerce",
    "Madagascar",
  ],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    title,
    description,
    images: socialImages,
  },
  twitter: { card: "summary", title, description, images: socialImages?.map((i) => i.url) },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0d1015",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "RANDRIANANDRASANA Rado Lalaina Landry",
  jobTitle: "Développeur full-stack MERN et spécialiste Shopify",
  address: { "@type": "PostalAddress", addressLocality: "Antananarivo", addressCountry: "MG" },
  knowsAbout: ["React", "Next.js", "Node.js", "MongoDB", "Shopify", "Tailwind CSS", "Storyblok"],
  sameAs: [
    "https://www.linkedin.com/in/rado-lalaina-landry-sandrio-randrianandrasana-719732230/",
    "https://github.com/RadoLandry",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${geistSans.variable} font-sans antialiased`}>
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-black"
        >
          Aller au contenu principal
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
