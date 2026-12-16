import { getServerRegion } from "@/lib/region";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const region = await getServerRegion();
  const isUK = region === "UK";

  return buildPageMetadata({
    region,
    path: "/privacy",
    title: "Privacy Policy",
    description: isUK
      ? "Vita Privita UK privacy policy — how we collect, use and protect your personal information under UK GDPR."
      : "Vita Privita privacy policy — how we collect, use and protect your personal information under NDPR and NDPA.",
  });
}

export default function PrivacyLayout({ children }) {
  return children;
}
