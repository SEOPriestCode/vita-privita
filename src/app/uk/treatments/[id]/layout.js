import { TREATMENTS, REGIONS } from "@/data/constants";

const siteUrl = "https://vitaprivita.co.uk";

function buildServiceSchema(t) {
  const r = REGIONS.UK;
  const price = parseFloat(String(r.prices[t.priceKey]).replace(/,/g, ""));
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": t.name,
    "description": `${t.tagline}. ${t.long.slice(0, 300)}`,
    "serviceType": t.name,
    "url": `${siteUrl}/uk/treatments/${t.id}`,
    "provider": {
      "@type": "LocalBusiness",
      "name": "Vita Privita",
      "url": `${siteUrl}/uk`,
    },
    "areaServed": [
      { "@type": "City", "name": "London" },
      { "@type": "Country", "name": "United Kingdom" },
    ],
    "offers": {
      "@type": "Offer",
      "price": price,
      "priceCurrency": "GBP",
      "availability": "https://schema.org/InStock",
      "url": `${siteUrl}/uk/treatments/${t.id}`,
    },
  };
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const treatment = TREATMENTS.find((t) => t.id === id);

  if (!treatment) {
    return {
      title: "Treatment Not Found",
      description: "The requested treatment could not be found.",
    };
  }

  const title = `${treatment.name} London | Vita Privita UK`;
  const description = `${treatment.tagline}. ${treatment.long.slice(0, 155)}...`;
  const keywords = [
    `${treatment.name.toLowerCase()} London`,
    `${treatment.name.toLowerCase()} UK`,
    "outcall massage London",
    "sensual massage UK",
    "luxury massage London",
    "private spa London",
    ...treatment.benefits.slice(0, 3).map((b) => b.toLowerCase()),
  ].join(", ");

  return {
    title,
    description,
    keywords,
    alternates: { canonical: `${siteUrl}/uk/treatments/${id}` },
    openGraph: {
      title,
      description,
      type: "website",
      url: `${siteUrl}/uk/treatments/${id}`,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function UKTreatmentLayout({ children, params }) {
  const { id } = await params;
  const treatment = TREATMENTS.find((t) => t.id === id);
  const schema = treatment ? buildServiceSchema(treatment) : null;

  return (
    <>
      {children}
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      )}
    </>
  );
}
