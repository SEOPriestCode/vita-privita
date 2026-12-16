import { getServerRegion } from "@/lib/region";
import { buildBreadcrumbSchema, buildTreatmentsListSchema } from "@/lib/seo";
import TreatmentsView from "@/components/TreatmentsView";

export default async function TreatmentsPage() {
  const region = await getServerRegion();
  const breadcrumb = buildBreadcrumbSchema(region, [
    { name: "Home", path: "/" },
    { name: "Treatments", path: "/treatments" },
  ]);
  const itemList = buildTreatmentsListSchema(region);

  return (
    <>
      <TreatmentsView />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(itemList).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
