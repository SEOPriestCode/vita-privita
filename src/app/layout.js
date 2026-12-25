import { RegionProvider } from "@/context/RegionContext";
import { ThemeProvider } from "@/context/ThemeContext";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import RegionSelector from "@/components/RegionSelector";
import ChatWidget from "@/components/ChatWidget";
import {
  getServerRegion,
  getServerPreviewPrefix,
  SITE_URLS,
} from "@/lib/region";
import {
  REGION_SEO,
  buildPageMetadata,
  buildLocalBusinessSchema,
  buildWebSiteSchema,
} from "@/lib/seo";
import "./globals.css";

export async function generateMetadata() {
  const region = await getServerRegion();
  const seo = REGION_SEO[region];
  const baseMeta = buildPageMetadata({ region, path: "/" });

  return {
    ...baseMeta,
    metadataBase: new URL(SITE_URLS[region]),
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
    category: "Health & Beauty",
    ...(process.env.GOOGLE_SITE_VERIFICATION
      ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
      : {}),
  };
}

export default async function RootLayout({ children }) {
  const region = await getServerRegion();
  const previewPrefix = await getServerPreviewPrefix();
  const jsonLd = buildLocalBusinessSchema(region);
  const websiteLd = buildWebSiteSchema(region);
  const defaultTheme = region === "UK" ? "light" : "dark";

  return (
    <html lang={region === "UK" ? "en-GB" : "en-NG"} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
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
                    t = window.location.pathname.indexOf('/uk') === 0 ? 'light' : '${defaultTheme}';
                  }
                  if (t === 'light') {
                    document.documentElement.classList.add('light');
                  } else {
                    document.documentElement.classList.remove('light');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="antialiased font-light text-white bg-black">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteLd).replace(/</g, "\\u003c"),
          }}
        />
        <ThemeProvider>
          <RegionProvider
            initialRegion={region}
            initialPreviewPrefix={previewPrefix}
          >
            <RegionSelector />
            <Nav />
            <div className="pt-[72px]">
              <main className="min-h-screen">{children}</main>
            </div>
            <Footer />
            <ChatWidget />
          </RegionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
