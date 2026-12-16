import { headers } from "next/headers";

export const SITE_URLS = {
  NG: "https://vitaprivita.com.ng",
  UK: "https://vitaprivita.co.uk",
};

export const DOMAIN_HOSTS = {
  "vitaprivita.com.ng": "NG",
  "www.vitaprivita.com.ng": "NG",
  "vitaprivita.co.uk": "UK",
  "www.vitaprivita.co.uk": "UK",
};

export function resolveRegionFromHost(host = "") {
  const cleanHost = host.split(":")[0].toLowerCase();
  if (DOMAIN_HOSTS[cleanHost]) return DOMAIN_HOSTS[cleanHost];
  if (cleanHost.includes("co.uk")) return "UK";
  if (cleanHost.includes("com.ng")) return "NG";
  return null;
}

export async function getServerRegion() {
  const envRegion = process.env.SITE_REGION?.toUpperCase();
  if (envRegion === "NG" || envRegion === "UK") {
    return envRegion;
  }

  const h = await headers();
  const proxyRegion = h.get("x-vp-region");
  if (proxyRegion === "NG" || proxyRegion === "UK") {
    return proxyRegion;
  }

  const host = h.get("x-forwarded-host") || h.get("host") || "";
  return resolveRegionFromHost(host) || "NG";
}

export async function getServerPreviewPrefix() {
  const h = await headers();
  return h.get("x-vp-preview-prefix") || "";
}
