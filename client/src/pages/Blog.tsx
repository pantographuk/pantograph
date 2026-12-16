import { useMemo, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MarkdownContent } from "@/lib/markdown";

type BlogPost = {
  slug: string;
  title: string;
  date: string;
  category: string;
  tags: string[];
  excerpt: string;
  content: string;
};

const markdownFiles = import.meta.glob<string>("../content/blog/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
});

function parsePost(path: string, source: string): BlogPost {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    throw new Error(`Blog post ${path} must start with YAML-style frontmatter.`);
  }

  const metadata: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const field = line.match(/^([a-zA-Z]+):\s*(.*)$/);
    if (field) {
      metadata[field[1]] = field[2].trim().replace(/^["'](.*)["']$/, "$1");
    }
  }

  if (!metadata.title || !metadata.date) {
    throw new Error(`Blog post ${path} must define title and date in its frontmatter.`);
  }
  const parsedDate = new Date(`${metadata.date}T00:00:00`);
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(metadata.date) ||
    Number.isNaN(parsedDate.getTime()) ||
    parsedDate.toISOString().slice(0, 10) !== metadata.date
  ) {
    throw new Error(`Blog post ${path} has an invalid date; use YYYY-MM-DD.`);
  }

  const slug = path.split("/").pop()?.replace(/\.md$/, "") ?? path;
  const tags = (metadata.tags ?? "")
    .replace(/^\[(.*)\]$/, "$1")
    .split(",")
    .map((tag) => tag.trim().replace(/^["'](.*)["']$/, "$1"))
    .filter(Boolean);

  return {
    slug,
    title: metadata.title,
    date: metadata.date,
    category: metadata.category ?? "Updates",
    tags,
    excerpt: metadata.excerpt ?? "",
    content: match[2].trim(),
  };
}

const posts = Object.entries(markdownFiles)
  .map(([path, content]) => parsePost(path, content))
  .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));

const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(`${date}T00:00:00`),
  );

