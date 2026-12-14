import type { Metadata } from "next";
import "./globals.css";
import 'lazysizes';
import 'lazysizes/plugins/parent-fit/ls.parent-fit';
import { ServiceWorkerRegister } from "../components/sw-register";
import { SITE_URL, SITE_TITLE, SITE_DESCRIPTION } from "../data/site";

const SITE_NAME = "Yusril Adriansyah Putra Portfolio";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Yusril Adriansyah Putra",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "Yusril Adriansyah Putra", url: SITE_URL }],
  creator: "Yusril Adriansyah Putra",
  publisher: "Yusril Adriansyah Putra",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_US",
    alternateLocale: ["id_ID"],
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Yusril Adriansyah Putra – Web Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/images/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/images/favicon/favicon.ico", sizes: "48x48" },
      { url: "/images/favicon/favicon.svg", type: "image/svg+xml" },
      { url: "/images/favicon/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: [{ url: "/images/favicon/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  // Since next export is not support manifest meta yet, so we need to use this workaround
  manifest: '/manifest.json',
  other: {
    'mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'black-translucent',
    'apple-mobile-web-app-title': 'Yusril A. P.',
    'theme-color': '#1e2327',
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Yusril Adriansyah Putra",
      url: SITE_URL,
      image: `${SITE_URL}/images/me-2.png`,
      jobTitle: "Web Developer",
      description: SITE_DESCRIPTION,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Surabaya",
        addressRegion: "East Java",
        addressCountry: "ID",
      },
      knowsAbout: [
        "React",
        "Next.js",
        "Node.js",
        "Express",
        "NestJS",
        ".NET",
        "Tailwind CSS",
        "PostgreSQL",
        "MongoDB",
        "Supabase",
      ],
      sameAs: [
        "https://github.com/yusril-adr",
        "https://www.instagram.com/yusril_adr",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: SITE_TITLE,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#person` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <ServiceWorkerRegister />
        {children}
      </body>
    </html>
  );
}
