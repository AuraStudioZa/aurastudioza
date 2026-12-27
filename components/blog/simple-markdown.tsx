import Link from "next/link";
import type { ReactNode } from "react";

function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern =
    /(\*\*\[([^\]]+)\]\(([^)]+)\)\*\*|\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  function pushLink(href: string, label: string, bold: boolean) {
    const isExternal = href.startsWith("http");
    const link = isExternal ? (
      <a key={key++} href={href} rel="noopener noreferrer">
        {label}
      </a>
    ) : (
      <Link key={key++} href={href}>
        {label}
      </Link>
    );
    nodes.push(bold ? <strong key={key++}>{link}</strong> : link);
  }

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    if (match[2] && match[3]) {
      pushLink(match[3], match[2], true);
    } else if (match[4] && match[5]) {
      pushLink(match[5], match[4], false);
    } else if (match[6]) {
      nodes.push(<strong key={key++}>{match[6]}</strong>);
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function isTableSeparator(line: string): boolean {
  return /^\|?[\s:|-]+\|[\s:|-]*$/.test(line.trim());
}

type SimpleMarkdownProps = {
  source: string;
};

export function SimpleMarkdown({ source }: SimpleMarkdownProps) {
  const blocks = source
    .replace(/\r\n/g, "\n")
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean);

  return (
    <div className="blog-prose">
      {blocks.map((block, index) => {
        const lines = block.split("\n").map((line) => line.trim());

        if (block.startsWith("## ")) {
          return <h2 key={index}>{block.slice(3)}</h2>;
        }
        if (block.startsWith("### ")) {
          return <h3 key={index}>{block.slice(4)}</h3>;
        }
        if (lines.length >= 2 && lines[0].includes("|") && isTableSeparator(lines[1])) {
          const headers = splitTableRow(lines[0]);
          const rows = lines.slice(2).filter((line) => line.includes("|")).map(splitTableRow);
          return (
            <div key={index} className="blog-table-wrap">
              <table className="blog-table">
                <thead>
                  <tr>
                    {headers.map((header) => (
                      <th key={header}>{renderInline(header)}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.join("|")}>
                      {row.map((cell, cellIndex) => (
                        <td key={`${cellIndex}-${cell}`}>{renderInline(cell)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        if (lines.every((line) => line.startsWith("- "))) {
          return (
            <ul key={index}>
              {lines.map((line) => {
                const item = line.replace(/^- /, "").trim();
                return <li key={item}>{renderInline(item)}</li>;
              })}
            </ul>
          );
        }
        if (lines.every((line) => /^\d+\.\s/.test(line))) {
          return (
            <ol key={index}>
              {lines.map((line) => {
                const item = line.replace(/^\d+\.\s/, "").trim();
                return <li key={item}>{renderInline(item)}</li>;
              })}
            </ol>
          );
        }
        return <p key={index}>{renderInline(block.replace(/\n/g, " "))}</p>;
      })}
    </div>
  );
}
