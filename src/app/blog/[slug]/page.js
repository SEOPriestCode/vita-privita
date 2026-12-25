import Image from "next/image";
import RegionAwareLink from "@/components/RegionAwareLink";
import { notFound } from "next/navigation";
import { BLOG_POSTS, getPostBySlug, getPostsForRegion } from "@/data/blog";
import { getServerRegion, SITE_URLS } from "@/lib/region";
import { buildPageMetadata, buildBreadcrumbSchema } from "@/lib/seo";
import ScrollReveal from "@/components/ScrollReveal";
import CtaBanner from "@/components/CtaBanner";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found",
      robots: { index: false, follow: false },
    };
  }

  const region = await getServerRegion();
  const allowedRegions = post.regions || ["NG", "UK"];
  const canonicalRegion = allowedRegions.includes(region)
    ? region
    : allowedRegions[0];

  return buildPageMetadata({
    region,
    path: `/blog/${slug}`,
    title: post.title,
    description: post.excerpt.slice(0, 155),
    keywords: post.keywords,
    image: post.image,
    type: "article",
    publishedTime: post.date,
    alternatesRegions: allowedRegions,
    canonicalRegion,
  });
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  const region = await getServerRegion();
  const allowedRegions = post.regions || ["NG", "UK"];
  const targetRegion = allowedRegions.includes(region)
    ? region
    : allowedRegions[0];
  const siteUrl = SITE_URLS[targetRegion];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: `${siteUrl}${post.image}`,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Organization",
      "@id": `${siteUrl}/#business`,
      name: targetRegion === "UK" ? "Vita Privita UK" : "Vita Privita",
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${siteUrl}/#business`,
      name: targetRegion === "UK" ? "Vita Privita UK" : "Vita Privita",
      url: siteUrl,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteUrl}/blog/${slug}`,
    },
  };

  const breadcrumbSchema = buildBreadcrumbSchema(region, [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${slug}` },
  ]);

  const relatedPosts = getPostsForRegion(region)
    .filter((p) => p.slug !== slug)
    .slice(0, 3);

  return (
    <div className="page-fade">
      <article>
        <section className="page-banner h-[55vh] min-h-[450px] bg-deep flex items-end px-6 md:px-12 pb-12 relative overflow-hidden border-b border-border-purple">
          <div className="absolute inset-0 z-0">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover opacity-45"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/40 to-transparent img-overlay" />
          </div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_60%,rgba(168,85,247,0.08)_0%,transparent_60%)]" />
          <ScrollReveal direction="down">
            <div className="flex items-center gap-3 text-[0.65rem] tracking-[0.2em] uppercase text-muted mb-4 relative z-10">
              <RegionAwareLink
                href="/blog"
                className="text-purple hover:text-white transition-colors"
              >
                Blog
              </RegionAwareLink>
              <span className="text-purple-dim">/</span>
              <span>{post.category}</span>
              <span className="text-purple-dim">•</span>
              <span>{post.date}</span>
              <span className="text-purple-dim">•</span>
              <span>{post.readTime}</span>
            </div>
            <h1 className="font-serif text-[clamp(2rem,5vw,4rem)] font-light leading-tight relative z-10 text-white max-w-[900px]">
              {post.title}
            </h1>
          </ScrollReveal>
        </section>

        <section className="py-16 px-6 md:px-12 max-w-[800px] mx-auto">
          <ScrollReveal>
            <p className="font-serif text-xl text-purple-light italic leading-relaxed mb-12 border-l-2 border-purple pl-6">
              {post.excerpt}
            </p>
          </ScrollReveal>

          {post.content.map((block, i) => (
            <ScrollReveal key={i} delay={i * 0.05}>
              {block.h2 && (
                <h2 className="font-serif text-2xl text-white mt-12 mb-6">
                  {block.h2}
                </h2>
              )}
              {block.p &&
                block.p.map((para, j) => (
                  <p
                    key={j}
                    className="text-[0.95rem] text-muted leading-[1.9] mb-6"
                  >
                    {para}
                  </p>
                ))}
              {block.list && (
                <ul className="list-none flex flex-col gap-3 mb-8">
                  {block.list.map((item, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-3 text-[0.9rem] text-muted"
                    >
                      <span className="text-purple mt-1">✦</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </ScrollReveal>
          ))}

          {post.treatmentId && (
            <ScrollReveal>
              <div className="mt-16 p-8 bg-card border border-border-purple rounded-2xl text-center">
                <p className="text-[0.8rem] text-muted mb-4">
                  Ready to experience this treatment?
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <RegionAwareLink
                    href={`/treatments/${post.treatmentId}`}
                    className="inline-block font-sans text-[0.7rem] tracking-[0.2em] uppercase bg-purple text-black px-8 py-3.5 no-underline rounded-full hover:bg-purple-light transition-colors"
                  >
                    Book{" "}
                    {post.treatmentId.charAt(0).toUpperCase() +
                      post.treatmentId.slice(1)}{" "}
                    Massage
                  </RegionAwareLink>
                  <RegionAwareLink
                    href="/areas"
                    className="inline-block font-sans text-[0.7rem] tracking-[0.2em] uppercase border border-border-purple text-white px-8 py-3.5 no-underline rounded-full hover:border-purple hover:text-purple transition-colors"
                  >
                    Explore Outcall Areas
                  </RegionAwareLink>
                </div>
              </div>
            </ScrollReveal>
          )}

          {relatedPosts.length > 0 && (
            <div className="mt-16 pt-12 border-t border-border-purple">
              <div className="section-label">Continue Reading</div>
              <h2 className="font-serif text-2xl text-white mb-6">
                Related <em>Guides</em>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {relatedPosts.map((rel) => (
                  <RegionAwareLink
                    key={rel.slug}
                    href={`/blog/${rel.slug}`}
                    className="p-5 rounded-2xl bg-surface border border-border-purple no-underline hover:border-purple transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[0.6rem] tracking-[0.2em] uppercase text-purple block mb-2">
                        {rel.category}
                      </span>
                      <h3 className="font-serif text-lg text-white leading-snug mb-3">
                        {rel.title}
                      </h3>
                    </div>
                    <span className="text-[0.65rem] tracking-[0.2em] uppercase text-muted">
                      Read Guide →
                    </span>
                  </RegionAwareLink>
                ))}
              </div>
            </div>
          )}
        </section>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />

      <CtaBanner />
    </div>
  );
}
