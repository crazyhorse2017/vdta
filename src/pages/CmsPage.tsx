import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import type { LoadedPage } from '../types/content';
import { siteConfig } from '../lib/content';
import { SectionRenderer } from '../components/sections/SectionRenderer';

interface CmsPageProps {
  page: LoadedPage;
}

const LEGACY_HASH_ALIASES: Record<string, string> = {
  joinvtda: 'join-vdta',
  'join-vdta': 'join-vdta',
  'about-us': 'Background',
  'our-mission': 'Mission',
  leadership: 'board',
  recentevents: 'Upcoming',
  requirements: 'workforce',
  education: 'workforce',
  partners: 'workforce',
};

export const CmsPage: React.FC<CmsPageProps> = ({ page }) => {
  const { frontmatter, Content } = page;
  const location = useLocation();

  useEffect(() => {
    const title =
      frontmatter.seoTitle ||
      (frontmatter.slug === 'home'
        ? siteConfig.siteTitle
        : `${frontmatter.title}${siteConfig.titleSeparator ?? ' – '}${siteConfig.siteName}`);
    document.title = title;

    const desc = frontmatter.seoDescription || siteConfig.siteDescription || '';
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = desc;
  }, [frontmatter]);

  useEffect(() => {
    if (location.hash) {
      const rawId = location.hash.replace(/^#/, '');
      const targetId = LEGACY_HASH_ALIASES[rawId.toLowerCase()] || rawId;
      const el =
        document.getElementById(targetId) ||
        document.getElementById(rawId) ||
        document.querySelector(`[id="${targetId}" i]`);
      if (el) {
        requestAnimationFrame(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname, location.hash]);

  return (
    <div
      className="w-full flex-1"
      style={{
        backgroundColor: frontmatter.pageBackgroundColor || undefined,
      }}
    >
      {frontmatter.customCss?.trim() && <style>{frontmatter.customCss}</style>}

      {(frontmatter.sections ?? []).map((section, idx) => (
        <SectionRenderer key={`${frontmatter.slug}-${idx}`} section={section} index={idx} />
      ))}

      {/* Extra MDX body below frontmatter (hidden automatically when empty) */}
      <div className="vdta-mdx-prose mx-auto max-w-[1140px] px-[8%] max-lg:px-[5%] py-10 empty:hidden">
        <Content />
      </div>
    </div>
  );
};
