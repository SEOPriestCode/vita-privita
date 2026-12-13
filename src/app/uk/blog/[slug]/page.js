import { getPostBySlug, BLOG_POSTS } from "@/data/blog";

const siteUrl = "https://vitaprivita.co.uk";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: "Post Not Found" };
  }

  const title = `${post.title} | Vita Privita UK Blog`;
  const description = post.excerpt.slice(0, 155);

  return {
    title,
    description,
    keywords: post.keywords,
    alternates: { canonical: `${siteUrl}/uk/blog/${slug}` },
    openGraph: {
      title,
      description,
      type: "article",
      url: `${siteUrl}/uk/blog/${slug}`,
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

export { default } from "../../../blog/[slug]/page";
