import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import type { NavItem, SiteConfig } from '../types/content';

interface HeaderProps {
  site: SiteConfig;
}

function normalizePath(href: string): string {
  const withoutHash = href.split('#')[0];
  if (!withoutHash || withoutHash === '/') return '/';
  return '/' + withoutHash.replace(/^\/+|\/+$/g, '');
}

function isExternalHref(item: NavItem): boolean {
  return Boolean(
    item.openInNewTab ||
      /^https?:\/\//i.test(item.href) ||
      item.href.startsWith('mailto:') ||
      item.href.startsWith('tel:')
  );
}

const DesktopNavItem: React.FC<{
  item: NavItem;
  currentPath: string;
  depth: number;
}> = ({ item, currentPath, depth }) => {
  if (item.visible === false) return null;

  const visibleChildren = (item.children ?? []).filter((c) => c.visible !== false);
  const hasChildren = visibleChildren.length > 0;
  const targetPath = normalizePath(item.href);
  const active =
    depth === 0 &&
    (targetPath === '/'
      ? currentPath === '/'
      : currentPath === targetPath || currentPath.startsWith(`${targetPath}/`));

  const external = isExternalHref(item);

  return (
    <li className={hasChildren ? 'vdta-has-children' : undefined}>
      {external ? (
        <a
          href={item.href}
          target={item.openInNewTab ? '_blank' : undefined}
          rel={item.openInNewTab ? 'noopener noreferrer' : undefined}
        >
          {item.label}
        </a>
      ) : (
        <Link to={item.href} data-active={active ? 'true' : 'false'}>
          {item.label}
        </Link>
      )}

      {hasChildren && (
        <ul className="vdta-submenu">
          {visibleChildren.map((child, idx) => (
            <DesktopNavItem
              key={`${depth + 1}-${child.label}-${idx}`}
              item={child}
              currentPath={currentPath}
              depth={depth + 1}
            />
          ))}
        </ul>
      )}
    </li>
  );
};

const MobileNavItem: React.FC<{
  item: NavItem;
  currentPath: string;
  depth: number;
  enableSubmenuToggle: boolean;
  onNavigate: () => void;
}> = ({ item, currentPath, depth, enableSubmenuToggle, onNavigate }) => {
  const [expanded, setExpanded] = useState(false);

  if (item.visible === false) return null;

  const visibleChildren = (item.children ?? []).filter((c) => c.visible !== false);
  const hasChildren = visibleChildren.length > 0;
  const targetPath = normalizePath(item.href);
  const active =
    depth === 0 &&
    (targetPath === '/'
      ? currentPath === '/'
      : currentPath === targetPath || currentPath.startsWith(`${targetPath}/`));

  const external = isExternalHref(item);
  const indentPx = 20 + depth * 18;

  return (
    <li>
      <div className="vdta-mobile-nav-row" data-active={active ? 'true' : 'false'}>
        {external ? (
          <a
            href={item.href}
            target={item.openInNewTab ? '_blank' : undefined}
            rel={item.openInNewTab ? 'noopener noreferrer' : undefined}
            className="vdta-mobile-nav-item"
            style={{ paddingLeft: `${indentPx}px` }}
            onClick={onNavigate}
          >
            {item.label}
          </a>
        ) : (
          <Link
            to={item.href}
            className="vdta-mobile-nav-item"
            style={{ paddingLeft: `${indentPx}px` }}
            onClick={onNavigate}
          >
            {item.label}
          </Link>
        )}

        {hasChildren && enableSubmenuToggle && (
          <button
            type="button"
            aria-label={expanded ? `Collapse ${item.label} submenu` : `Expand ${item.label} submenu`}
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
            className="vdta-mobile-sub-toggle"
          >
            <ChevronDown
              size={18}
              className={`transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
            />
          </button>
        )}
      </div>

      {hasChildren && enableSubmenuToggle && expanded && (
        <ul className="list-none m-0 p-0">
          {visibleChildren.map((child, idx) => (
            <MobileNavItem
              key={`m-${depth + 1}-${child.label}-${idx}`}
              item={child}
              currentPath={currentPath}
              depth={depth + 1}
              enableSubmenuToggle={enableSubmenuToggle}
              onNavigate={onNavigate}
            />
          ))}
        </ul>
      )}
    </li>
  );
};

export const Header: React.FC<HeaderProps> = ({ site }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const header = site.header;

  if (header?.visible === false) return null;

  const currentPath = normalizePath(location.pathname);
  const navItems = (header?.navItems ?? []).filter((item) => item.visible !== false);
  const enableMobileSubmenuToggle = header?.enableMobileSubmenuToggle !== false;

  const headerStyle = {
    '--vdta-header-h-desktop': header?.heightDesktop || '64px',
    '--vdta-header-h-mobile': header?.heightMobile || '78px',
    '--vdta-header-px-desktop': header?.paddingXDesktop || '8%',
    '--vdta-header-px-tablet': header?.paddingXTablet || '5%',
    '--vdta-nav-color': header?.navLinkColor || 'var(--vdta-color-primary)',
    '--vdta-nav-hover-color': header?.navLinkHoverColor || 'var(--vdta-color-primary)',
    '--vdta-nav-active-color': header?.navLinkActiveColor || 'var(--vdta-color-primary)',
    '--vdta-dropdown-bg': header?.dropdownBackgroundColor || '#FFFFFF',
    '--vdta-dropdown-divider': header?.dropdownDividerColor || '#EEEEEE',
    '--vdta-dropdown-caret': header?.dropdownCaretColor || '#666666',
    '--vdta-dropdown-minw': header?.dropdownMinWidth || '150px',
    backgroundColor: header?.backgroundColor || 'var(--vdta-color-header-bg)',
  } as React.CSSProperties;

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
        <ul className="vdta-nav-menu">
          {navItems.map((item, idx) => (
            <DesktopNavItem
              key={`d-0-${item.label}-${idx}`}
              item={item}
              currentPath={currentPath}
              depth={0}
            />
          ))}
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
          className="md:hidden absolute left-0 right-0 top-full z-50 w-full shadow-md bg-white"
        >
          <ul className="list-none m-0 p-0">
            {navItems.map((item, idx) => (
              <MobileNavItem
                key={`m-0-${item.label}-${idx}`}
                item={item}
                currentPath={currentPath}
                depth={0}
                enableSubmenuToggle={enableMobileSubmenuToggle}
                onNavigate={() => setMobileOpen(false)}
              />
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};
