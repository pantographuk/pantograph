import fs from "node:fs/promises";
import path from "node:path";

const root = import.meta.dirname ? path.resolve(import.meta.dirname, "..") : process.cwd();
const outputDirectory = path.join(root, "dist", "public");
const blogDirectory = path.join(root, "client", "src", "content", "blog");
const siteUrl = "https://pantograph.uk";
const template = await fs.readFile(path.join(outputDirectory, "index.html"), "utf8");
const escapeHtml = (value) =>
  value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);

function parsePost(source, fileName) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    throw new Error(`Blog post ${fileName} must start with YAML-style frontmatter.`);
  }

  const metadata = Object.fromEntries(
    match[1].split(/\r?\n/).flatMap((line) => {
      const field = line.match(/^([a-zA-Z]+):\s*(.*)$/);
      return field ? [[field[1], field[2].trim().replace(/^["'](.*)["']$/, "$1")]] : [];
    }),
  );
  if (!metadata.title || !metadata.date || !metadata.description) {
    throw new Error(`Blog post ${fileName} must define title, date and description.`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(metadata.date)) {
    throw new Error(`Blog post ${fileName} has an invalid date; use YYYY-MM-DD.`);
  }

  return {
    slug: fileName.replace(/\.md$/, ""),
    title: metadata.title,
    date: metadata.date,
    description: metadata.description,
    content: match[2].trim(),
  };
}

function renderMarkdown(source) {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const blocks = [];
  for (let index = 0; index < lines.length;) {
    const line = lines[index].trim();
    if (!line) {
      index += 1;
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      const level = Math.min(heading[1].length + 1, 4);
      blocks.push(`<h${level}>${escapeHtml(heading[2])}</h${level}>`);
      index += 1;
      continue;
    }

    const listItem = line.match(/^([-*+]|\d+\.)\s+(.+)$/);
    if (listItem) {
      const ordered = /^\d/.test(listItem[1]);
      const items = [];
      while (index < lines.length) {
        const item = lines[index].trim().match(/^([-*+]|\d+\.)\s+(.+)$/);
        if (!item || /^\d/.test(item[1]) !== ordered) break;
        items.push(`<li>${escapeHtml(item[2])}</li>`);
        index += 1;
      }
      const listTag = ordered ? "ol" : "ul";
      blocks.push(`<${listTag}>${items.join("")}</${listTag}>`);
      continue;
    }

    const paragraph = [line];
    index += 1;
    while (index < lines.length && lines[index].trim() &&
      !/^(#{1,6}\s|[-*+]\s|\d+\.\s|>)/.test(lines[index].trim())) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    blocks.push(`<p>${escapeHtml(paragraph.join(" "))}</p>`);
  }
  return blocks.join("\n");
}

function renderPage(page, content, structuredData, type = "article") {
  const title = page.titleTag ?? `pantograph`;
  const canonicalUrl = `${siteUrl}${page.path}`;
  const encodedSchema = JSON.stringify(structuredData).replace(/</g, "\\u003c");
  const metadata = [
    `<meta name="description" content="${escapeHtml(page.description)}">`,
    '<meta name="robots" content="index, follow, max-image-preview:large">',
    `<link rel="canonical" href="${canonicalUrl}">`,
    `<meta property="og:type" content="${type}">`,
    '<meta property="og:site_name" content="pantograph | pantograph.uk | @pantograph_uk">',
    `<meta property="og:title" content="${escapeHtml(title)}">`,
    `<meta property="og:description" content="${page.path === "/" ? "Technology, transport and multimedia, in London." : escapeHtml(page.description)}">`,
    `<meta property="og:url" content="${canonicalUrl}">`,
    `<meta property="og:image" content="${siteUrl}/assets/opengraph.png">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta property="og:image:type" content="image/png">',
    ...(page.date ? [`<meta property="article:published_time" content="${page.date}">`] : []),
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="twitter:site" content="@pantograph_uk">',
    '<meta name="twitter:creator" content="@pantograph_uk">',
    `<meta name="twitter:title" content="${escapeHtml(title)}">`,
    `<meta name="twitter:description" content="${page.path === "/" ? "Technology, transport and multimedia, in London." : escapeHtml(page.description)}">`,
    `<meta name="twitter:image" content="${siteUrl}/assets/opengraph.png">`,
    `<script type="application/ld+json">${encodedSchema}</script>`,
  ].join("\n    ");

  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace("<!-- SEO_METADATA -->", metadata)
    .replace(
      /<div id="root">[\s\S]*?<\/div>/,
      content === undefined ? "$&" : `<div id="root">${content}</div>`,
    );
}

const fileNames = (await fs.readdir(blogDirectory))
  .filter((fileName) => fileName.endsWith(".md"))
  .sort();
const posts = (await Promise.all(fileNames.map(async (fileName) =>
  parsePost(await fs.readFile(path.join(blogDirectory, fileName), "utf8"), fileName),
))).sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));

const homePage = {
  path: "/",
  titleTag: "pantograph",
  description: "Pantograph is a London multimedia company creating transport games, digital experiences and technology for a more connected world.",
};
await fs.writeFile(
  path.join(outputDirectory, "index.html"),
  renderPage(homePage, undefined, {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Pantograph",
    url: `${siteUrl}/`,
    logo: `${siteUrl}/assets/pantograph-logo.png`,
    description: "A London multimedia company specialising in transport and technology.",
    foundingDate: "2022",
    sameAs: [
      "https://instagram.com/pantograph_uk",
      "https://threads.com/@pantograph_uk",
      "https://youtube.com/@pantograph_uk",
      "https://discord.gg/FvhT8Ncpef",
    ],
  }, "website"),
);

for (const post of posts) {
  post.path = `/blog/${post.slug}/`;
  const article = `<main><nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/blog/">Blog</a></nav><article><header><time datetime="${post.date}">${post.date}</time><h1>${escapeHtml(post.title)}</h1><p>${escapeHtml(post.description)}</p></header>${renderMarkdown(post.content)}</article></main>`;
  const page = renderPage(post, article, {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    mainEntityOfPage: `${siteUrl}${post.path}`,
    author: { "@type": "Organization", name: "Pantograph", url: `${siteUrl}/` },
    publisher: {
      "@type": "Organization",
      name: "Pantograph",
      logo: { "@type": "ImageObject", url: `${siteUrl}/assets/pantograph-logo.png` },
    },
  });
  const postDirectory = path.join(outputDirectory, "blog", post.slug);
  await fs.mkdir(postDirectory, { recursive: true });
  await fs.writeFile(path.join(postDirectory, "index.html"), page);
}

const blogIndex = {
  path: "/blog/",
  title: "Pantograph Blog",
  description: "Transport stories, technology, project updates and company news from Pantograph.",
};
const blogListing = `<main><nav aria-label="Breadcrumb"><a href="/">Home</a> / Blog</nav><header><h1>${escapeHtml(blogIndex.title)}</h1><p>${escapeHtml(blogIndex.description)}</p></header><section aria-label="Blog posts"><h2>Latest posts</h2>${posts.map((post) => `<article><time datetime="${post.date}">${post.date}</time><h2><a href="${post.path}">${escapeHtml(post.title)}</a></h2><p>${escapeHtml(post.description)}</p></article>`).join("\n")}</section></main>`;
const blogIndexDirectory = path.join(outputDirectory, "blog");
await fs.mkdir(blogIndexDirectory, { recursive: true });
await fs.writeFile(
  path.join(blogIndexDirectory, "index.html"),
  renderPage(blogIndex, blogListing, {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: blogIndex.title,
    description: blogIndex.description,
    url: `${siteUrl}${blogIndex.path}`,
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `${siteUrl}${post.path}`,
      datePublished: post.date,
    })),
  }, "website"),
);

const sitemapEntries = [
  `<url><loc>${siteUrl}/</loc></url>`,
  `<url><loc>${siteUrl}${blogIndex.path}</loc></url>`,
  ...posts.map((post) =>
    `<url><loc>${siteUrl}${post.path}</loc><lastmod>${post.date}</lastmod></url>`,
  ),
].join("\n  ");
await fs.writeFile(
  path.join(outputDirectory, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  ${sitemapEntries}\n</urlset>\n`,
);
