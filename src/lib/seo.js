import { SITE_URLS } from "@/lib/region";
import { REGIONS } from "@/data/constants";
import * as ngContent from "@/data/ng/content";
import * as ukContent from "@/data/uk/content";

const SHARED_SOCIALS = [
  "https://www.instagram.com/massagelondonnigeria/",
  "https://x.com/vitaprivitadc",
];

export const REGION_SEO = {
  NG: {
    siteName: "Vita Privita",
    locale: "en_NG",
    defaultTitle:
      "Vita Privita | Luxury Detty December Outcall Massage in Banana Island, Ikoyi, VI, Lekki, Ajah, Ikeja & Magodo",
    defaultDescription:
      "Book same-day & late-night Detty December outcall massage across Banana Island, Old Ikoyi, Parkview, Victoria Island (VI), Oniru, Eko Atlantic, Lekki Phase 1, VGC, Ajah, Ikeja GRA & Magodo. Discreet home, short-let & 5-star hotel Yoni, Nuru, Tantric, Lingam, Couples & Four-Hand massages.",
    keywords: [
      "massage",
      "massage near me",
      "massage in Lagos",
      "full body massage Lagos",
      "body massage Lagos",
      "mobile massage Lagos",
      "massage parlour Lagos",
      "Detty December massage Lagos",
      "Detty December 2026 Lagos",
      "clubs in Lagos",
      "best clubs in Lagos",
      "nightclubs in Lagos",
      "clubs in Victoria Island",
      "clubs in Lekki",
      "Lagos nightlife",
      "Lagos nightlife December",
      "beach clubs in Lagos",
      "after club massage Lagos",
      "post party massage Lagos",
      "book massage Lagos December",
      "same day massage Lagos",
      "late night massage Lagos",
      "24 hour outcall massage Lagos",
      "Christmas massage Lagos",
      "Boxing Day massage Lagos",
      "New Year massage Lagos",
      "NYE Lagos massage",
      "December in Lagos",
      "Lagos December events",
      "IJGB massage Lagos",
      "outcall massage Lagos",
      "VIP massage Lagos",
      "luxury massage Lagos",
      "discreet massage Lagos",
      "home service massage Lagos",
      "hotel massage Lagos",
      "shortlet massage Lekki",
      "Airbnb massage Victoria Island",
      "massage Banana Island",
      "massage Ikoyi",
      "massage Old Ikoyi",
      "massage Parkview Estate",
      "massage Osborne Foreshore",
      "massage Victoria Island",
      "massage VI",
      "massage Oniru",
      "massage Eko Atlantic",
      "massage Lekki",
      "massage Lekki Phase 1",
      "massage Pinnock Beach Estate",
      "massage Nicon Town",
      "massage Osapa London",
      "massage Chevron",
      "massage VGC",
      "massage Ajah",
      "massage Sangotedo",
      "massage Ikeja",
      "massage Ikeja GRA",
      "massage Magodo",
      "massage Magodo Phase 1",
      "massage Magodo Phase 2",
      "massage Omole",
      "massage Ogudu GRA",
      "massage Maryland",
      "massage Festac",
      "massage Lagos Island",
      "Yoni massage Lagos",
      "Nuru massage Lagos",
      "Tantric massage Lagos",
      "Lingam massage Lagos",
      "Couples massage Lagos",
      "Four-Hand massage Lagos",
      "Vita Privita",
    ],
    ogImage: "/images/hero_1.png",
    ogAlt:
      "Vita Privita - Luxury Detty December Outcall Massage in Banana Island, Ikoyi, VI, Lekki, Ajah, Ikeja & Magodo",
  },
  UK: {
    siteName: "Vita Privita UK",
    locale: "en_GB",
    defaultTitle:
      "Vita Privita UK | Luxury Outcall Massage in Mayfair, Knightsbridge, Chelsea & Canary Wharf, London",
    defaultDescription:
      "Discreet 5-star outcall & hotel massage across London — Mayfair, Knightsbridge, Chelsea, Kensington, Marylebone, Notting Hill & Canary Wharf. Yoni, Nuru, Tantric, Lingam, Couples & Four-Hand massages.",
    keywords: [
      "massage",
      "massage near me London",
      "full body massage London",
      "body massage London",
      "outcall massage London",
      "mobile massage London",
      "hotel massage London",
      "in-room massage London",
      "home massage London",
      "massage Mayfair",
      "massage Knightsbridge",
      "massage Belgravia",
      "massage Marylebone",
      "massage Chelsea",
      "massage Kensington",
      "massage South Kensington",
      "massage Notting Hill",
      "massage Canary Wharf",
      "massage City of London",
      "massage Shoreditch",
      "massage Soho",
      "massage Fitzrovia",
      "massage Hampstead",
      "late night massage London",
      "discreet massage London",
      "luxury sensual massage London",
      "Yoni massage London",
      "Nuru massage London",
      "Tantric massage London",
      "Lingam massage London",
      "Couples massage London",
      "Four-Hand massage London",
      "Christmas massage London",
      "NYE massage London",
      "Detty December London",
      "outcall massage UK",
      "Vita Privita UK",
    ],
    ogImage: "/images/hero_1.png",
    ogAlt:
      "Vita Privita UK - Luxury Outcall & Hotel Massage in Mayfair, Knightsbridge, Chelsea & London",
  },
};

