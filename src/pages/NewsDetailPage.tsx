import React, { Fragment, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import type { LoadedNews } from '../types/content';
import { allNews, siteConfig } from '../lib/content';
import { CroppedImage, resolveBlockOrder } from '../components/CroppedImage';
import { VdtaContactForm } from '../components/DynamicForm';
import { MarkdownText } from '../components/MarkdownText';

const DEFAULT_MAIN_ORDER = ['back', 'header', 'featured-image', 'body'];
const DEFAULT_SIDEBAR_ORDER = ['recent-news', 'contact-box', 'custom-card'];

export const NewsDetailPage: React.FC<{ post: LoadedNews }> = ({ post }) => {
  const { frontmatter, Content } = post;

  useEffect(() => {
    document.title = `${frontmatter.title}${siteConfig.titleSeparator ?? ' – '}${siteConfig.siteName}`;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [frontmatter]);

  const showSidebar = frontmatter.showSidebar !== false;
  const sidebarLeft = frontmatter.sidebarPosition === 'left';
  const showRecent = frontmatter.showRecentNews !== false;
  const recentCount = Math.max(1, Math.min(12, Number(frontmatter.recentNewsCount) || 5));
  const recentPosts = allNews.filter((n) => n.frontmatter.slug !== frontmatter.slug).slice(0, recentCount);

  const mainOrder = resolveBlockOrder(frontmatter.layoutOrder, DEFAULT_MAIN_ORDER);
  const sidebarOrder = resolveBlockOrder(frontmatter.sidebarOrder, DEFAULT_SIDEBAR_ORDER);

  const mainBlocks: Record<string, React.ReactNode> = {
    back: (
      <div className="mb-8">
        <Link
          to={frontmatter.backLinkHref || '/events'}
          className="inline-flex items-center gap-2 text-[14px] text-[var(--vdta-color-primary)] hover:underline"
        >
          <ArrowLeft size={16} />
          <span>{frontmatter.backLinkLabel || 'Back to News & Events'}</span>
        </Link>
      </div>
    ),
    header: (
      <header className="mb-8">
        {frontmatter.category && (
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#e6f6f4] text-[#117a6b] mb-3">
            {frontmatter.category}
          </span>
        )}
        <h1 className="vdta-h1">{frontmatter.title}</h1>
        {frontmatter.showDate !== false && frontmatter.date && (
          <time dateTime={frontmatter.date} className="block mt-3 text-sm text-[var(--vdta-color-text)]/70">
            {new Date(frontmatter.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </time>
        )}
      </header>
    ),
    'featured-image':
      frontmatter.showFeaturedImage !== false && frontmatter.featuredImage ? (
        <CroppedImage
          src={frontmatter.featuredImage}
          crop={frontmatter.featuredImageCrop}
          defaultAlt={frontmatter.title}
          defaultMaxHeight={480}
          className="my-6"
        />
      ) : null,
    body: (
      <div className="vdta-mdx-prose">
        <Content />
      </div>
    ),
  };

  const sidebarBlocks: Record<string, React.ReactNode> = {
    'recent-news':
      showRecent && recentPosts.length > 0 ? (
        <div className="p-6 rounded-xl bg-[#f9fafd] border border-[#C2DFE3]">
          <h3 className="vdta-h4 text-[18px] mb-4">{frontmatter.recentNewsHeading || 'Recent News'}</h3>
          <ul className="list-none m-0 p-0 space-y-3">
            {recentPosts.map((n) => (
              <li key={n.frontmatter.slug} className="border-b border-[#C2DFE3]/50 pb-2.5 last:border-0 last:pb-0">
                <Link
                  to={`/news/${n.frontmatter.slug}`}
                  className="text-sm font-medium text-[var(--vdta-color-text)] hover:text-[var(--vdta-color-primary)] no-underline block"
                >
                  {n.frontmatter.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null,
    'contact-box':
      frontmatter.showContactBox !== false ? (
        <div className="p-6 rounded-xl bg-white border border-[#C2DFE3]">
          <h3 className="vdta-h4 text-[18px] mb-4">{frontmatter.contactBoxHeading || 'Contact VDTA'}</h3>
          <VdtaContactForm compact hideHeader override={frontmatter.contactForm} />
        </div>
      ) : null,
    'custom-card':
      frontmatter.customSidebarHeading || frontmatter.customSidebarBody ? (
        <div className="p-6 rounded-xl bg-[#f9fafd] border border-[#C2DFE3] space-y-2">
          {frontmatter.customSidebarHeading && (
            <h3 className="vdta-h4 text-[18px]">{frontmatter.customSidebarHeading}</h3>
          )}
          {frontmatter.customSidebarBody && <MarkdownText text={frontmatter.customSidebarBody} />}
        </div>
      ) : null,
  };

  const mainCol = (
    <div className={showSidebar ? 'lg:col-span-8 min-w-0' : 'max-w-[960px]'}>
      {mainOrder.map((id) => (
        <Fragment key={id}>{mainBlocks[id]}</Fragment>
      ))}
    </div>
  );

  const sidebarCol = showSidebar ? (
    <aside className="lg:col-span-4 space-y-6">
      {sidebarOrder.map((id) => (
        <Fragment key={id}>{sidebarBlocks[id]}</Fragment>
      ))}
    </aside>
  ) : null;

  return (
    <article className="w-full flex-1 py-12 px-[8%] max-lg:px-[5%]">
      {frontmatter.customCss?.trim() && <style>{frontmatter.customCss}</style>}
      <div className="mx-auto" style={{ maxWidth: 'var(--vdta-container-max)' }}>
        {showSidebar ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {sidebarLeft ? (
              <>
                {sidebarCol}
                {mainCol}
              </>
            ) : (
              <>
                {mainCol}
                {sidebarCol}
              </>
            )}
          </div>
        ) : (
          mainCol
        )}
      </div>
    </article>
  );
};
