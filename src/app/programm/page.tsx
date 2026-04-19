import type { Metadata } from "next";
import ProgrammClient from "./programm-client";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title:
    "Programm 2026 – 9 Tage Lichtkunst, Mapping, Sound und Rave",
  description:
    "Das komplette Programm des Lichtkunst Festivals Heidenheim 2026: Vernissage am 24. April, Auftakt Rave am 25. April, Familientag am 01. Mai, Finissage Rave am 02. Mai. Alle 9 Tage auf Schloss Hellenstein im Überblick.",
  alternates: { canonical: "/programm" },
  openGraph: {
    title: "Programm Lichtkunst Festival Heidenheim 2026",
    description:
      "9 Tage Festival-Programm mit Installationen, Mapping, Sound, Live-Acts, Performances und zwei Raves auf Schloss Hellenstein.",
    url: "/programm",
  },
};

export default function ProgrammPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Start", url: "/" },
          { name: "Programm", url: "/programm" },
        ]}
      />
      <ProgrammClient />
    </>
  );
}