export function buildPageMetadata({
  region,
  path = "/",
  title,
  description,
  keywords,
  image,
  type = "website",
  publishedTime,
  alternatesRegions = ["NG", "UK"],
  canonicalRegion,
}) {
  const targetRegion = canonicalRegion || region;
  const baseUrl = SITE_URLS[targetRegion];
  const normalizedPath = path === "/" ? "" : path;
  const canonicalUrl = `${baseUrl}${normalizedPath}`;
  const seo = REGION_SEO[region];
  const finalTitle = title || seo.defaultTitle;
  const finalDescription = description || seo.defaultDescription;
  const ogImagePath = image || seo.ogImage;
  const ogImageUrl = ogImagePath.startsWith("http")
    ? ogImagePath
    : `${SITE_URLS[region]}${ogImagePath}`;

  const languages = {};
  if (alternatesRegions.includes("NG")) {
    languages["en-NG"] = `${SITE_URLS.NG}${normalizedPath}`;
  }
  if (alternatesRegions.includes("UK")) {
    languages["en-GB"] = `${SITE_URLS.UK}${normalizedPath}`;
  }
  if (alternatesRegions.includes("NG") && alternatesRegions.includes("UK")) {
    languages["x-default"] = `${SITE_URLS.NG}${normalizedPath}`;
  }

  const finalKeywords = keywords || seo.keywords;

  return {
    title: title ? `${finalTitle} | ${seo.siteName}` : seo.defaultTitle,
    description: finalDescription,
    ...(finalKeywords ? { keywords: finalKeywords } : {}),
    alternates: {
      canonical: canonicalUrl,
      ...(Object.keys(languages).length > 1 ? { languages } : {}),
    },
    openGraph: {
      title: title ? `${finalTitle} | ${seo.siteName}` : seo.defaultTitle,
      description: finalDescription,
      url: canonicalUrl,
      siteName: seo.siteName,
      locale: seo.locale,
      type,
      ...(publishedTime ? { publishedTime } : {}),
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title || seo.ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: title ? `${finalTitle} | ${seo.siteName}` : seo.defaultTitle,
      description: finalDescription,
      images: [ogImageUrl],
    },
  };
}

