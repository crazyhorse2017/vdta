import React from 'react';
import { Link } from 'react-router-dom';
import type { SiteConfig } from '../types/content';

interface FooterProps {
  site: SiteConfig;
}

export const Footer: React.FC<FooterProps> = ({ site }) => {
  const footer = site.footer;
  if (footer?.visible === false) return null;

  return (
    <footer
      id="site-footer"
      className="w-full text-center"
      style={{
        backgroundColor: footer?.backgroundColor || 'var(--vdta-color-footer-bg)',
        paddingTop: footer?.paddingY || '16px',
        paddingBottom: footer?.paddingY || '16px',
        paddingLeft: '5%',
        paddingRight: '5%',
      }}
    >
      <p
        className="m-0 text-[16px] max-md:text-[14px] font-light leading-[1.5]"
        style={{ color: footer?.textColor || 'var(--vdta-color-primary)' }}
      >
        {footer?.textPrefix}
        {footer?.contactEmail &&
          (footer.makeEmailClickable ? (
            <a
              href={`mailto:${footer.contactEmail}`}
              className="hover:underline"
              style={{ color: footer?.textColor || 'var(--vdta-color-primary)' }}
            >
              {footer.contactEmail}
            </a>
          ) : (
            <span>{footer.contactEmail}</span>
          ))}
        {footer?.textSuffix}
      </p>

      {footer?.extraLinks && footer.extraLinks.length > 0 && (
        <div className="mt-2 flex flex-wrap justify-center gap-4 text-sm">
          {footer.extraLinks.map((item, idx) =>
            item.openInNewTab || /^https?:\/\//i.test(item.href) ? (
              <a
                key={`${item.label}-${idx}`}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
                style={{ color: footer?.textColor || 'var(--vdta-color-primary)' }}
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={`${item.label}-${idx}`}
                to={item.href}
                className="hover:underline"
                style={{ color: footer?.textColor || 'var(--vdta-color-primary)' }}
              >
                {item.label}
              </Link>
            )
          )}
        </div>
      )}
    </footer>
  );
};
