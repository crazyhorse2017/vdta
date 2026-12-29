import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ExternalLink, FileText, Mail, MapPin, Phone } from 'lucide-react';
import type { IconLinkConfig } from '../types/content';

interface IconLinkListProps {
  items?: IconLinkConfig[];
  marginTop?: string;
  className?: string;
}

function renderIcon(icon: IconLinkConfig['icon'], color?: string) {
  const iconColor = color || (icon === 'dot' ? 'var(--vdta-color-list-dot)' : 'var(--vdta-color-primary)');

  switch (icon) {
    case 'none':
      return null;
    case 'envelope':
      return <Mail size={14} strokeWidth={1.9} style={{ color: iconColor }} className="shrink-0" />;
    case 'map-pin':
      return <MapPin size={14} strokeWidth={2} style={{ color: iconColor }} className="shrink-0" />;
    case 'phone':
      return <Phone size={14} strokeWidth={1.9} style={{ color: iconColor }} className="shrink-0" />;
    case 'file':
      return <FileText size={14} strokeWidth={1.9} style={{ color: iconColor }} className="shrink-0" />;
    case 'calendar':
      return <Calendar size={14} strokeWidth={1.9} style={{ color: iconColor }} className="shrink-0" />;
    case 'external':
      return <ExternalLink size={14} strokeWidth={1.9} style={{ color: iconColor }} className="shrink-0" />;
    case 'dot':
    default:
      return (
        <span
          aria-hidden="true"
          className="inline-block shrink-0 rounded-full"
          style={{
            width: '9px',
            height: '9px',
            backgroundColor: iconColor,
          }}
        />
      );
  }
}

export const IconLinkList: React.FC<IconLinkListProps> = ({
  items,
  marginTop,
  className = '',
}) => {
  const visibleItems = (items ?? []).filter((item) => item.visible !== false);
  if (visibleItems.length === 0) return null;

  return (
    <ul
      className={`list-none p-0 m-0 flex flex-col gap-[8px] max-md:gap-[14px] ${className}`}
      style={{ marginTop }}
    >
      {visibleItems.map((item, idx) => {
        const textClasses = [
          item.italic ? 'italic' : '',
          item.underline ? 'underline' : '',
        ]
          .filter(Boolean)
          .join(' ');

        const linkStyle = {
          '--il-text': item.textColor || 'var(--vdta-color-text)',
          '--il-hover': item.hoverColor || 'var(--vdta-color-primary)',
        } as React.CSSProperties;

        const content = (
          <>
            {renderIcon(item.icon || 'dot', item.iconColor)}
            <span className={textClasses}>{item.label}</span>
          </>
        );

        const href = item.href?.trim();
        if (!href) {
          return (
            <li key={`${item.label}-${idx}`}>
              <span style={linkStyle} className="vdta-icon-link">
                {content}
              </span>
            </li>
          );
        }

        const isNative =
          item.openInNewTab ||
          href.startsWith('http://') ||
          href.startsWith('https://') ||
          href.startsWith('mailto:') ||
          href.startsWith('tel:') ||
          href.startsWith('/media/') ||
          href.startsWith('#');

        return (
          <li key={`${item.label}-${idx}`}>
            {isNative ? (
              <a
                href={href}
                style={linkStyle}
                className="vdta-icon-link"
                target={item.openInNewTab ? '_blank' : undefined}
                rel={item.openInNewTab ? 'noopener noreferrer' : undefined}
              >
                {content}
              </a>
            ) : (
              <Link to={href} style={linkStyle} className="vdta-icon-link">
                {content}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
};
