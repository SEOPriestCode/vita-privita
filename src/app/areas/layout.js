import { getServerRegion } from "@/lib/region";
import { buildPageMetadata, buildBreadcrumbSchema } from "@/lib/seo";

export async function generateMetadata() {
  const region = await getServerRegion();
  const isUK = region === "UK";

  return buildPageMetadata({
    region,
    path: "/areas",
    title: isUK
      ? "London Areas We Serve | Mayfair, Knightsbridge, Chelsea & Canary Wharf"
      : "Luxury Lagos Areas | Banana Island, Ikoyi, VI, Lekki, Ajah, Ikeja & Magodo",
    description: isUK
      ? "Discreet outcall & hotel massage across London's premier postcodes — Mayfair, Knightsbridge, Belgravia, Marylebone, Chelsea, Kensington, Notting Hill, Canary Wharf & City of London."
      : "Same-day & late-night Detty December outcall massage across every luxury Lagos area: Banana Island, Old Ikoyi, Parkview, VI, Oniru, Eko Atlantic, Lekki Phase 1, Pinnock Beach, VGC, Ajah, Ikeja GRA & Magodo.",
    keywords: isUK
      ? [
          "outcall massage London areas",
          "massage Mayfair W1",
          "massage Knightsbridge SW1",
          "massage Belgravia",
          "massage Marylebone",
          "massage Chelsea SW3",
          "massage Kensington W8",
          "massage Notting Hill",
          "massage Canary Wharf E14",
          "massage City of London",
        ]
      : [
          "luxury massage Lagos areas",
          "Detty December outcall massage Lagos",
          "massage Banana Island",
          "massage Old Ikoyi",
          "massage Parkview Estate",
          "massage Osborne Foreshore",
          "massage Victoria Island VI",
          "massage Oniru Estate",
          "massage Eko Atlantic",
          "massage Lekki Phase 1",
          "massage Pinnock Beach Estate",
          "massage Nicon Town",
          "massage Osapa London",
          "massage Chevron Lekki",
          "massage VGC",
          "massage Ajah",
          "massage Ikeja GRA",
          "massage Magodo Phase 1",
          "massage Magodo Phase 2",
          "massage Ogudu GRA",
          "shortlet massage Lagos",
          "Christmas NYE massage Lagos",
        ],
    image: "/images/hero_1.png",
  });
}

export default async function AreasLayout({ children }) {
  const region = await getServerRegion();
  const breadcrumb = buildBreadcrumbSchema(region, [
    { name: "Home", path: "/" },
    { name: "Areas", path: "/areas" },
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
