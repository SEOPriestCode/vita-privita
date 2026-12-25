import Image from "next/image";
import RegionAwareLink from "@/components/RegionAwareLink";
import { getPostsForRegion } from "@/data/blog";
import { getServerRegion, SITE_URLS } from "@/lib/region";
import {
  buildPageMetadata,
  buildBreadcrumbSchema,
} from "@/lib/seo";
import ScrollReveal from "@/components/ScrollReveal";
import CtaBanner from "@/components/CtaBanner";

const POSTS_PER_PAGE = 6;

function parsePage(searchParams) {
  const raw = Number(searchParams?.page);
  if (!Number.isFinite(raw) || raw < 1) return 1;
  return Math.floor(raw);
}

export async function generateMetadata({ searchParams }) {
  const sp = await searchParams;
  const region = await getServerRegion();
  const isUK = region === "UK";
  const allPosts = getPostsForRegion(region);
  const totalPages = Math.max(1, Math.ceil(allPosts.length / POSTS_PER_PAGE));
  const requestedPage = parsePage(sp);
  const currentPage = Math.min(requestedPage, totalPages);

  const pageSuffix = currentPage > 1 ? ` — Page ${currentPage}` : "";
  const path = currentPage > 1 ? `/blog?page=${currentPage}` : "/blog";
  const ukMaxPages = Math.max(
    1,
    Math.ceil(getPostsForRegion("UK").length / POSTS_PER_PAGE)
  );
  const ngMaxPages = Math.max(
    1,
    Math.ceil(getPostsForRegion("NG").length / POSTS_PER_PAGE)
  );
  const alternatesRegions = [];
  if (currentPage <= ngMaxPages) alternatesRegions.push("NG");
  if (currentPage <= ukMaxPages) alternatesRegions.push("UK");

  return buildPageMetadata({
    region,
    path,
    title: isUK
      ? `Blog | London Outcall Massage & Wellness Guides${pageSuffix}`
      : `Blog | Lagos Detty December & Area Massage Guides${pageSuffix}`,
    description: isUK
      ? "London hotel & outcall massage guides for Mayfair, Knightsbridge, Chelsea, Kensington, Notting Hill & Canary Wharf, plus Yoni, Nuru & Tantric treatment guides."
      : "Detty December wellness guides, Lagos nightlife & clubs guides, and local outcall massage guides for Banana Island, Ikoyi, VI, Lekki, Ajah, Ikeja & Magodo.",
    keywords: isUK
      ? [
          "massage blog London",
          "hotel massage Mayfair Knightsbridge",
          "Chelsea Kensington massage guide",
          "Canary Wharf Shoreditch massage",
          "Detty December London wellness",
          "Yoni Nuru Tantric massage UK",
        ]
      : [
          "Detty December Lagos blog",
          "clubs in Lagos nightlife guide",
          "massage Banana Island Ikoyi VI",
          "massage Lekki Ajah Ikeja Magodo",
          "hotel massage Lagos guide",
          "Yoni Nuru Tantric massage Lagos",
        ],
    image: "/images/hero_3.png.jpg",
    alternatesRegions: alternatesRegions.length ? alternatesRegions : [region],
  });
}

