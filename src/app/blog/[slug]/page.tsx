import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd, encodeJsonLd } from "@/src/components/seo/json-ld";
import {
  getBlogCoverImageSrc,
  getBlogPostBySlug,
  getPublishedBlogPosts,
} from "@/src/lib/blog-service";
import { renderBlogContentHtml } from "@/src/lib/blog-content";
import BlogPostHero from "@/src/components/sections/blog/blog-post-hero";
import BlogPostSidebar from "@/src/components/sections/blog/blog-post-sidebar";
import BlogRelatedPosts from "@/src/components/sections/blog/blog-related-posts";
import CTAPilot from "@/src/components/sections/home/cta-pilot";
import { blogPostingJsonLd, faqPageJsonLd } from "@/src/lib/schema";
import { getBlogSeoEnhancement } from "@/src/data/blog-seo-enhancements";
import { buildArticleMetadata } from "@/src/lib/seo-metadata";
import { absoluteUrl } from "@/src/lib/site-url";
import BlogServiceCta from "@/src/components/sections/blog/blog-service-cta";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getPublishedBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return {};

  const coverSrc = getBlogCoverImageSrc(post);
  const ogImageUrl = coverSrc.startsWith("http") ? coverSrc : absoluteUrl(coverSrc);

  return buildArticleMetadata({
    title: post.metaTitle,
    description: post.metaDescription,
    path: `/blog/${post.slug}`,
    publishedTime: post.date,
    modifiedTime: post.updatedAt ?? post.date,
    ogImageUrl,
    tags: post.tags,
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) notFound();

  const allPosts = await getPublishedBlogPosts();
  const wordCount = post.content.split(/\s+/).filter(Boolean).length;
  const coverSrc = getBlogCoverImageSrc(post);
  const coverAbsolute = coverSrc.startsWith("http") ? coverSrc : absoluteUrl(coverSrc);
  const html = renderBlogContentHtml(post.content, post.contentFormat);
  const seo = getBlogSeoEnhancement(post.slug);
  const quickAnswerHtml = seo?.quickAnswer
    ? renderBlogContentHtml(seo.quickAnswer, "markdown")
    : null;
  const extraHtml = seo?.extraSections
    ? renderBlogContentHtml(seo.extraSections, "markdown")
    : null;
  const faqs = seo?.faqs ?? [];

  const jsonLd = blogPostingJsonLd({
    title: post.title,
    excerpt: post.excerpt,
    slug: post.slug,
    datePublished: post.date,
    dateModified: post.updatedAt ?? post.date,
    wordCount,
    category: post.category,
    tags: post.tags,
    coverImageAbsoluteUrl: coverAbsolute,
  });

  return (
    <>
      <JsonLd encoded={encodeJsonLd(jsonLd)} />
      {faqs.length > 0 ? (
        <JsonLd
          encoded={encodeJsonLd(faqPageJsonLd(
            faqs.map((f) => ({
              "@type": "Question" as const,
              name: f.question,
              acceptedAnswer: { "@type": "Answer" as const, text: f.answer },
            })),
          ))}
        />
      ) : null}

      <BlogPostHero
        category={post.category}
        readTime={post.readTime}
        title={post.title}
        excerpt={post.excerpt}
        date={post.date}
        updatedAt={post.updatedAt}
      />

      <article className="px-4 py-12 sm:px-6 md:py-16">
        <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-10 lg:grid-cols-[7fr_3fr] lg:gap-12 lg:items-start">
          <div className="min-w-0">
            <div className="relative mb-8 aspect-[21/9] w-full overflow-hidden rounded-xl border border-slate-200/90 bg-slate-100 shadow-sm">
              <Image
                src={coverSrc}
                alt={post.coverImageAlt?.trim() || post.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 770px"
                className="object-cover"
              />
            </div>

            <div
              className="prose prose-sm max-w-none text-slate-700 prose-p:text-sm prose-p:leading-relaxed prose-headings:font-light prose-headings:text-[var(--color-deepSpace)] prose-h2:text-lg prose-h2:md:text-xl prose-h3:text-base prose-h3:md:text-lg prose-li:text-sm prose-strong:font-medium prose-a:text-[var(--color-electricBlue)] prose-a:no-underline hover:prose-a:underline prose-code:text-[var(--color-surfaceBlue)] prose-code:bg-gray-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-[0.8125rem] prose-code:before:content-none prose-code:after:content-none prose-pre:bg-gray-50 prose-pre:text-sm prose-table:block prose-table:overflow-x-auto prose-table:text-sm prose-th:text-left prose-td:align-top"
            >
              {quickAnswerHtml ? (
                <div
                  className="not-prose mb-8 rounded-xl border border-[var(--color-electricBlue)]/30 bg-[#f5f7fb] p-5 text-sm leading-relaxed text-slate-700 [&_a]:text-[var(--color-electricBlue)] [&_strong]:font-medium [&_strong]:text-[var(--color-deepSpace)]"
                  dangerouslySetInnerHTML={{ __html: quickAnswerHtml }}
                />
              ) : null}
              <div dangerouslySetInnerHTML={{ __html: html }} />
              {extraHtml ? <div dangerouslySetInnerHTML={{ __html: extraHtml }} /> : null}
              {faqs.length > 0 ? (
                <section>
                  <h2>Frequently asked questions</h2>
                  {faqs.map((f) => (
                    <div key={f.question}>
                      <h3>{f.question}</h3>
                      <p>{f.answer}</p>
                    </div>
                  ))}
                </section>
              ) : null}
            </div>

            <BlogServiceCta category={post.category} />

            <BlogRelatedPosts current={post} posts={allPosts} />

            {post.slug === "ai-integration-enterprise-software-practical-guide" ? (
              <p className="mt-8 text-sm leading-relaxed text-slate-700">
                When the use case is clear, the next step is our{" "}
                <Link
                  href="/services/ai-integration-services"
                  className="font-medium text-[var(--color-electricBlue)] hover:underline"
                >
                  AI integration services
                </Link>
                .
              </p>
            ) : null}

            <div className="mt-10 border-t border-gray-200 pt-8">
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                Tags
              </p>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-[var(--color-neutralGray)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <BlogPostSidebar currentSlug={post.slug} posts={allPosts} />
        </div>
      </article>

      <CTAPilot />
    </>
  );
}
