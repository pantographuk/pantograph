export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  description: string;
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

  return {
    slug: path.split("/").pop()?.replace(/\.md$/, "") ?? path,
    title: metadata.title,
    date: metadata.date,
    description: metadata.description ?? metadata.excerpt ?? "",
    content: match[2].trim(),
  };
}

export const blogPosts = Object.entries(markdownFiles)
  .map(([path, content]) => parsePost(path, content))
  .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));

export const formatBlogDate = (date: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(`${date}T00:00:00`),
  );
