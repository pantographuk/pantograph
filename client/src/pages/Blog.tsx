import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { BlogLayout } from "@/components/blog/BlogLayout";
import { blogPosts, formatBlogDate } from "@/lib/blog";

export default function Blog(): JSX.Element {
  return (
    <BlogLayout>
      <main className="px-4 pb-12 pt-32">
        <div className="mx-auto max-w-3xl space-y-8">
          <section className="space-y-3">
            <p className="font-dm-mono text-sm uppercase tracking-[0.2em] text-[#1F512A]/65">
              Pantograph journal
            </p>
            <h1 className="text-4xl font-bold leading-tight sm:text-6xl">Notes from the journey.</h1>
            <p className="max-w-2xl text-base leading-relaxed text-[#1F512A]/85 sm:text-lg">
              Stories, updates and ideas from the people and projects moving Pantograph forward.
            </p>
          </section>

          <section aria-label="Blog posts" className="space-y-4">
            <h2 className="text-2xl font-bold">Latest posts</h2>
            {blogPosts.length ? (
              blogPosts.map((post) => (
                <article key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group block rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-[#1F512A]"
                  >
                    <Card className="border-[#1F512A]/20 bg-[#EBEBEB] shadow-lg transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#1F512A]/40 group-hover:shadow-xl">
                      <CardContent className="space-y-3 p-5 sm:p-7">
                        <time dateTime={post.date} className="font-dm-mono text-xs text-[#1F512A]/65">
                          {formatBlogDate(post.date)}
                        </time>
                        <h3 className="text-2xl font-bold leading-snug group-hover:underline group-hover:underline-offset-4 sm:text-3xl">
                          {post.title}
                        </h3>
                        {post.description && (
                          <p className="text-sm leading-relaxed text-[#1F512A]/80 sm:text-base">
                            {post.description}
                          </p>
                        )}
                      </CardContent>
                    </Card>
                  </Link>
                </article>
              ))
            ) : (
              <Card className="border-[#1F512A]/20 bg-[#EBEBEB]">
                <CardContent className="p-8 text-center text-sm text-[#1F512A]/75">
                  No posts have been published yet.
                </CardContent>
              </Card>
            )}
          </section>
        </div>
      </main>
    </BlogLayout>
  );
}
