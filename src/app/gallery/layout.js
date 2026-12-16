import { getServerRegion } from "@/lib/region";
import { buildPageMetadata, buildBreadcrumbSchema } from "@/lib/seo";

export async function generateMetadata() {
  const region = await getServerRegion();
  const isUK = region === "UK";

  return buildPageMetadata({
    region,
    path: "/gallery",
    title: "Gallery",
    description: isUK
      ? "Browse the Vita Privita UK gallery — a visual showcase of our luxury outcall massage experiences, treatments and events in London."
      : "Browse the Vita Privita gallery — a visual showcase of our luxury outcall massage experiences, treatments and events in Lagos and across Nigeria.",
    image: "/images/hero_1.png",
  });
}

export default async function GalleryLayout({ children }) {
  const region = await getServerRegion();
  const breadcrumb = buildBreadcrumbSchema(region, [
    { name: "Home", path: "/" },
    { name: "Gallery", path: "/gallery" },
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
