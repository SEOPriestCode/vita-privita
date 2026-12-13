import { RegionProvider } from "@/context/RegionContext";
import { ThemeProvider } from "@/context/ThemeContext";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import RegionSelector from "@/components/RegionSelector";
import ChatWidget from "@/components/ChatWidget";
import "./globals.css";

const siteUrl = "https://vitaprivita.com.ng";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Vita Privita | Luxury Outcall Massage in Lagos & Ikeja | December Specials",
    template: "%s | Vita Privita"
  },
  description: "Premium outcall massage services in Lagos, Ikeja, and across Nigeria. Professional, discreet, confidential. Yoni, Nuru, Tantric, Lingam, Couples & Four-Hand massages. Book your December session today.",
  keywords: [
    "massage",
    "massage in Lagos",
    "massage in Ikeja",
    "massage in Nigeria",
    "massage Lekki",
    "massage Victoria Island",
    "massage VI",
    "massage Ikoyi",
    "massage Ikeja",
    "massage Ajah",
    "massage Maryland",
    "massage Festac",
    "massage GRA",
    "massage Lagos Island",
    "outcall massage Lagos",
    "home massage Lagos",
    "hotel massage Lagos",
    "December massage",
    "December specials",
    "Detty December",
    "Detty December Lagos",
    "December in Lagos",
    "Lagos December events",
    "New Year Lagos",
    "NYE Lagos",
    "Christmas in Lagos",
    "outcall massage",
    "home massage",
    "hotel massage",
    "luxury massage",
    "discreet massage",
    "confidential massage",
    "Yoni massage",
    "Nuru massage",
    "Tantric massage",
    "Lingam massage",
    "Couples massage",
    "Four-hand massage",
    "sensual massage",
    "erotic massage",
    "bodywork",
    "therapeutic massage",
    "relaxation massage",
    "Vita Privita",
    "Lagos massage",
    "Ikeja massage",
    "Victoria Island massage",
    "Lekki massage",
    "Ajah massage",
    "Yaba massage",
    "Surulere massage"
  ],
  authors: [{ name: "Vita Privita" }],
  creator: "Vita Privita",
  publisher: "Vita Privita",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Vita Privita | Luxury Outcall Massage in Lagos & Ikeja",
    description: "Premium outcall massage services in Lagos, Ikeja, and across Nigeria. Professional, discreet, confidential. Book your December session today.",
    url: siteUrl,
    siteName: "Vita Privita",
    images: [
      {
        url: "/images/hero_1.png",
        width: 1200,
        height: 630,
        alt: "Vita Privita - Luxury Outcall Massage",
      },
    ],
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vita Privita | Luxury Outcall Massage in Lagos & Ikeja",
    description: "Premium outcall massage services in Lagos, Ikeja, and across Nigeria. Professional, discreet, confidential.",
    images: ["/images/hero_1.png"],
  },
  alternates: {
    canonical: siteUrl,
  },
  category: "Health & Beauty",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": siteUrl,
  "name": "Vita Privita",
  "description": "Premium outcall massage services offering Yoni, Nuru, Tantric, Lingam, Couples, and Four-Hand massages in Lagos, Ikeja, and across Nigeria. Professional, discreet, and confidential.",
  "url": siteUrl,
  "telephone": "+2348027275937",
  "email": "vitaprivitanigeria@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Lagos",
    "addressRegion": "Lagos State",
    "addressCountry": "NG"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "6.5244",
    "longitude": "3.3792"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday"],
      "opens": "10:00",
      "closes": "22:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Friday", "Saturday"],
      "opens": "10:00",
      "closes": "00:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Sunday",
      "opens": "12:00",
      "closes": "20:00"
    }
  ],
  "priceRange": "₦₦₦",
  "serviceType": [
    "Yoni Massage",
    "Nuru Massage",
    "Tantric Massage",
    "Lingam Massage",
    "Couples Massage",
    "Four-Hand Massage",
    "Outcall Massage",
    "Home Massage",
    "Hotel Massage"
  ],
  "areaServed": [
    { "@type": "City", "name": "Lagos" },
    { "@type": "City", "name": "Ikeja" },
    { "@type": "City", "name": "Victoria Island" },
    { "@type": "City", "name": "Ikoyi" },
    { "@type": "City", "name": "Lekki" },
    { "@type": "City", "name": "Ajah" },
    { "@type": "City", "name": "Sangotedo" },
    { "@type": "City", "name": "Victoria Garden City" },
    { "@type": "City", "name": "Banana Island" },
    { "@type": "City", "name": "Maryland" },
    { "@type": "City", "name": "Festac" },
    { "@type": "City", "name": "Yaba" },
    { "@type": "City", "name": "Surulere" },
    { "@type": "City", "name": "Ikorodu" },
    { "@type": "City", "name": "Epe" }
  ],
  "sameAs": [
    "https://www.instagram.com/vitaprivita",
    "https://www.facebook.com/vitaprivita",
    "https://twitter.com/vitaprivita"
  ]
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('vp_theme');
                  var t;
                  if (saved === 'light' || saved === 'dark') {
                    t = saved;
                  } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
                    t = 'light';
                  } else {
                    t = window.location.pathname.indexOf('/uk') === 0 ? 'light' : 'dark';
                  }
                  if (t === 'light') {
                    document.documentElement.classList.add('light');
                  } else {
                    document.documentElement.classList.remove('light');
                  }
                } catch (e) {}
              })();
            `
          }}
        />
      </head>
      <body className="antialiased font-light text-white bg-black">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          <RegionProvider>
            <RegionSelector />
            <Nav />
            <div className="pt-[72px]">
              <main className="min-h-screen">
                {children}
              </main>
            </div>
            <Footer />
            <ChatWidget />
          </RegionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
