import { getServerRegion } from "@/lib/region";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const region = await getServerRegion();
  const isUK = region === "UK";

  return buildPageMetadata({
    region,
    path: "/blog",
    title: isUK
      ? "Blog | London Outcall Massage & Wellness Guides"
      : "Blog | Lagos Detty December & Area Massage Guides",
    description: isUK
      ? "London hotel & outcall massage guides for Mayfair, Knightsbridge, Chelsea, Kensington, Notting Hill & Canary Wharf, plus Yoni, Nuru & Tantric treatment guides."
      : "Detty December wellness guides and local outcall massage guides for Ajah, Lekki, Victoria Island (VI), Ikoyi, Ikeja & Magodo in Lagos.",
    keywords: isUK
      ? [
          "massage blog London",
          "hotel massage Mayfair Knightsbridge",
          "massage Chelsea Kensington guide",
          "massage Canary Wharf Shoreditch",
          "Notting Hill massage guide",
          "Detty December London wellness",
          "Yoni Nuru Tantric massage UK",
        ]
      : [
          "Detty December Lagos blog",
          "massage Lekki VI Ikoyi Ikeja guide",
          "massage Ajah Magodo guide",
          "hotel massage Lagos guide",
          "Yoni Nuru Tantric massage guide",
        ],
    image: "/images/hero_3.png.jpg",
  });
}

export default function BlogLayout({ children }) {
  return children;
}
