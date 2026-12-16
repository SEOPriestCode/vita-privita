import { getServerRegion } from "@/lib/region";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const region = await getServerRegion();
  const isUK = region === "UK";

  return buildPageMetadata({
    region,
    path: "/terms",
    title: "Terms of Service",
    description: isUK
      ? "Vita Privita UK terms of service — the terms and conditions governing outcall massage bookings in England and Wales."
      : "Vita Privita terms of service — the terms and conditions governing outcall massage bookings in Nigeria.",
  });
}

export default function TermsLayout({ children }) {
  return children;
}
