export const metadata = {
  title: "Vita Privita UK | Luxury Outcall Massage in London",
  description:
    "Premium outcall massage services in London and across the UK. Professional, discreet, confidential. Yoni, Nuru, Tantric, Lingam, Couples & Four-Hand massages. Book your session today.",
  keywords: [
    "massage London",
    "outcall massage UK",
    "home massage London",
    "hotel massage London",
    "luxury massage UK",
    "discreet massage London",
    "Yoni massage London",
    "Nuru massage London",
    "Tantric massage London",
    "Couples massage London",
    "Four-hand massage London",
    "sensual massage UK",
    "Vita Privita London",
    "Mayfair massage",
    "Chelsea massage",
    "Kensington massage",
    "Notting Hill massage",
  ],
  alternates: { canonical: "https://vitaprivita.co.uk/uk" },
  openGraph: {
    title: "Vita Privita UK | Luxury Outcall Massage in London",
    description:
      "Premium outcall massage services in London and across the UK. Discreet, professional, confidential.",
    url: "https://vitaprivita.co.uk/uk",
    siteName: "Vita Privita",
    type: "website",
  },
};

const siteUrl = "https://vitaprivita.co.uk";

const ukBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/uk`,
  "name": "Vita Privita UK",
  "description":
    "Premium outcall massage services offering Yoni, Nuru, Tantric, Lingam, Couples, and Four-Hand massages in London and across the UK. Professional, discreet, and confidential.",
  "url": `${siteUrl}/uk`,
  "telephone": "+447395759863",
  "email": "dcvitaprivita@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "London",
    "addressCountry": "GB",
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "51.5074",
    "longitude": "-0.1278",
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday"],
      "opens": "10:00",
      "closes": "22:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Friday", "Saturday"],
      "opens": "10:00",
      "closes": "00:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Sunday",
      "opens": "12:00",
      "closes": "20:00",
    },
  ],
  "priceRange": "£££",
  "serviceType": [
    "Yoni Massage",
    "Nuru Massage",
    "Tantric Massage",
    "Lingam Massage",
    "Couples Massage",
    "Four-Hand Massage",
    "Outcall Massage",
    "Home Massage",
    "Hotel Massage",
  ],
  "areaServed": [
    { "@type": "City", "name": "London" },
    { "@type": "City", "name": "Mayfair" },
    { "@type": "City", "name": "Chelsea" },
    { "@type": "City", "name": "Kensington" },
    { "@type": "City", "name": "Notting Hill" },
    { "@type": "Country", "name": "United Kingdom" },
  ],
};

export default function UKLayout({ children }) {
  return (
    <>
      {children}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ukBusinessSchema) }}
      />
    </>
  );
}