export function buildLocalBusinessSchema(region) {
  const siteUrl = SITE_URLS[region];
  const r = REGIONS[region];

  if (region === "UK") {
    return {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": `${siteUrl}/#business`,
      name: "Vita Privita UK",
      description:
        "Premium outcall massage services offering Yoni, Nuru, Tantric, Lingam, Couples, and Four-Hand massages in London and across the UK. Professional, discreet, and confidential.",
      url: siteUrl,
      image: `${siteUrl}/images/hero_1.png`,
      telephone: "+447395759863",
      email: r.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "London",
        addressCountry: "GB",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "51.5074",
        longitude: "-0.1278",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
          opens: "10:00",
          closes: "22:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Friday", "Saturday"],
          opens: "10:00",
          closes: "23:59",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Sunday",
          opens: "12:00",
          closes: "20:00",
        },
      ],
      priceRange: "£££",
      serviceType: [
        "Yoni Massage",
        "Nuru Massage",
        "Tantric Massage",
        "Lingam Massage",
        "Couples Massage",
        "Four-Hand Massage",
        "Outcall Massage",
        "Home Massage",
        "Hotel Massage",
      ],
      areaServed: [
        { "@type": "City", name: "London" },
        { "@type": "Place", name: "Mayfair" },
        { "@type": "Place", name: "Knightsbridge" },
        { "@type": "Place", name: "Belgravia" },
        { "@type": "Place", name: "Marylebone" },
        { "@type": "Place", name: "Soho" },
        { "@type": "Place", name: "Fitzrovia" },
        { "@type": "Place", name: "Chelsea" },
        { "@type": "Place", name: "Kensington" },
        { "@type": "Place", name: "South Kensington" },
        { "@type": "Place", name: "Notting Hill" },
        { "@type": "Place", name: "Hampstead" },
        { "@type": "Place", name: "Canary Wharf" },
        { "@type": "Place", name: "Shoreditch" },
        { "@type": "Place", name: "City of London" },
        { "@type": "Place", name: "Westminster" },
        { "@type": "Country", name: "United Kingdom" },
      ],
      sameAs: SHARED_SOCIALS,
    };
  }

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteUrl}/#business`,
    name: "Vita Privita",
    description:
      "Premium outcall massage services offering Yoni, Nuru, Tantric, Lingam, Couples, and Four-Hand massages in Lagos, Ikeja, and across Nigeria. Professional, discreet, and confidential.",
    url: siteUrl,
    image: `${siteUrl}/images/hero_1.png`,
    telephone: "+2348027275937",
    email: r.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lagos",
      addressRegion: "Lagos State",
      addressCountry: "NG",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "6.5244",
      longitude: "3.3792",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "10:00",
        closes: "22:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Friday", "Saturday"],
        opens: "10:00",
        closes: "23:59",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "12:00",
        closes: "20:00",
      },
    ],
    priceRange: "₦₦₦",
    serviceType: [
      "Yoni Massage",
      "Nuru Massage",
      "Tantric Massage",
      "Lingam Massage",
      "Couples Massage",
      "Four-Hand Massage",
      "Outcall Massage",
      "Home Massage",
      "Hotel Massage",
    ],
    areaServed: [
      { "@type": "City", name: "Lagos" },
      { "@type": "Place", name: "Banana Island" },
      { "@type": "City", name: "Ikoyi" },
      { "@type": "Place", name: "Old Ikoyi" },
      { "@type": "Place", name: "Parkview Estate" },
      { "@type": "Place", name: "Osborne Foreshore" },
      { "@type": "City", name: "Victoria Island" },
      { "@type": "Place", name: "Oniru" },
      { "@type": "Place", name: "Eko Atlantic" },
      { "@type": "City", name: "Lekki" },
      { "@type": "Place", name: "Lekki Phase 1" },
      { "@type": "Place", name: "Pinnock Beach Estate" },
      { "@type": "Place", name: "Nicon Town" },
      { "@type": "Place", name: "Osapa London" },
      { "@type": "Place", name: "Chevron" },
      { "@type": "City", name: "Victoria Garden City" },
      { "@type": "City", name: "Ajah" },
      { "@type": "City", name: "Sangotedo" },
      { "@type": "City", name: "Ikeja" },
      { "@type": "Place", name: "Ikeja GRA" },
      { "@type": "City", name: "Magodo" },
      { "@type": "Place", name: "Magodo Phase 1" },
      { "@type": "Place", name: "Magodo Phase 2" },
      { "@type": "Place", name: "Omole" },
      { "@type": "Place", name: "Ogudu GRA" },
      { "@type": "City", name: "Maryland" },
      { "@type": "City", name: "Festac" },
      { "@type": "City", name: "Yaba" },
      { "@type": "City", name: "Surulere" },
      { "@type": "City", name: "Ikorodu" },
      { "@type": "City", name: "Epe" },
    ],
    sameAs: SHARED_SOCIALS,
  };
}

export function getRegionTreatments(region) {
  return region === "UK" ? ukContent.TREATMENTS : ngContent.TREATMENTS;
}

