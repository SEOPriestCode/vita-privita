import { getServerRegion, SITE_URLS } from "@/lib/region";

export const dynamic = "force-dynamic";

export default async function robots() {
  const region = await getServerRegion();
  const siteUrl = SITE_URLS[region];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