export default async function BlogPage({ searchParams }) {
  const sp = await searchParams;
  const region = await getServerRegion();
  const allPosts = getPostsForRegion(region);
  const totalPages = Math.max(1, Math.ceil(allPosts.length / POSTS_PER_PAGE));
  const currentPage = Math.min(parsePage(sp), totalPages);
  const startIdx = (currentPage - 1) * POSTS_PER_PAGE;
  const posts = allPosts.slice(startIdx, startIdx + POSTS_PER_PAGE);

  const locationLabel =
    region === "UK" ? "London and the UK" : "Lagos and Nigeria";
  const siteUrl = SITE_URLS[region];

  const pageHref = (pageNum) =>
    pageNum <= 1 ? "/blog" : `/blog?page=${pageNum}`;
  const prevUrl =
    currentPage > 1 ? `${siteUrl}${pageHref(currentPage - 1)}` : null;
  const nextUrl =
    currentPage < totalPages ? `${siteUrl}${pageHref(currentPage + 1)}` : null;

  const breadcrumbSchema = buildBreadcrumbSchema(region, [
    { name: "Home", path: "/" },
    {
      name: currentPage > 1 ? `Blog (Page ${currentPage})` : "Blog",
      path: pageHref(currentPage),
    },
  ]);

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name:
      region === "UK"
        ? `Vita Privita UK Wellness & London Guides${currentPage > 1 ? ` - Page ${currentPage}` : ""}`
        : `Vita Privita Lagos Outcall & Detty December Guides${currentPage > 1 ? ` - Page ${currentPage}` : ""}`,
    url: `${siteUrl}${pageHref(currentPage)}`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: posts.map((post, idx) => ({
        "@type": "ListItem",
        position: startIdx + idx + 1,
        name: post.title,
        url: `${siteUrl}/blog/${post.slug}`,
      })),
    },
  };

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="page-fade">
      {prevUrl && <link rel="prev" href={prevUrl} />}
      {nextUrl && <link rel="next" href={nextUrl} />}

      <section className="page-banner h-[50vh] min-h-[400px] bg-deep flex items-end px-6 md:px-12 pb-12 relative overflow-hidden border-b border-border-purple">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero_3.png.jpg"
            alt="Vita Privita Wellness Journal"
            fill
            priority
            className="object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/40 to-transparent img-overlay" />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_60%,rgba(168,85,247,0.08)_0%,transparent_60%)]" />
        <ScrollReveal direction="down">
          <div className="section-label">
            Wellness Journal
            {totalPages > 1 ? ` — Page ${currentPage} of ${totalPages}` : ""}
          </div>
          <h1 className="font-serif text-[clamp(2.5rem,6vw,5.5rem)] font-light leading-none relative z-10 text-white">
            The <em>Blog</em>
          </h1>
          <p className="text-muted text-[0.9rem] mt-4 max-w-[560px] relative z-10">
            Guides on our signature treatments, sensual wellness, and luxury
            outcall experiences in {locationLabel}.
          </p>
        </ScrollReveal>
      </section>

      <section className="py-24 px-6 md:px-12 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <ScrollReveal key={post.slug} delay={idx * 0.08} className="h-full">
              <RegionAwareLink
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col bg-card border border-border-purple rounded-2xl overflow-hidden no-underline transition-all duration-300 hover:border-purple hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute top-4 left-4 text-[0.6rem] tracking-[0.2em] uppercase bg-purple/90 text-black px-3 py-1 rounded-full font-medium">
                    {post.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3 text-[0.65rem] text-muted tracking-[0.15em] uppercase mb-3">
                    <span>{post.date}</span>
                    <span className="text-purple-dim">•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="font-serif text-xl text-white leading-snug mb-3 group-hover:text-purple transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-[0.8rem] text-muted leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                  <span className="inline-block mt-auto pt-4 text-[0.65rem] tracking-[0.2em] uppercase text-purple group-hover:text-white transition-colors">
                    Read More →
                  </span>
                </div>
              </RegionAwareLink>
            </ScrollReveal>
          ))}
        </div>

        {totalPages > 1 && (
          <nav
            aria-label="Blog pagination"
            className="mt-16 flex items-center justify-center gap-3 flex-wrap"
          >
            {currentPage > 1 ? (
              <RegionAwareLink
                href={pageHref(currentPage - 1)}
                rel="prev"
                className="px-5 py-2.5 rounded-full border border-border-purple bg-card text-[0.7rem] tracking-[0.18em] uppercase text-white no-underline hover:border-purple hover:text-purple transition-colors"
              >
                ← Prev
              </RegionAwareLink>
            ) : (
              <span className="px-5 py-2.5 rounded-full border border-border-purple/40 text-[0.7rem] tracking-[0.18em] uppercase text-muted/40">
                ← Prev
              </span>
            )}

            {pages.map((pNum) =>
              pNum === currentPage ? (
                <span
                  key={pNum}
                  aria-current="page"
                  className="w-10 h-10 rounded-full bg-purple text-black flex items-center justify-center text-xs font-medium"
                >
                  {pNum}
                </span>
              ) : (
                <RegionAwareLink
                  key={pNum}
                  href={pageHref(pNum)}
                  className="w-10 h-10 rounded-full border border-border-purple bg-card text-white flex items-center justify-center text-xs no-underline hover:border-purple hover:text-purple transition-colors"
                >
                  {pNum}
                </RegionAwareLink>
              )
            )}

            {currentPage < totalPages ? (
              <RegionAwareLink
                href={pageHref(currentPage + 1)}
                rel="next"
                className="px-5 py-2.5 rounded-full border border-border-purple bg-card text-[0.7rem] tracking-[0.18em] uppercase text-white no-underline hover:border-purple hover:text-purple transition-colors"
              >
                Next →
              </RegionAwareLink>
            ) : (
              <span className="px-5 py-2.5 rounded-full border border-border-purple/40 text-[0.7rem] tracking-[0.18em] uppercase text-muted/40">
                Next →
              </span>
            )}
          </nav>
        )}
      </section>

      <CtaBanner />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionSchema).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