export default function Blog(): JSX.Element {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [tag, setTag] = useState("all");
  const [year, setYear] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const categories = useMemo(() => Array.from(new Set(posts.map((post) => post.category))).sort(), []);
  const tags = useMemo(() => Array.from(new Set(posts.flatMap((post) => post.tags))).sort(), []);
  const years = useMemo(() => Array.from(new Set(posts.map((post) => post.date.slice(0, 4)))).sort().reverse(), []);

  const filteredPosts = posts.filter((post) => {
    const searchText = `${post.title} ${post.excerpt} ${post.category} ${post.tags.join(" ")} ${post.content}`.toLowerCase();
    return (
      (!query || searchText.includes(query.toLowerCase())) &&
      (category === "all" || post.category === category) &&
      (tag === "all" || post.tags.includes(tag)) &&
      (year === "all" || post.date.startsWith(year)) &&
      (!dateFrom || post.date >= dateFrom) &&
      (!dateTo || post.date <= dateTo)
    );
  });

  const resetFilters = () => {
    setQuery("");
    setCategory("all");
    setTag("all");
    setYear("all");
    setDateFrom("");
    setDateTo("");
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F2EDE9] font-['DM_Sans'] text-[#1F512A]">
      <header className="fixed left-0 right-0 top-0 z-50 px-4 py-4">
        <div className="mx-auto flex max-w-lg items-center justify-between rounded-full border border-[#1F512A]/20 bg-[#EBEBEB]/80 px-4 py-4 backdrop-blur-md">
          <Link href="/" aria-label="Pantograph home">
            <img className="h-7 w-auto max-w-[150px]" alt="Pantograph" src="/assets/pantograph-logo.png" />
          </Link>
          <Link href="/">
            <Button
              variant="ghost"
              size="sm"
              className="rounded-full px-3 text-xs text-[#1F512A]/80 hover:bg-[#1F512A]/10 hover:text-[#1F512A]"
            >
              Home
            </Button>
          </Link>
        </div>
      </header>

      <main className="px-4 pb-12 pt-32">
        <div className="mx-auto max-w-3xl space-y-8">
          <section className="space-y-3">
            <p className="font-dm-mono text-sm uppercase tracking-[0.2em] text-[#1F512A]/65">Pantograph journal</p>
            <h1 className="text-4xl font-bold leading-tight sm:text-6xl">Notes from the journey.</h1>
            <p className="max-w-2xl text-base leading-relaxed text-[#1F512A]/85 sm:text-lg">
              Stories, updates and ideas from the people and projects moving Pantograph forward.
            </p>
          </section>

          <section aria-label="Filter blog posts" className="space-y-4 rounded-3xl border border-[#1F512A]/15 bg-[#EBEBEB]/75 p-4 shadow-lg sm:p-5">
            <label className="block">
              <span className="sr-only">Search posts</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search posts..."
                className="w-full rounded-2xl border border-[#1F512A]/20 bg-[#F2EDE9] px-4 py-3 text-sm text-[#1F512A] outline-none placeholder:text-[#1F512A]/50 focus:border-[#1F512A]/50"
              />
            </label>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <label className="space-y-1 text-xs font-medium text-[#1F512A]/75">
                Category
                <select value={category} onChange={(event) => setCategory(event.target.value)} className="w-full rounded-xl border border-[#1F512A]/20 bg-[#F2EDE9] px-3 py-2.5 text-sm text-[#1F512A]">
                  <option value="all">All categories</option>
                  {categories.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </label>
              <label className="space-y-1 text-xs font-medium text-[#1F512A]/75">
                Tag
                <select value={tag} onChange={(event) => setTag(event.target.value)} className="w-full rounded-xl border border-[#1F512A]/20 bg-[#F2EDE9] px-3 py-2.5 text-sm text-[#1F512A]">
                  <option value="all">All tags</option>
                  {tags.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </label>
              <label className="space-y-1 text-xs font-medium text-[#1F512A]/75">
                Year
                <select value={year} onChange={(event) => setYear(event.target.value)} className="w-full rounded-xl border border-[#1F512A]/20 bg-[#F2EDE9] px-3 py-2.5 text-sm text-[#1F512A]">
                  <option value="all">All years</option>
                  {years.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </label>
              <div className="flex items-end">
                <Button variant="ghost" onClick={resetFilters} className="w-full rounded-xl text-sm text-[#1F512A] hover:bg-[#1F512A]/10">
                  Clear filters
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="space-y-1 text-xs font-medium text-[#1F512A]/75">
                From
                <input type="date" value={dateFrom} max={dateTo || undefined} onChange={(event) => setDateFrom(event.target.value)} className="w-full rounded-xl border border-[#1F512A]/20 bg-[#F2EDE9] px-3 py-2.5 text-sm text-[#1F512A]" />
              </label>
              <label className="space-y-1 text-xs font-medium text-[#1F512A]/75">
                To
                <input type="date" value={dateTo} min={dateFrom || undefined} onChange={(event) => setDateTo(event.target.value)} className="w-full rounded-xl border border-[#1F512A]/20 bg-[#F2EDE9] px-3 py-2.5 text-sm text-[#1F512A]" />
              </label>
            </div>
          </section>

          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-bold">Latest posts</h2>
            <span className="font-dm-mono text-xs text-[#1F512A]/65">
              {filteredPosts.length} {filteredPosts.length === 1 ? "POST" : "POSTS"}
            </span>
          </div>

          {filteredPosts.length ? (
            <div className="space-y-5">
              {filteredPosts.map((post) => (
                <article key={post.slug}>
                  <Card className="overflow-hidden border-[#1F512A]/20 bg-[#EBEBEB] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                    <CardContent className="space-y-5 p-5 sm:p-7">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[#1F512A]/70">
                        <time dateTime={post.date} className="font-dm-mono">{formatDate(post.date)}</time>
                        <span aria-hidden="true">·</span>
                        <span className="rounded-full bg-[#1F512A]/10 px-3 py-1 font-medium text-[#1F512A]">{post.category}</span>
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-2xl font-bold leading-snug sm:text-3xl">{post.title}</h3>
                        {post.excerpt && <p className="text-sm leading-relaxed text-[#1F512A]/80 sm:text-base">{post.excerpt}</p>}
                      </div>
                      {post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {post.tags.map((item) => (
                            <span key={item} className="rounded-full border border-[#1F512A]/20 px-3 py-1 font-dm-mono text-[0.65rem] text-[#1F512A]/75">{item}</span>
                          ))}
                        </div>
                      )}
                      <div className="border-t border-[#1F512A]/15 pt-5 text-sm text-[#1F512A]/90">
                        <MarkdownContent source={post.content} />
                      </div>
                    </CardContent>
                  </Card>
                </article>
              ))}
            </div>
          ) : (
            <Card className="border-[#1F512A]/20 bg-[#EBEBEB]">
              <CardContent className="space-y-3 p-8 text-center">
                <h3 className="text-xl font-bold">No posts found</h3>
                <p className="text-sm text-[#1F512A]/75">Try changing your search or filters.</p>
                <Button onClick={resetFilters} className="rounded-full bg-[#1F512A] text-[#F2EDE9] hover:bg-[#163B20]">Clear filters</Button>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      <footer className="px-4 py-8 text-center">
        <p className="text-sm text-[#1F512A]/70">© Pantograph {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
