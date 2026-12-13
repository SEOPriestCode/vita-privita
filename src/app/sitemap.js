import { headers } from "next/headers";
import { BLOG_POSTS } from "@/data/blog";

export const dynamic = "force-dynamic";

const NG_ROUTES = [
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
  { path: "/privacy", priority: 0.3, freq: "yearly" },
  { path: "/terms", priority: 0.3, freq: "yearly" },
  { path: "/blog", priority: 0.8, freq: "weekly" },
];

const UK_ROUTES = [
  { path: "/uk", priority: 0.9, freq: "daily" },
  { path: "/uk/about", priority: 0.7, freq: "monthly" },
  { path: "/uk/treatments", priority: 0.8, freq: "weekly" },
  { path: "/uk/treatments/couples", priority: 0.7, freq: "weekly" },
  { path: "/uk/treatments/yoni", priority: 0.7, freq: "weekly" },
  { path: "/uk/treatments/nuru", priority: 0.7, freq: "weekly" },
  { path: "/uk/treatments/tantric", priority: 0.7, freq: "weekly" },
  { path: "/uk/treatments/lingam", priority: 0.7, freq: "weekly" },
  { path: "/uk/treatments/fourhand", priority: 0.7, freq: "weekly" },
  { path: "/uk/therapists", priority: 0.6, freq: "monthly" },
  { path: "/uk/events", priority: 0.6, freq: "weekly" },
  { path: "/uk/gallery", priority: 0.5, freq: "monthly" },
  { path: "/uk/contact", priority: 0.7, freq: "monthly" },
  { path: "/uk/privacy", priority: 0.3, freq: "yearly" },
  { path: "/uk/terms", priority: 0.3, freq: "yearly" },
  { path: "/uk/blog", priority: 0.7, freq: "weekly" },
];

const BLOG_PRIORITY = {
  "massage-lekki-vi-ikoyi-ikeja-guide": 0.8,
  "detty-december-lagos-events-guide": 0.8,
};

export default async function sitemap() {
  const h = await headers();
  const host = h.get("host") || "vitaprivita.com.ng";
  const isUK = host.includes("co.uk");
  const isNG = host.includes("com.ng");
  const base = `https://${host}`;
  const now = new Date();
  const routes = [];

  if (isUK) {
    for (const r of UK_ROUTES) {
      routes.push({ url: `${base}${r.path}`, lastModified: now, changeFrequency: r.freq, priority: r.priority });
    }
    for (const post of BLOG_POSTS) {
      routes.push({
        url: `${base}/uk/blog/${post.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: BLOG_PRIORITY[post.slug] || 0.7,
      });
    }
  } else if (isNG) {
    for (const r of NG_ROUTES) {
      routes.push({ url: `${base}${r.path}`, lastModified: now, changeFrequency: r.freq, priority: r.priority });
    }
    for (const post of BLOG_POSTS) {
      routes.push({
        url: `${base}/blog/${post.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: BLOG_PRIORITY[post.slug] || 0.7,
      });
    }
  } else {
    for (const r of NG_ROUTES) {
      routes.push({ url: `https://vitaprivita.com.ng${r.path}`, lastModified: now, changeFrequency: r.freq, priority: r.priority });
    }
    for (const r of UK_ROUTES) {
      routes.push({ url: `https://vitaprivita.co.uk${r.path}`, lastModified: now, changeFrequency: r.freq, priority: r.priority });
    }
    for (const post of BLOG_POSTS) {
      routes.push({ url: `https://vitaprivita.com.ng/blog/${post.slug}`, lastModified: now, changeFrequency: "monthly", priority: BLOG_PRIORITY[post.slug] || 0.7 });
      routes.push({ url: `https://vitaprivita.co.uk/uk/blog/${post.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.6 });
    }
  }

  return routes;
}
