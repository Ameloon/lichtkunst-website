import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { CursorGlow } from "@/components/CursorGlow";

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

export const metadata: Metadata = {
  title: "Lichtkunst Festival Heidenheim 2026",
  description:
    "Installationen, Interaktivitaet & Sound auf dem Schloss Hellenstein. 24.04. - 02.05.2026. Eine Woche Lichtkunst.",
  keywords: [
    "Lichtkunst",
    "Festival",
    "Heidenheim",
    "Schloss Hellenstein",
    "Light Art",
    "Installationen",
    "Mapping",
  ],
  openGraph: {
    title: "Lichtkunst Festival Heidenheim 2026",
    description: "Eine Woche Lichtkunst am & im Schloss Hellenstein",
    type: "website",
    locale: "de_DE",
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
        <CursorGlow />
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
