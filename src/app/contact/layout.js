import { getServerRegion } from "@/lib/region";
import { buildPageMetadata, buildBreadcrumbSchema } from "@/lib/seo";

export async function generateMetadata() {
  const region = await getServerRegion();
  const isUK = region === "UK";

  return buildPageMetadata({
    region,
    path: "/contact",
    title: isUK
      ? "Contact Us | Book Outcall & Hotel Massage in London"
      : "Contact Us | Book Detty December Massage in Lagos",
    description: isUK
      ? "Book your discreet outcall or hotel massage in London — Mayfair, Knightsbridge, Chelsea, Kensington, Marylebone & Canary Wharf. WhatsApp or call Vita Privita UK."
      : "Book your Detty December outcall massage in Ajah, Lekki, Victoria Island (VI), Ikoyi, Ikeja & Magodo. WhatsApp or call Vita Privita for discreet home & hotel sessions.",
    keywords: isUK
      ? [
          "book massage London",
          "book outcall massage Mayfair",
          "book hotel massage Knightsbridge",
          "book massage Chelsea Kensington",
          "book massage Canary Wharf",
          "late night massage London",
          "WhatsApp massage London",
          "Vita Privita UK contact",
        ]
      : [
          "book massage Lagos",
          "Detty December massage booking",
          "book massage Lekki",
          "book massage Victoria Island",
          "book massage Ikoyi",
          "book massage Ajah",
          "book massage Ikeja",
          "book massage Magodo",
          "WhatsApp massage Lagos",
          "outcall massage Nigeria",
        ],
    image: "/images/hero_1.png",
  });
}

export default async function ContactLayout({ children }) {
  const region = await getServerRegion();
  const breadcrumb = buildBreadcrumbSchema(region, [
    { name: "Home", path: "/" },
    { name: "Contact Us", path: "/contact" },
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
