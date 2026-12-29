import React from 'react';
import { Link } from 'react-router-dom';

interface MarkdownTextProps {
  text?: string;
  className?: string;
}

function renderInline(line: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  // Matches **bold**, *italic*, [label](href), <u>text</u>, <sup>text</sup>
  const tokenRegex =
    /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\)|<u>[^<]+<\/u>|<sup>[^<]+<\/sup>)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    const key = `${keyPrefix}-${idx++}`;

    if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong key={key} className="font-semibold">
          {renderInline(token.slice(2, -2), `${key}-b`)}
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      nodes.push(
        <em key={key} className="italic">
          {renderInline(token.slice(1, -1), `${key}-i`)}
        </em>
      );
    } else if (token.startsWith('<u>') && token.endsWith('</u>')) {
      nodes.push(<u key={key}>{token.slice(3, -4)}</u>);
    } else if (token.startsWith('<sup>') && token.endsWith('</sup>')) {
      nodes.push(<sup key={key}>{token.slice(5, -6)}</sup>);
    } else if (token.startsWith('[')) {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        const [, label, href] = linkMatch;
        const isExternal = /^https?:\/\//i.test(href) || href.startsWith('mailto:') || href.startsWith('tel:');
        if (isExternal) {
          nodes.push(
            <a
              key={key}
              href={href}
              target={/^https?:\/\//i.test(href) ? '_blank' : undefined}
              rel={/^https?:\/\//i.test(href) ? 'noopener noreferrer' : undefined}
              className="underline text-[var(--vdta-color-primary)] hover:opacity-80"
            >
              {label}
            </a>
          );
        } else {
          nodes.push(
            <Link
              key={key}
              to={href}
              className="underline text-[var(--vdta-color-primary)] hover:opacity-80"
            >
              {label}
            </Link>
          );
        }
      }
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < line.length) {
    nodes.push(line.slice(lastIndex));
  }
  return nodes;
}

export const MarkdownText: React.FC<MarkdownTextProps> = ({ text, className = '' }) => {
  if (!text || !text.trim()) return null;

  const blocks = text
    .replace(/\r\n/g, '\n')
    .trim()
    .split(/\n{2,}/);

  return (
    <div className={`vdta-body space-y-4 ${className}`}>
      {blocks.map((block, bIdx) => {
        const lines = block.split('\n');
        const isBulletList = lines.every((l) => /^\s*[-*]\s+/.test(l));

        if (isBulletList) {
          return (
            <ul key={bIdx} className="list-disc pl-5 space-y-1.5">
              {lines.map((line, lIdx) => (
                <li key={lIdx}>{renderInline(line.replace(/^\s*[-*]\s+/, ''), `ul-${bIdx}-${lIdx}`)}</li>
              ))}
            </ul>
          );
        }

        return (
          <p key={bIdx} className="m-0">
            {lines.map((line, lIdx) => (
              <React.Fragment key={lIdx}>
                {renderInline(line, `p-${bIdx}-${lIdx}`)}
                {lIdx < lines.length - 1 && <br />}
              </React.Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
};
