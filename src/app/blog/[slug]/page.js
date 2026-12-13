import Image from "next/image";
import RegionAwareLink from "@/components/RegionAwareLink";
import { notFound } from "next/navigation";
import { BLOG_POSTS, getPostBySlug } from "@/data/blog";
import ScrollReveal from "@/components/ScrollReveal";
import CtaBanner from "@/components/CtaBanner";

const siteUrl = "https://vitaprivita.com.ng";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: "Post Not Found" };
  }

  const title = `${post.title} | Vita Privita Blog`;
  const description = post.excerpt.slice(0, 155);

  return {
    title,
    description,
    keywords: post.keywords,
    alternates: { canonical: `${siteUrl}/blog/${slug}` },
    openGraph: {
      title,
      description,
      type: "article",
      url: `${siteUrl}/blog/${slug}`,
      publishedTime: post.date,
      images: [{ url: `${siteUrl}${post.image}` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.excerpt,
    "image": `${siteUrl}${post.image}`,
    "datePublished": post.date,
    "author": {
      "@type": "Organization",
      "name": "Vita Privita",
      "url": siteUrl,
    },
    "publisher": {
      "@type": "Organization",
      "name": "Vita Privita",
      "url": siteUrl,
    },
    "mainEntityOfPage": `${siteUrl}/blog/${slug}`,
  };

  return (
    <div className="page-fade">
      <article>
        <section className="h-[55vh] min-h-[450px] bg-deep flex items-end px-6 md:px-12 pb-12 relative overflow-hidden border-b border-border-purple">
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
              <RegionAwareLink href="/blog" className="text-purple hover:text-white transition-colors">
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
                <RegionAwareLink
                  href={`/treatments/${post.treatmentId}`}
                  className="inline-block font-sans text-[0.7rem] tracking-[0.2em] uppercase bg-purple text-black px-8 py-3.5 no-underline rounded-full hover:bg-purple-light transition-colors"
                >
                  Book {post.treatmentId.charAt(0).toUpperCase() + post.treatmentId.slice(1)} Massage
                </RegionAwareLink>
              </div>
            </ScrollReveal>
          )}
        </section>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <CtaBanner />
    </div>
  );
}
