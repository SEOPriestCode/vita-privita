import { getServerRegion } from "@/lib/region";
import { HOME_FAQS, buildFaqSchema } from "@/lib/seo";
import HomeView from "@/components/HomeView";

export default async function HomePage() {
  const region = await getServerRegion();
  const faqs = HOME_FAQS[region] || HOME_FAQS.NG;
  const faqSchema = buildFaqSchema(faqs);

  return (
    <>
      <HomeView faqs={faqs} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
