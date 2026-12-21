import React from "react";

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const pattern = /(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`|\*([^*]+)\*)/g;
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    if (match[2] && match[3]) {
      let safeHref: string | null = null;
      try {
        const url = new URL(match[3], window.location.origin);
        if (["http:", "https:", "mailto:"].includes(url.protocol)) {
          safeHref = match[3];
        }
      } catch {
        safeHref = null;
      }

      nodes.push(
        safeHref ? (
          <a
            key={`${keyPrefix}-${key++}`}
            href={safeHref}
            target={safeHref.startsWith("mailto:") ? undefined : "_blank"}
            rel={safeHref.startsWith("mailto:") ? undefined : "noopener noreferrer"}
            className="underline underline-offset-2 hover:text-[#163B20]"
          >
            {match[2]}
          </a>
        ) : (
          match[2]
        ),
      );
    } else if (match[4]) {
      nodes.push(<strong key={`${keyPrefix}-${key++}`}>{match[4]}</strong>);
    } else if (match[5]) {
      nodes.push(
        <code key={`${keyPrefix}-${key++}`} className="rounded bg-[#1F512A]/10 px-1.5 py-0.5 font-dm-mono text-[0.9em]">
          {match[5]}
        </code>,
      );
    } else if (match[6]) {
      nodes.push(<em key={`${keyPrefix}-${key++}`}>{match[6]}</em>);
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

export function MarkdownContent({ source }: { source: string }): JSX.Element {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const blocks: React.ReactNode[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index].trim();
    if (!line) {
      index += 1;
      continue;
    }

    const fence = line.match(/^```(\w*)$/);
    if (fence) {
      const codeLines: string[] = [];
      index += 1;
      while (index < lines.length && !lines[index].trim().startsWith("```")) {
        codeLines.push(lines[index]);
        index += 1;
      }
      index += 1;
      blocks.push(
        <pre key={blocks.length} className="overflow-x-auto rounded-xl bg-[#1F512A] p-4 text-sm text-[#F0ECE8]">
          <code className="font-dm-mono">{codeLines.join("\n")}</code>
        </pre>,
      );
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      const level = heading[1].length;
      const className = level <= 2 ? "text-xl font-bold" : "text-lg font-semibold";
      const content = renderInline(heading[2], `heading-${blocks.length}`);
      const key = blocks.length;
      blocks.push(
        level === 1 ? <h2 key={key} className={className}>{content}</h2> :
        level === 2 ? <h3 key={key} className={className}>{content}</h3> :
        <h4 key={key} className={className}>{content}</h4>,
      );
      index += 1;
      continue;
    }

    if (/^(-{3,}|\*{3,}|_{3,})$/.test(line)) {
      blocks.push(<hr key={blocks.length} className="border-[#1F512A]/20" />);
      index += 1;
      continue;
    }

    const listMatch = line.match(/^([-*+]|\d+\.)\s+(.+)$/);
    if (listMatch) {
      const ordered = /^\d/.test(listMatch[1]);
      const items: string[] = [];
      while (index < lines.length) {
        const item = lines[index].trim().match(/^([-*+]|\d+\.)\s+(.+)$/);
        if (!item || /^\d/.test(item[1]) !== ordered) break;
        items.push(item[2]);
        index += 1;
      }
      const List = ordered ? "ol" : "ul";
      blocks.push(
        <List key={blocks.length} className={`${ordered ? "list-decimal" : "list-disc"} space-y-1 pl-6`}>
          {items.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(item, `list-${blocks.length}-${itemIndex}`)}</li>
          ))}
        </List>,
      );
      continue;
    }

    if (line.startsWith(">")) {
      const quote: string[] = [];
      while (index < lines.length && lines[index].trim().startsWith(">")) {
        quote.push(lines[index].trim().replace(/^>\s?/, ""));
        index += 1;
      }
      blocks.push(
        <blockquote key={blocks.length} className="border-l-2 border-[#1F512A]/30 pl-4 italic">
          {quote.map((text, quoteIndex) => (
            <p key={quoteIndex}>{renderInline(text, `quote-${blocks.length}-${quoteIndex}`)}</p>
          ))}
        </blockquote>,
      );
      continue;
    }

    const paragraph = [line];
    index += 1;
    while (
      index < lines.length &&
      lines[index].trim() &&
      !/^(#{1,6}\s|```|[-*+]\s|\d+\.\s|>)/.test(lines[index].trim())
    ) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    blocks.push(
      <p key={blocks.length}>
        {renderInline(paragraph.join(" "), `paragraph-${blocks.length}`)}
      </p>,
    );
  }

  return <div className="space-y-4 leading-relaxed">{blocks}</div>;
}
