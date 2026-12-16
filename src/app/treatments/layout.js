import { getServerRegion } from "@/lib/region";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const region = await getServerRegion();
  const isUK = region === "UK";

  return buildPageMetadata({
    region,
    path: "/treatments",
    title: isUK
      ? "Our Treatments | Outcall Massage in Mayfair, Knightsbridge, Chelsea & London"
      : "Our Treatments | Outcall Massage in Lekki, VI, Ikoyi, Ajah, Ikeja & Magodo",
    description: isUK
      ? "Explore Vita Privita UK's outcall treatments — Yoni, Nuru, Tantric, Lingam, Couples and Four-Hand massages across Mayfair, Knightsbridge, Chelsea, Kensington, Marylebone & Canary Wharf."
      : "Explore Vita Privita's Detty December outcall treatments — Yoni, Nuru, Tantric, Lingam, Couples and Four-Hand massages across Lekki, VI, Ikoyi, Ajah, Ikeja & Magodo, Lagos.",
    keywords: isUK
      ? [
          "massage treatments London",
          "Yoni massage London",
          "Nuru massage London",
          "Tantric massage London",
          "Lingam massage London",
          "Couples massage London",
          "Four-Hand massage London",
          "outcall massage Mayfair",
          "hotel massage Knightsbridge",
          "mobile massage Chelsea",
          "massage Kensington",
          "massage Canary Wharf",
          "massage Marylebone",
          "discreet massage UK",
        ]
      : [
          "massage treatments Lagos",
          "Yoni massage Lagos",
          "Nuru massage Lagos",
          "Tantric massage Lagos",
          "Lingam massage Lagos",
          "Couples massage Lagos",
          "Four-Hand massage Lagos",
          "massage Lekki",
          "massage Victoria Island",
          "massage VI",
          "massage Ikoyi",
          "massage Ajah",
          "massage Ikeja",
          "massage Magodo",
          "Detty December massage",
          "home massage Lagos",
          "hotel massage Lagos",
        ],
    image: "/images/hero_1.png",
  });
}

export default function TreatmentsLayout({ children }) {
  return children;
}
