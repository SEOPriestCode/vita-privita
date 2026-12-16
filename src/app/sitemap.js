import { getPostsForRegion } from "@/data/blog";
import { getServerRegion, SITE_URLS } from "@/lib/region";

export const dynamic = "force-dynamic";

const STATIC_LAST_MODIFIED = new Date("2026-12-16T00:00:00Z");

const ROUTES = [
  { path: "", priority: 1, freq: "daily" },
  { path: "/about", priority: 0.8, freq: "monthly" },
  { path: "/treatments", priority: 0.9, freq: "weekly" },
  { path: "/treatments/couples", priority: 0.8, freq: "weekly" },
  { path: "/treatments/yoni", priority: 0.8, freq: "weekly" },
  { path: "/treatments/nuru", priority: 0.8, freq: "weekly" },
  { path: "/treatments/tantric", priority: 0.8, freq: "weekly" },
  { path: "/treatments/lingam", priority: 0.8, freq: "weekly" },
  { path: "/treatments/fourhand", priority: 0.8, freq: "weekly" },
  { path: "/therapists", priority: 0.7, freq: "monthly" },
  { path: "/events", priority: 0.7, freq: "weekly" },
  { path: "/gallery", priority: 0.6, freq: "monthly" },
  { path: "/contact", priority: 0.8, freq: "monthly" },
  { path: "/blog", priority: 0.8, freq: "weekly" },
  { path: "/privacy", priority: 0.3, freq: "yearly" },
  { path: "/terms", priority: 0.3, freq: "yearly" },
];

const HIGH_PRIORITY_BLOGS = new Set([
  "detty-december-outcall-lekki-vi-ikoyi-ajah-ikeja-magodo",
  "massage-magodo-ikeja-mainland-guide",
  "detty-december-massage-lagos",
  "massage-lekki-vi-ikoyi-ikeja-guide",
  "detty-december-lagos-events-guide",
  "massage-ajah-maryland-guide",
  "massage-ikeja-gra-guide",
  "hotel-massage-london-mayfair-knightsbridge-guide",
  "massage-canary-wharf-city-shoreditch-london",
  "massage-mayfair-london",
  "massage-chelsea-kensington",
]);

export default async function sitemap() {
  const region = await getServerRegion();
  const baseUrl = SITE_URLS[region];
  const entries = [];

  for (const r of ROUTES) {
    entries.push({
      url: `${baseUrl}${r.path}`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: r.freq,
      priority: r.priority,
      alternates: {
        languages: {
          "en-NG": `${SITE_URLS.NG}${r.path}`,
          "en-GB": `${SITE_URLS.UK}${r.path}`,
        },
      },
    });
  }

  for (const post of getPostsForRegion(region)) {
    const regions = post.regions || ["NG", "UK"];
    const hasBoth = regions.includes("NG") && regions.includes("UK");
    entries.push({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly",
      priority: HIGH_PRIORITY_BLOGS.has(post.slug) ? 0.8 : 0.7,
      ...(hasBoth
        ? {
            alternates: {
              languages: {
                "en-NG": `${SITE_URLS.NG}/blog/${post.slug}`,
                "en-GB": `${SITE_URLS.UK}/blog/${post.slug}`,
              },
            },
          }
        : {}),
    });
  }

  return entries;
}
