const SITE_URL = "https://lichtkunst-festival-heidenheim.de";

const ORGANIZER = {
  "@type": "Organization",
  name: "Whild Stage e.V.",
  url: SITE_URL,
  email: "kontakt@2takt-festival.de",
  sameAs: ["https://www.instagram.com/lichtkunst_festival/"],
};

const LOCATION = {
  "@type": "Place",
  name: "Schloss Hellenstein",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Schloss Hellenstein",
    addressLocality: "Heidenheim an der Brenz",
    postalCode: "89518",
    addressCountry: "DE",
    addressRegion: "Baden-Württemberg",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 48.6770,
    longitude: 10.1554,
  },
};

const SUB_EVENTS = [
  {
    name: "Vernissage",
    date: "2026-04-24",
    time: "19:00",
    description:
      "Eröffnung des Lichtkunst Festivals mit Ansprache, Moritz Langmaier Trio und KOLLAGE KOLLECTIV.",
  },
  {
    name: "Auftakt Rave",
    date: "2026-04-25",
    time: "20:00",
    description:
      "Auftakt Rave mit 2 Indoor Floors. DUMB `N BASS, VINNI5K, LORAW im Marstall sowie AMIE HOLD, SEXY SECCO SUNDAY, SAND J in der Schlosskirche.",
  },
  {
    name: "Sonntag Regulär",
    date: "2026-04-26",
    time: "18:00",
    description:
      "ObsydiAan Crew Dance Performance, Duo Chat Noir im Brunnengarten, Tanzperformance und Führung.",
  },
  {
    name: "Montag Regulär",
    date: "2026-04-27",
    time: "18:00",
    description: "Live Synth & Piano Jam im Marstall, Führung.",
  },
  {
    name: "Dienstag Regulär",
    date: "2026-04-28",
    time: "18:00",
    description: "Live Synth & Piano Jam im Marstall, Führung.",
  },
  {
    name: "Mittwoch Regulär",
    date: "2026-04-29",
    time: "18:00",
    description: "Live Synth & Piano Jam im Marstall, Führung.",
  },
  {
    name: "Red Hot `n Blues",
    date: "2026-04-30",
    time: "18:00",
    description:
      "RED HOT `N BLUES Konzert, Tanzperformance im Obervogteisaal, Führung.",
  },
  {
    name: "Familientag",
    date: "2026-05-01",
    time: "12:00",
    description:
      "Familientag mit Führungen, Kaffee und Kuchen, Antoniuk live, Schwarzlicht Schminken, Kinder Schwarzlicht Disko, IKARUS live, UV Seifenblasen.",
  },
  {
    name: "Finissage Rave",
    date: "2026-05-02",
    time: "19:00",
    description:
      "Finissage Rave mit 2 Indoor + 1 Outdoor Floor. YANNEK MAUNZ B2B JONAS FRITZ, KONFUSIA, ZINI, ELOISA, QUASISPAGHETTI, DANIEL PFISTERER, SUAY AENNA, ROB.",
  },
];

export function FestivalJsonLd() {
  const festivalSchema = {
    "@context": "https://schema.org",
    "@type": "Festival",
    name: "Lichtkunst Festival Heidenheim 2026",
    alternateName: ["Lichtkunstfestival Heidenheim", "2Takt Festival", "LKF Heidenheim"],
    description:
      "9 Tage Lichtkunst, immersive Installationen, Mapping, Sound und Rave auf dem Schloss Hellenstein in Heidenheim. 24. April bis 02. Mai 2026.",
    startDate: "2026-04-24T19:00:00+02:00",
    endDate: "2026-05-02T05:00:00+02:00",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: LOCATION,
    organizer: ORGANIZER,
    image: [
      `${SITE_URL}/images/schloss-drohne.jpg`,
      `${SITE_URL}/images/schloss-hellenstein-nacht.jpg`,
    ],
    url: SITE_URL,
    inLanguage: "de-DE",
    offers: [
      {
        "@type": "Offer",
        name: "Tagesticket Ausstellung – Erwachsene",
        price: "10",
        priceCurrency: "EUR",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/tickets`,
        validFrom: "2026-04-24T19:00:00+02:00",
      },
      {
        "@type": "Offer",
        name: "Tagesticket Ausstellung – Jugendliche 14-18",
        price: "5",
        priceCurrency: "EUR",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/tickets`,
      },
      {
        "@type": "Offer",
        name: "Tagesticket Ausstellung – Kinder bis 14",
        price: "0",
        priceCurrency: "EUR",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/tickets`,
      },
      {
        "@type": "Offer",
        name: "Mehrtagesticket 2-Fach",
        price: "18",
        priceCurrency: "EUR",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/tickets`,
      },
      {
        "@type": "Offer",
        name: "Full Week Ticket",
        price: "25",
        priceCurrency: "EUR",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/tickets`,
      },
      {
        "@type": "Offer",
        name: "Auftakt Rave (Vorverkauf)",
        price: "18",
        priceCurrency: "EUR",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/tickets`,
        validFrom: "2026-04-25T20:00:00+02:00",
      },
      {
        "@type": "Offer",
        name: "Finissage Rave (Vorverkauf)",
        price: "25",
        priceCurrency: "EUR",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/tickets`,
        validFrom: "2026-05-02T19:00:00+02:00",
      },
    ],
    subEvent: SUB_EVENTS.map((e) => ({
      "@type": "Event",
      name: e.name,
      description: e.description,
      startDate: `${e.date}T${e.time}:00+02:00`,
      location: LOCATION,
      organizer: ORGANIZER,
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    })),
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Whild Stage e.V.",
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo-horizontal.png`,
    email: "kontakt@2takt-festival.de",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Schloss Hellenstein",
      addressLocality: "Heidenheim an der Brenz",
      postalCode: "89518",
      addressCountry: "DE",
    },
    sameAs: ["https://www.instagram.com/lichtkunst_festival/"],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Lichtkunst Festival Heidenheim",
    url: SITE_URL,
    inLanguage: "de-DE",
    publisher: {
      "@type": "Organization",
      name: "Whild Stage e.V.",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(festivalSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.url}`,
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function FaqJsonLd({
  items,
}: {
  items: { q: string; a: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
