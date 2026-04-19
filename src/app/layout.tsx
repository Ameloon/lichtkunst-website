import type { Metadata, Viewport } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { CursorGlow } from "@/components/CursorGlow";
import { FestivalJsonLd } from "@/components/JsonLd";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const SITE_URL = "https://lichtkunst-festival-heidenheim.de";

export const viewport: Viewport = {
  themeColor: "#0a0a0f",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Lichtkunst Festival Heidenheim 2026 – 24. April bis 02. Mai auf Schloss Hellenstein",
    template: "%s | Lichtkunst Festival Heidenheim 2026",
  },
  description:
    "9 Tage Lichtkunst, immersive Installationen, Mapping, Sound und Rave auf dem Schloss Hellenstein in Heidenheim. 24. April bis 02. Mai 2026. Tickets, Programm und Künstler – das größte Lichtkunst Festival der Region.",
  applicationName: "Lichtkunst Festival Heidenheim",
  keywords: [
    "Lichtkunst Festival Heidenheim",
    "Lichtkunst Festival 2026",
    "Lichtkunstfestival Heidenheim",
    "Licht Festival Heidenheim",
    "Schloss Hellenstein",
    "Schloss Hellenstein Festival",
    "Heidenheim Festival 2026",
    "Lichtkunst Deutschland",
    "Light Art Festival Germany",
    "Mapping Festival",
    "Installationen Schloss Hellenstein",
    "Rave Heidenheim",
    "Whild Stage",
    "2Takt Festival",
    "Kunstfestival Baden-Württemberg",
    "Familienfestival Heidenheim",
    "Heidenheim Event April 2026",
    "Heidenheim Event Mai 2026",
  ],
  authors: [{ name: "Whild Stage e.V." }],
  creator: "Whild Stage e.V.",
  publisher: "Whild Stage e.V.",
  category: "Festival",
  formatDetection: {
    email: true,
    address: true,
    telephone: false,
  },
  openGraph: {
    title:
      "Lichtkunst Festival Heidenheim 2026 – 9 Tage Licht, Sound & Installationen",
    description:
      "24. April bis 02. Mai 2026 auf Schloss Hellenstein: Installationen, Mapping, Kinetik, Sound, Performances und zwei Raves. Das Lichtkunst Festival Heidenheim – immersiv erleben.",
    url: SITE_URL,
    siteName: "Lichtkunst Festival Heidenheim",
    locale: "de_DE",
    type: "website",
    images: [
      {
        url: "/images/schloss-drohne.jpg",
        width: 1200,
        height: 630,
        alt: "Schloss Hellenstein in Heidenheim bei Nacht – Veranstaltungsort des Lichtkunst Festivals 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lichtkunst Festival Heidenheim 2026",
    description:
      "9 Tage Lichtkunst & Sound auf Schloss Hellenstein. 24.04. - 02.05.2026.",
    images: ["/images/schloss-drohne.jpg"],
  },
  alternates: {
    canonical: "/",
    languages: {
      "de-DE": "/",
    },
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
    apple: [{ url: "/icon.png" }],
  },
  other: {
    "geo.region": "DE-BW",
    "geo.placename": "Heidenheim an der Brenz",
    "geo.position": "48.6770;10.1554",
    ICBM: "48.6770, 10.1554",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${montserrat.variable} ${inter.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[var(--color-nacht)]">
        <FestivalJsonLd />
        <CursorGlow />
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
