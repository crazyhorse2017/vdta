import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Info, Lightbulb, AlertTriangle, Sparkles } from 'lucide-react';

export const Divider: React.FC<{ label?: string; spacing?: 'sm' | 'md' | 'lg' }> = ({
  label,
  spacing = 'md',
}) => {
  const pad = spacing === 'sm' ? 'my-5' : spacing === 'lg' ? 'my-12' : 'my-8';
  if (label) {
    return (
      <div className={`flex items-center gap-4 ${pad}`} role="separator">
        <span className="h-[1px] flex-1 bg-[var(--vdta-color-divider)]" />
        <span className="text-xs font-semibold uppercase tracking-widest text-[var(--vdta-color-primary)]">
          {label}
        </span>
        <span className="h-[1px] flex-1 bg-[var(--vdta-color-divider)]" />
      </div>
    );
  }
  return <hr className={`${pad} border-0 h-[1px] bg-[var(--vdta-color-divider)]`} />;
};

export const Callout: React.FC<{
  type?: 'info' | 'tip' | 'warning' | 'highlight';
  title?: string;
  children?: React.ReactNode;
}> = ({ type = 'info', title, children }) => {
  const styles = {
    info: { bg: 'bg-[#f2f9fa]', border: 'border-[#1ba896]', icon: <Info size={18} className="text-[#1ba896] shrink-0 mt-0.5" /> },
    tip: { bg: 'bg-emerald-50', border: 'border-emerald-600', icon: <Lightbulb size={18} className="text-emerald-600 shrink-0 mt-0.5" /> },
    warning: { bg: 'bg-amber-50', border: 'border-amber-500', icon: <AlertTriangle size={18} className="text-amber-600 shrink-0 mt-0.5" /> },
    highlight: { bg: 'bg-slate-50', border: 'border-[#253237]', icon: <Sparkles size={18} className="text-[#253237] shrink-0 mt-0.5" /> },
  }[type];
  return (
    <div className={`my-6 p-5 rounded-lg border-l-4 ${styles.bg} ${styles.border} flex gap-3`}>
      {styles.icon}
      <div className="min-w-0 flex-1">
        {title && <div className="font-semibold text-[var(--vdta-color-text)] mb-1">{title}</div>}
        <div className="text-sm leading-relaxed [&>p]:m-0">{children}</div>
      </div>
    </div>
  );
};

export const Quote: React.FC<{
  author?: string;
  role?: string;
  children?: React.ReactNode;
}> = ({ author, role, children }) => (
  <blockquote className="my-7 pl-5 py-2 border-l-4 border-[var(--vdta-color-primary)] bg-[#f9fafd] pr-5 rounded-r-lg">
    <div className="italic text-[17px] leading-relaxed text-[var(--vdta-color-text)] [&>p]:m-0">
      {children}
    </div>
    {(author || role) && (
      <footer className="mt-2.5 text-sm font-semibold text-[var(--vdta-color-primary)]">
        — {author}
        {role && <span className="font-normal text-[var(--vdta-color-text)]/70">, {role}</span>}
      </footer>
    )}
  </blockquote>
);

export const TwoColumns: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <div className="my-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">{children}</div>
);

export const CardGrid: React.FC<{ cols?: 2 | 3 | 4; children?: React.ReactNode }> = ({
  cols = 3,
  children,
}) => {
  const cls =
    cols === 2 ? 'md:grid-cols-2' : cols === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3';
  return <div className={`my-6 grid grid-cols-1 ${cls} gap-5`}>{children}</div>;
};

export const Card: React.FC<{
  title?: string;
  subtitle?: string;
  href?: string;
  children?: React.ReactNode;
}> = ({ title, subtitle, href, children }) => {
  const inner = (
    <div className="h-full p-5 rounded-lg bg-white border border-[#C2DFE3] shadow-xs hover:shadow-md transition-shadow">
      {title && <h4 className="vdta-h4 text-[18px] text-[var(--vdta-color-primary)] mb-1.5">{title}</h4>}
      {subtitle && <div className="text-xs font-medium text-[var(--vdta-color-text)]/70 mb-2">{subtitle}</div>}
      <div className="text-sm leading-relaxed [&>p]:m-0">{children}</div>
    </div>
  );
  if (href) {
    return /^https?:\/\//i.test(href) ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className="block no-underline text-inherit">
        {inner}
      </a>
    ) : (
      <Link to={href} className="block no-underline text-inherit">
        {inner}
      </Link>
    );
  }
  return inner;
};

