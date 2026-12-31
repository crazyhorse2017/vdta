import React from 'react';
import { Link } from 'react-router-dom';
import type { ButtonConfig } from '../types/content';

interface ActionButtonProps {
  button: ButtonConfig;
  className?: string;
}

export const ActionButton: React.FC<ActionButtonProps> = ({ button, className = '' }) => {
  if (button.visible === false) return null;

  const variant = button.variant || 'primary';

  let defaultBg = 'var(--vdta-btn-primary-bg)';
  let defaultText = 'var(--vdta-btn-primary-text)';
  let defaultBorder = 'var(--vdta-color-accent)';
  let defaultHoverBg = 'var(--vdta-btn-primary-hover-bg)';
  let defaultHoverText = 'var(--vdta-btn-primary-hover-text)';

  if (variant === 'outline') {
    defaultBg = 'transparent';
    defaultText = 'var(--vdta-btn-outline-text)';
    defaultBorder = 'var(--vdta-btn-outline-border)';
    defaultHoverBg = 'var(--vdta-btn-outline-hover-bg)';
    defaultHoverText = 'var(--vdta-btn-outline-hover-text)';
  } else if (variant === 'darkHero') {
    defaultBg = 'var(--vdta-color-secondary)';
    defaultText = 'var(--vdta-color-text)';
    defaultBorder = 'var(--vdta-color-accent)';
    defaultHoverBg = 'transparent';
    defaultHoverText = '#FFFFFF';
  }

  const style = {
    '--btn-bg': button.backgroundColor || defaultBg,
    '--btn-text': button.textColor || defaultText,
    '--btn-border': button.borderColor || defaultBorder,
    '--btn-hover-bg': button.hoverBackgroundColor || defaultHoverBg,
    '--btn-hover-text': button.hoverTextColor || defaultHoverText,
    '--btn-px': button.paddingX || '35px',
    '--btn-py': button.paddingY || '16px',
    '--btn-radius': button.borderRadius || 'var(--vdta-btn-radius)',
  } as React.CSSProperties;

  const href = button.href || '#';
  const isNativeLink =
    button.download ||
    button.openInNewTab ||
    href.startsWith('http://') ||
    href.startsWith('https://') ||
    href.startsWith('mailto:') ||
    href.startsWith('tel:') ||
    href.startsWith('/media/') ||
    href.startsWith('#');

  if (isNativeLink) {
    return (
      <a
        href={href}
        style={style}
        data-variant={variant} className={`vdta-btn ${className}`}
        target={button.openInNewTab ? '_blank' : undefined}
        rel={button.openInNewTab ? 'noopener noreferrer' : undefined}
        download={button.download ? true : undefined}
      >
        {button.label}
      </a>
    );
  }

  return (
    <Link to={href} style={style} data-variant={variant} className={`vdta-btn ${className}`}>
      {button.label}
    </Link>
  );
};
