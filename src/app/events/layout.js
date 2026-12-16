import { getServerRegion } from "@/lib/region";
import { buildPageMetadata, buildBreadcrumbSchema } from "@/lib/seo";

export async function generateMetadata() {
  const region = await getServerRegion();
  const isUK = region === "UK";

  return buildPageMetadata({
    region,
    path: "/events",
    title: "Exclusive Events",
    description: isUK
      ? "Private events, retreats and workshops by Vita Privita UK — exclusive sensual wellness experiences in London. Invitation-only gatherings."
      : "Private events, retreats and workshops by Vita Privita — exclusive sensual wellness experiences in Lagos and across Nigeria. Invitation-only gatherings.",
    image: "/images/hero_2.png",
  });
}

export default async function EventsLayout({ children }) {
  const region = await getServerRegion();
  const breadcrumb = buildBreadcrumbSchema(region, [
    { name: "Home", path: "/" },
    { name: "Events", path: "/events" },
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
