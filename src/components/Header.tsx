import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import type { NavItem, SiteConfig } from '../types/content';

interface HeaderProps {
  site: SiteConfig;
}

function normalizePath(path: string): string {
  if (!path || path === '/') return '/';
  return '/' + path.replace(/^\/+|\/+$/g, '');
}

export const Header: React.FC<HeaderProps> = ({ site }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const header = site.header;

  if (header?.visible === false) return null;

  const currentPath = normalizePath(location.pathname);
  const navItems = (header?.navItems ?? []).filter((item) => item.visible !== false);

  const headerStyle = {
    '--vdta-header-h-desktop': header?.heightDesktop || '64px',
    '--vdta-header-h-mobile': header?.heightMobile || '78px',
    '--vdta-header-px-desktop': header?.paddingXDesktop || '8%',
    '--vdta-header-px-tablet': header?.paddingXTablet || '5%',
    '--vdta-nav-color': header?.navLinkColor || 'var(--vdta-color-primary)',
    '--vdta-nav-hover-color': header?.navLinkHoverColor || 'var(--vdta-color-text)',
    '--vdta-nav-active-color': header?.navLinkActiveColor || 'var(--vdta-color-primary)',
    backgroundColor: header?.backgroundColor || 'var(--vdta-color-header-bg)',
  } as React.CSSProperties;

  const isActive = (item: NavItem) => {
    const target = normalizePath(item.href);
    if (target === '/') return currentPath === '/';
    return currentPath === target || currentPath.startsWith(`${target}/`);
  };

  return (
    <header
      style={headerStyle}
      className={`vdta-header relative z-40 w-full flex items-center justify-between ${
        header?.sticky ? 'sticky top-0 shadow-xs' : ''
      }`}
    >
      {/* Left: Logo */}
      <Link
        to={header?.logoHref || '/'}
        aria-label={header?.logoAlt || site.siteName}
        className="inline-flex items-center shrink-0"
        onClick={() => setMobileOpen(false)}
      >
        {header?.logo ? (
          <img
            src={header.logo}
            alt={header.logoAlt || site.siteName}
            style={{
              width: header.logoWidth || '100px',
              maxWidth: header.logoWidth || '100px',
              height: 'auto',
            }}
            className="block"
          />
        ) : (
          <span className="font-semibold text-xl text-[var(--vdta-color-primary)]">
            {site.siteName}
          </span>
        )}
      </Link>

      {/* Right: Desktop Navigation (>= 768px) */}
      <nav aria-label="Main menu" className="hidden md:flex items-center">
        <ul className="list-none m-0 p-0 flex items-center flex-wrap">
          {navItems.map((item) => {
            const hasChildren = Boolean(item.children && item.children.length > 0);
            const active = isActive(item);
            const isExternal = /^https?:\/\//i.test(item.href) || item.openInNewTab;

            return (
              <li key={`${item.label}-${item.href}`} className="relative group">
                {isExternal ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="vdta-nav-link inline-flex items-center gap-1"
                  >
                    {item.label}
                    {hasChildren && <ChevronDown size={13} />}
                  </a>
                ) : (
                  <Link
                    to={item.href}
                    data-active={active ? 'true' : 'false'}
                    className="vdta-nav-link inline-flex items-center gap-1"
                  >
                    {item.label}
                    {hasChildren && <ChevronDown size={13} />}
                  </Link>
                )}

                {hasChildren && (
                  <ul className="hidden group-hover:block absolute left-0 top-full min-w-[200px] bg-white shadow-md border border-slate-100 py-2 z-50 list-none m-0">
                    {item.children!.map((child) => (
                      <li key={`${child.label}-${child.href}`}>
                        {child.openInNewTab || /^https?:\/\//i.test(child.href) ? (
                          <a
                            href={child.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block px-4 py-2 text-sm text-[var(--vdta-color-text)] hover:text-[var(--vdta-color-primary)] hover:bg-slate-50"
                          >
                            {child.label}
                          </a>
                        ) : (
                          <Link
                            to={child.href}
                            className="block px-4 py-2 text-sm text-[var(--vdta-color-text)] hover:text-[var(--vdta-color-primary)] hover:bg-slate-50"
                          >
                            {child.label}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Mobile Hamburger Toggle (< 768px) */}
      <button
        type="button"
        aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={mobileOpen}
        onClick={() => setMobileOpen((prev) => !prev)}
        className="md:hidden inline-flex flex-col items-center justify-center rounded-[3px] cursor-pointer border-0"
        style={{
          width: '36px',
          height: '30px',
          padding: '0.5rem',
          backgroundColor: header?.mobileToggleBg || 'rgba(0, 0, 0, 0.05)',
        }}
      >
        {mobileOpen ? (
          <span
            className="text-xl leading-none font-normal select-none"
            style={{ color: header?.mobileToggleColor || 'var(--vdta-color-accent)' }}
          >
            &times;
          </span>
        ) : (
          <span className="flex flex-col justify-between w-[20px] h-[14px]">
            <span
              className="block w-full h-[3px] rounded-xs"
              style={{ backgroundColor: header?.mobileToggleColor || 'var(--vdta-color-accent)' }}
            />
            <span
              className="block w-full h-[3px] rounded-xs"
              style={{ backgroundColor: header?.mobileToggleColor || 'var(--vdta-color-accent)' }}
            />
            <span
              className="block w-full h-[3px] rounded-xs"
              style={{ backgroundColor: header?.mobileToggleColor || 'var(--vdta-color-accent)' }}
            />
          </span>
        )}
      </button>

      {/* Mobile Stacked Menu Drawer (< 768px) */}
      {mobileOpen && (
        <nav
          aria-label="Mobile menu"
          className="md:hidden absolute left-0 right-0 top-full z-50 w-full shadow-md"
        >
          <ul className="list-none m-0 p-0">
            {navItems.map((item) => {
              const active = isActive(item);
              const isExternal = /^https?:\/\//i.test(item.href) || item.openInNewTab;

              return (
                <li key={`mobile-${item.label}-${item.href}`}>
                  {isExternal ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="vdta-mobile-nav-item"
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      to={item.href}
                      data-active={active ? 'true' : 'false'}
                      className="vdta-mobile-nav-item"
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )}

                  {item.children && item.children.length > 0 && (
                    <ul className="list-none m-0 p-0">
                      {item.children.map((child) => (
                        <li key={`mobile-child-${child.label}-${child.href}`}>
                          <Link
                            to={child.href}
                            className="vdta-mobile-nav-item pl-9 text-sm"
                            onClick={() => setMobileOpen(false)}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
};
