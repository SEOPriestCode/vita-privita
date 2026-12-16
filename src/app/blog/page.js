import Image from "next/image";
import RegionAwareLink from "@/components/RegionAwareLink";
import { getPostsForRegion } from "@/data/blog";
import { getServerRegion } from "@/lib/region";
import { buildBreadcrumbSchema } from "@/lib/seo";
import ScrollReveal from "@/components/ScrollReveal";
import CtaBanner from "@/components/CtaBanner";

export default async function BlogPage() {
  const region = await getServerRegion();
  const posts = getPostsForRegion(region);
  const breadcrumbSchema = buildBreadcrumbSchema(region, [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ]);
  const locationLabel =
    region === "UK" ? "London and the UK" : "Lagos and Nigeria";

  return (
    <div className="page-fade">
      <section className="h-[50vh] min-h-[400px] bg-deep flex items-end px-6 md:px-12 pb-12 relative overflow-hidden border-b border-border-purple">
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
          <div className="section-label">Wellness Journal</div>
          <h1 className="font-serif text-[clamp(2.5rem,6vw,5.5rem)] font-light leading-none relative z-10 text-white">
            The <em>Blog</em>
          </h1>
          <p className="text-muted text-[0.9rem] mt-4 max-w-[500px] relative z-10">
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
      </section>

      <CtaBanner />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
