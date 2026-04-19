import type { Metadata } from "next";
import KontaktClient from "./kontakt-client";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Kontakt – Fragen zum Festival, Presse & Kooperationen",
  description:
    "Kontaktiere das Lichtkunst Festival Heidenheim: Fragen zum Festival, Presse, Kooperationen und Feedback. Email: kontakt@2takt-festival.de.",
  alternates: { canonical: "/kontakt" },
  openGraph: {
    title: "Kontakt Lichtkunst Festival Heidenheim",
    description:
      "Schreib uns – für Fragen, Feedback oder Kooperationen rund um das Lichtkunst Festival Heidenheim 2026.",
    url: "/kontakt",
  },
};

export default function KontaktPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Start", url: "/" },
          { name: "Kontakt", url: "/kontakt" },
        ]}
      />
      <KontaktClient />
    </>
  );
}
