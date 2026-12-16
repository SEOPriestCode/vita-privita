import { getServerRegion } from "@/lib/region";
import { buildPageMetadata, buildBreadcrumbSchema } from "@/lib/seo";

export async function generateMetadata() {
  const region = await getServerRegion();
  const isUK = region === "UK";

  return buildPageMetadata({
    region,
    path: "/about",
    title: "About Us",
    description: isUK
      ? "Learn about Vita Privita UK — London's premier outcall massage service. Discreet, professional, confidential sensual wellness across Mayfair, Chelsea, Kensington and the UK."
      : "Learn about Vita Privita — Lagos' premier outcall massage service. Discreet, professional, confidential sensual wellness across Lagos, Ikeja, VI, Lekki and Nigeria.",
    image: "/images/about.png",
  });
}

export default async function AboutLayout({ children }) {
  const region = await getServerRegion();
  const breadcrumb = buildBreadcrumbSchema(region, [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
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
