import { getServerRegion } from "@/lib/region";
import { buildPageMetadata, buildBreadcrumbSchema } from "@/lib/seo";

export async function generateMetadata() {
  const region = await getServerRegion();
  const isUK = region === "UK";

  return buildPageMetadata({
    region,
    path: "/therapists",
    title: "Our Therapists",
    description: isUK
      ? "Meet the Vita Privita UK therapists — professional, discreet and highly trained sensual massage practitioners serving London and the UK."
      : "Meet the Vita Privita therapists — professional, discreet and highly trained sensual massage practitioners serving Lagos, Ikeja and across Nigeria.",
    image: "/images/therapists.png",
  });
}

export default async function TherapistsLayout({ children }) {
  const region = await getServerRegion();
  const breadcrumb = buildBreadcrumbSchema(region, [
    { name: "Home", path: "/" },
    { name: "Therapists", path: "/therapists" },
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
