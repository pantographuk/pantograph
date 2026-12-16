import { Link, useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { BlogLayout } from "@/components/blog/BlogLayout";
import { MarkdownContent } from "@/lib/markdown";
import { blogPosts, formatBlogDate } from "@/lib/blog";

export default function BlogPost(): JSX.Element {
  const [match, params] = useRoute("/blog/:slug");
  const post = match ? blogPosts.find((item) => item.slug === params.slug) : undefined;

  return (
    <BlogLayout>
      <main className="px-4 pb-12 pt-32">
        <article className="mx-auto max-w-3xl space-y-8">
          <Button
            asChild
            variant="ghost"
            className="rounded-full text-[#1F512A] hover:bg-[#1F512A]/10"
          >
            <Link href="/blog">All posts</Link>
          </Button>

          {post ? (
            <>
              <header className="space-y-4">
                <time dateTime={post.date} className="font-dm-mono text-sm text-[#1F512A]/65">
                  {formatBlogDate(post.date)}
                </time>
                <h1 className="text-4xl font-bold leading-tight sm:text-6xl">{post.title}</h1>
                {post.description && (
                  <p className="text-base leading-relaxed text-[#1F512A]/80 sm:text-lg">
                    {post.description}
                  </p>
                )}
              </header>
              <div className="rounded-3xl border border-[#1F512A]/20 bg-[#EBEBEB] p-5 text-[#1F512A]/90 shadow-lg sm:p-8">
                <MarkdownContent source={post.content} />
              </div>
            </>
          ) : (
            <section className="space-y-3">
              <h1 className="text-3xl font-bold">Post not found</h1>
              <p className="text-[#1F512A]/80">This post may have been moved or removed.</p>
            </section>
          )}
        </article>
      </main>
    </BlogLayout>
  );
}
