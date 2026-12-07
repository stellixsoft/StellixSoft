import Link from "next/link";
import type { BlogPostView } from "@/src/lib/blog-service";

/**
 * "Related articles" block inside every post. The sidebar only lists the three newest
 * posts, so older posts were linked from little more than their category page. Picking
 * neighbours by category and shared tags gives every post several contextual internal
 * links, which helps Google crawl and value them.
 */
export function pickRelatedPosts(
  current: Pick<BlogPostView, "slug" | "category" | "tags">,
  posts: BlogPostView[],
  limit = 4,
): BlogPostView[] {
  const tags = new Set(current.tags.map((t) => t.toLowerCase()));
  return posts
    .filter((p) => p.slug !== current.slug)
    .map((p) => {
      const shared = p.tags.filter((t) => tags.has(t.toLowerCase())).length;
      const score = (p.category === current.category ? 3 : 0) + shared;
      return { post: p, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || b.post.date.localeCompare(a.post.date))
    .slice(0, limit)
    .map((x) => x.post);
}

export default function BlogRelatedPosts({
  current,
  posts,
}: {
  current: Pick<BlogPostView, "slug" | "category" | "tags">;
  posts: BlogPostView[];
}) {
  const related = pickRelatedPosts(current, posts);
  if (related.length === 0) return null;

  return (
    <section aria-labelledby="related-posts-heading" className="mt-10 border-t border-gray-200 pt-8">
      <h2
        id="related-posts-heading"
        className="mb-4 text-lg font-light tracking-tight text-[var(--color-deepSpace)]"
      >
        Related articles
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2">
        {related.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/blog/${p.slug}`}
              className="group block h-full rounded-lg border border-slate-200/90 bg-white p-4 transition-colors hover:border-slate-300"
            >
              <span className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                {p.category}
              </span>
              <span className="mt-1 block text-sm font-medium text-[var(--color-deepSpace)] group-hover:text-[var(--color-electricBlue)]">
                {p.title}
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-slate-600 line-clamp-2">
                {p.excerpt}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
