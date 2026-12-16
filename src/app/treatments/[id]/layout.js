import { notFound } from "next/navigation";
import { TREATMENTS } from "@/data/constants";
import { getServerRegion } from "@/lib/region";
import {
  buildPageMetadata,
  buildServiceSchema,
  buildBreadcrumbSchema,
  getRegionTreatments,
} from "@/lib/seo";

const TREATMENT_IMAGES = {
  yoni: "/images/hero2.jpg",
  nuru: "/images/03.jpg",
  tantric: "/images/04.jpg",
  lingam: "/images/05.jpg",
  couples: "/images/hero_2.png",
  fourhand: "/images/06.jpg",
};

export function generateStaticParams() {
  return TREATMENTS.map((t) => ({ id: t.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const region = await getServerRegion();
  const treatments = getRegionTreatments(region);
  const treatment = treatments.find((t) => t.id === id);

  if (!treatment) {
    return {
      title: "Treatment Not Found",
      description: "The requested treatment could not be found.",
      robots: { index: false, follow: false },
    };
  }

  const cityLabel = region === "UK" ? "London" : "Lagos";
  const rawDesc = `${treatment.tagline}. ${treatment.long}`;
  const description =
    rawDesc.length > 158 ? `${rawDesc.slice(0, 155).trimEnd()}...` : rawDesc;

  const locationKeywords =
    region === "UK"
      ? [
          `${treatment.name} London`,
          `${treatment.name} Mayfair`,
          `${treatment.name} Knightsbridge`,
          `${treatment.name} Chelsea`,
          `${treatment.name} Kensington`,
          `${treatment.name} Canary Wharf`,
          `${treatment.name} UK`,
          "outcall massage London",
          "mobile massage London",
          "hotel massage London",
        ]
      : [
          `${treatment.name} Lagos`,
          `${treatment.name} Lekki`,
          `${treatment.name} Victoria Island`,
          `${treatment.name} Ikoyi`,
          `${treatment.name} Ajah`,
          `${treatment.name} Ikeja`,
          `${treatment.name} Magodo`,
          "Detty December massage Lagos",
          "outcall massage Lagos",
        ];

  return buildPageMetadata({
    region,
    path: `/treatments/${id}`,
    title: `${treatment.name} in ${cityLabel}`,
    description,
    keywords: [
      treatment.name,
      ...locationKeywords,
      ...treatment.benefits.slice(0, 3),
    ],
    image: TREATMENT_IMAGES[id] || "/images/hero_1.png",
  });
}

export default async function TreatmentLayout({ children, params }) {
  const { id } = await params;
  const region = await getServerRegion();
  const treatments = getRegionTreatments(region);
  const treatment = treatments.find((t) => t.id === id);

  if (!treatment) {
    notFound();
  }

  const schema = buildServiceSchema(region, id);
  const breadcrumb = buildBreadcrumbSchema(region, [
    { name: "Home", path: "/" },
    { name: "Treatments", path: "/treatments" },
    { name: treatment.name, path: `/treatments/${id}` },
  ]);

  return (
    <>
      {children}
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