export const StatRow: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <div className="my-7 grid grid-cols-2 md:grid-cols-4 gap-4">{children}</div>
);

export const Stat: React.FC<{ value: string; label: string }> = ({ value, label }) => (
  <div className="p-4 rounded-lg bg-[#f9fafd] border border-[#C2DFE3] text-center">
    <div className="text-3xl font-bold text-[var(--vdta-color-primary)] leading-tight">{value}</div>
    <div className="text-xs font-medium text-[var(--vdta-color-text)]/80 mt-1">{label}</div>
  </div>
);

export const Accordion: React.FC<{ title: string; defaultOpen?: boolean; children?: React.ReactNode }> = ({
  title,
  defaultOpen = false,
  children,
}) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="my-4 border border-[#C2DFE3] rounded-lg overflow-hidden bg-white">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((p) => !p)}
        className="w-full flex items-center justify-between gap-3 px-5 py-3.5 text-left font-semibold text-[var(--vdta-color-text)] bg-[#f9fafd] hover:bg-[#eef6f8] border-0 cursor-pointer"
      >
        <span>{title}</span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-[var(--vdta-color-primary)] transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && <div className="px-5 py-4 text-sm leading-relaxed border-t border-[#C2DFE3]/60">{children}</div>}
    </div>
  );
};

export const Button: React.FC<{
  href: string;
  variant?: 'primary' | 'outline';
  newTab?: boolean;
  children?: React.ReactNode;
}> = ({ href, variant = 'primary', newTab = false, children }) => {
  const style = (
    variant === 'outline'
      ? {
          '--btn-bg': 'transparent',
          '--btn-text': 'var(--vdta-color-text)',
          '--btn-border': 'var(--vdta-color-accent)',
          '--btn-hover-bg': 'var(--vdta-color-primary)',
          '--btn-hover-text': '#ffffff',
        }
      : {
          '--btn-bg': 'var(--vdta-btn-primary-bg)',
          '--btn-text': 'var(--vdta-btn-primary-text)',
          '--btn-border': 'var(--vdta-color-accent)',
          '--btn-hover-bg': 'var(--vdta-color-primary)',
          '--btn-hover-text': '#ffffff',
        }
  ) as React.CSSProperties;

  if (newTab || /^(https?:|mailto:|tel:)/i.test(href)) {
    return (
      <a
        href={href}
        target={newTab ? '_blank' : undefined}
        rel={newTab ? 'noopener noreferrer' : undefined}
        className="vdta-btn !no-underline my-2 mr-2"
        style={style}
      >
        {children}
      </a>
    );
  }
  return (
    <Link to={href} className="vdta-btn !no-underline my-2 mr-2" style={style}>
      {children}
    </Link>
  );
};

export const Badge: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#e6f6f4] text-[#117a6b] border border-[#1ba896]/30">
    {children}
  </span>
);

export const Video: React.FC<{ url: string; title?: string }> = ({ url, title = 'Embedded video' }) => {
  let embed = url;
  const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]+)/);
  if (yt) embed = `https://www.youtube-nocookie.com/embed/${yt[1]}`;
  return (
    <div className="my-6 aspect-video w-full overflow-hidden rounded-lg border border-[#C2DFE3]">
      <iframe
        src={embed}
        title={title}
        className="w-full h-full border-0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
};

export const Steps: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <div className="my-6 space-y-4 border-l-2 border-[#1ba896]/40 pl-5">{children}</div>
);

export const Step: React.FC<{ number?: string | number; title: string; children?: React.ReactNode }> = ({
  number,
  title,
  children,
}) => (
  <div className="relative">
    <div className="font-semibold text-[var(--vdta-color-text)] mb-1">
      {number !== undefined && (
        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--vdta-color-primary)] text-white text-xs font-bold mr-2">
          {number}
        </span>
      )}
      {title}
    </div>
    <div className="text-sm text-[var(--vdta-color-text)]/85 [&>p]:m-0">{children}</div>
  </div>
);

export const mdxComponents = {
  Divider,
  Callout,
  Quote,
  TwoColumns,
  CardGrid,
  Card,
  StatRow,
  Stat,
  Accordion,
  Button,
  Badge,
  Video,
  Steps,
  Step,
};