export function buildServiceSchema(region, treatmentId) {
  const treatments = getRegionTreatments(region);
  const t = treatments.find((item) => item.id === treatmentId);
  if (!t) return null;

  const siteUrl = SITE_URLS[region];
  const price = parseFloat(String(t.price).replace(/,/g, ""));
  const currency = region === "UK" ? "GBP" : "NGN";

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: t.name,
    description: `${t.tagline}. ${t.long.slice(0, 300)}`,
    serviceType: t.name,
    url: `${siteUrl}/treatments/${t.id}`,
    provider: {
      "@type": "LocalBusiness",
      "@id": `${siteUrl}/#business`,
      name: region === "UK" ? "Vita Privita UK" : "Vita Privita",
      url: siteUrl,
    },
    areaServed:
      region === "UK"
        ? [
            { "@type": "City", name: "London" },
            { "@type": "Place", name: "Mayfair" },
            { "@type": "Place", name: "Knightsbridge" },
            { "@type": "Place", name: "Marylebone" },
            { "@type": "Place", name: "Chelsea" },
            { "@type": "Place", name: "Kensington" },
            { "@type": "Place", name: "Canary Wharf" },
            { "@type": "Country", name: "United Kingdom" },
          ]
        : [
            { "@type": "City", name: "Lagos" },
            { "@type": "Place", name: "Banana Island" },
            { "@type": "City", name: "Ikoyi" },
            { "@type": "Place", name: "Parkview Estate" },
            { "@type": "City", name: "Victoria Island" },
            { "@type": "Place", name: "Oniru" },
            { "@type": "Place", name: "Eko Atlantic" },
            { "@type": "City", name: "Lekki" },
            { "@type": "Place", name: "Lekki Phase 1" },
            { "@type": "City", name: "Victoria Garden City" },
            { "@type": "City", name: "Ajah" },
            { "@type": "City", name: "Ikeja" },
            { "@type": "Place", name: "Ikeja GRA" },
            { "@type": "City", name: "Magodo" },
            { "@type": "Country", name: "Nigeria" },
          ],
    offers: {
      "@type": "Offer",
      price,
      priceCurrency: currency,
      availability: "https://schema.org/InStock",
      url: `${siteUrl}/treatments/${t.id}`,
    },
  };
}

export function buildBreadcrumbSchema(region, items) {
  const siteUrl = SITE_URLS[region];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteUrl}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function buildTreatmentsListSchema(region) {
  const siteUrl = SITE_URLS[region];
  const treatments = getRegionTreatments(region);
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name:
      region === "UK"
        ? "Vita Privita UK Outcall Massage Treatments"
        : "Vita Privita Lagos Outcall Massage Treatments",
    itemListElement: treatments.map((t, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: t.name,
      url: `${siteUrl}/treatments/${t.id}`,
    })),
  };
}

export function buildFaqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function buildWebSiteSchema(region) {
  const siteUrl = SITE_URLS[region];
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: region === "UK" ? "Vita Privita UK" : "Vita Privita",
    alternateName:
      region === "UK"
        ? ["Vita Privita London Massage", "Vita Privita Outcall Massage UK"]
        : ["Vita Privita Massage", "Vita Privita Lagos Outcall Massage"],
    publisher: {
      "@id": `${siteUrl}/#business`,
    },
    inLanguage: region === "UK" ? "en-GB" : "en-NG",
  };
}

export const HOME_FAQS = {
  NG: [
    {
      q: "Where in Lagos can I book a massage with Vita Privita this December?",
      a: "We provide discreet home, short-let, and hotel outcall massage across Banana Island, Old Ikoyi, Parkview Estate, Victoria Island (VI), Oniru, Eko Atlantic, Lekki Phase 1, Pinnock Beach Estate, VGC, Ajah, Ikeja GRA, Magodo Phase 1 & 2, Ogudu GRA, Maryland, Surulere, and Yaba.",
    },
    {
      q: "What types of massage do you offer?",
      a: "We offer six signature full-body and sensual massage experiences: Yoni Massage, Nuru Massage, Tantric Massage, Lingam Massage, Couples Treatment, and Four-Hand Treatment — each tailored to your comfort, boundaries, and schedule.",
    },
    {
      q: "Do you offer same-day, late-night, or hotel massage in Lagos?",
      a: "Yes. Same-day and late-evening outcall massage bookings are available seven days a week (until 22:00 Mon–Thu, 00:00 Fri–Sat, and 20:00 Sunday) straight to your private residence, Airbnb short-let, or hotel room.",
    },
    {
      q: "How do I book a Detty December massage session?",
      a: "Message us directly on WhatsApp or call +234 802 727 5937 with your Lagos location, preferred treatment, and time window for instant, confidential confirmation.",
    },
  ],
  UK: [
    {
      q: "Which London areas do you cover for outcall massage?",
      a: "We offer discreet mobile outcall massage to private homes and five-star hotels across Mayfair, Knightsbridge, Belgravia, Marylebone, Soho, Chelsea, Kensington, Notting Hill, Hampstead, Canary Wharf, the City of London, and Shoreditch.",
    },
    {
      q: "What massage treatments can I book in London?",
      a: "You can book Yoni Massage, Nuru Massage, Tantric Massage, Lingam Massage, Couples Treatment, and Four-Hand Treatment, delivered in-room with warm aromatic oils and fresh linens.",
    },
    {
      q: "Are late-evening and weekend outcall appointments available?",
      a: "Yes. We operate until 22:00 Monday–Thursday, midnight on Friday and Saturday, and 20:00 on Sundays across Central, West, North, and East London.",
    },
  ],
};
