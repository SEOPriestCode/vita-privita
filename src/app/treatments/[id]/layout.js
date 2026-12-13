import { TREATMENTS, REGIONS } from "@/data/constants";

const siteUrl = "https://vitaprivita.com.ng";

function buildServiceSchema(t) {
  const r = REGIONS.NG;
  const price = parseFloat(String(r.prices[t.priceKey]).replace(/,/g, ""));
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": t.name,
    "description": `${t.tagline}. ${t.long.slice(0, 300)}`,
    "serviceType": t.name,
    "url": `${siteUrl}/treatments/${t.id}`,
    "provider": {
      "@type": "LocalBusiness",
      "name": "Vita Privita",
      "url": siteUrl,
    },
    "areaServed": [
      { "@type": "City", "name": "Lagos" },
      { "@type": "City", "name": "Ikeja" },
      { "@type": "Country", "name": "Nigeria" },
    ],
    "offers": {
      "@type": "Offer",
      "price": price,
      "priceCurrency": "NGN",
      "availability": "https://schema.org/InStock",
      "url": `${siteUrl}/treatments/${t.id}`,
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

  const title = `${treatment.name} | Vita Privita`;
  const description = `${treatment.tagline}. ${treatment.long.slice(0, 155)}...`;
  const keywords = [
    treatment.name.toLowerCase(),
    treatment.name.toLowerCase().replace(/\s+/g, " "),
    "sensual massage",
    "wellness spa",
    "luxury massage",
    "relaxation therapy",
    "private spa",
    "intimate massage",
    ...treatment.benefits.slice(0, 3).map((b) => b.toLowerCase()),
  ].join(", ");

  return {
    title,
    description,
    keywords,
    openGraph: {
      title,
      description,
      type: "website",
      url: `https://vitaprivita.com.ng/treatments/${id}`,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function TreatmentLayout({ children, params }) {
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
