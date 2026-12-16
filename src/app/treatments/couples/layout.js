import { getServerRegion } from "@/lib/region";
import { buildPageMetadata, buildBreadcrumbSchema } from "@/lib/seo";

export async function generateMetadata() {
  const region = await getServerRegion();
  const isUK = region === "UK";

  return buildPageMetadata({
    region,
    path: "/treatments/couples",
    title: isUK
      ? "Couples Treatments | Couples Massage in Mayfair, Chelsea & London"
      : "Couples Treatments | Shared Sensual Experience",
    description: isUK
      ? "Luxury couples massage in London — synchronised outcall sessions for two at your Mayfair, Knightsbridge, Chelsea, Kensington, or Canary Wharf hotel or residence."
      : "Couples massage treatments in Lagos and across Nigeria — shared sensual journeys designed for two. Discreet, professional, unforgettable.",
    keywords: isUK
      ? [
          "couples massage London",
          "couples massage Mayfair",
          "couples massage Knightsbridge",
          "couples massage Chelsea",
          "couples massage Kensington",
          "romantic hotel massage London",
          "shared sensual massage UK",
        ]
      : [
          "couples massage Lagos",
          "couples massage Lekki",
          "couples massage Victoria Island",
          "couples massage Ikoyi",
          "couples massage Ikeja",
          "couples massage Magodo",
          "couples massage Ajah",
          "Detty December couples massage",
        ],
    image: "/images/hero_1.png",
  });
}

export default async function CouplesLayout({ children }) {
  const region = await getServerRegion();
  const breadcrumb = buildBreadcrumbSchema(region, [
    { name: "Home", path: "/" },
    { name: "Treatments", path: "/treatments" },
    { name: "Couples Treatments", path: "/treatments/couples" },
  ]);

  return (
    <>
      {children}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
