import React, { Fragment, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import type { LoadedEvent } from '../types/content';
import { allEvents, siteConfig } from '../lib/content';
import { CroppedImage, resolveBlockOrder } from '../components/CroppedImage';
import { VdtaContactForm } from '../components/DynamicForm';
import { MarkdownText } from '../components/MarkdownText';

interface EventDetailPageProps {
  event: LoadedEvent;
}

const DEFAULT_EVENT_ORDER = ['back', 'header', 'featured-image', 'body'];
const DEFAULT_SIDEBAR_ORDER = ['recent-events', 'contact-box', 'custom-card'];

export const EventDetailPage: React.FC<EventDetailPageProps> = ({ event }) => {
  const { frontmatter, Content } = event;

  useEffect(() => {
    document.title = `${frontmatter.title}${siteConfig.titleSeparator ?? ' – '}${siteConfig.siteName}`;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [frontmatter]);

  const showSidebar = frontmatter.showSidebar === true;
  const sidebarLeft = frontmatter.sidebarPosition === 'left';
  const showRecent = frontmatter.showRecentEvents !== false;
  const recentCount = Math.max(1, Math.min(12, Number(frontmatter.recentEventsCount) || 5));
  const recentEvents = allEvents.filter((e) => e.frontmatter.slug !== frontmatter.slug).slice(0, recentCount);

  const mainOrder = resolveBlockOrder(frontmatter.layoutOrder, DEFAULT_EVENT_ORDER);
  const sidebarOrder = resolveBlockOrder(frontmatter.sidebarOrder, DEFAULT_SIDEBAR_ORDER);

  const mainBlocks: Record<string, React.ReactNode> = {
    back: (
      <div className="mb-8">
        <Link
          to={frontmatter.backLinkHref || '/events'}
          className="inline-flex items-center gap-2 text-[14px] text-[var(--vdta-color-primary)] hover:underline"
        >
          <ArrowLeft size={16} />
          <span>{frontmatter.backLinkLabel || 'Back to Events'}</span>
        </Link>
      </div>
    ),
    header: (
      <header className="mb-8">
        <h1 className="vdta-h1">{frontmatter.title}</h1>
        {frontmatter.showDate && frontmatter.date && (
          <time
            dateTime={frontmatter.date}
            className="block mt-3 text-sm text-[var(--vdta-color-text)]/70"
          >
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
        <div className="max-w-[960px]">
          <CroppedImage
            src={frontmatter.featuredImage}
            crop={frontmatter.featuredImageCrop}
            defaultAlt={frontmatter.title}
            defaultMaxHeight={480}
            className="my-6"
          />
        </div>
      ) : null,
    body: (
      <div className="vdta-mdx-prose max-w-[960px]">
        <Content />
      </div>
    ),
  };

  const sidebarBlocks: Record<string, React.ReactNode> = {
    'recent-events':
      showRecent && recentEvents.length > 0 ? (
        <div className="p-6 rounded-xl bg-[#f9fafd] border border-[#C2DFE3]">
          <h3 className="vdta-h4 text-[18px] mb-4">{frontmatter.recentEventsHeading || 'Recent Events'}</h3>
          <ul className="list-none m-0 p-0 space-y-3">
            {recentEvents.map((ev) => (
              <li key={ev.frontmatter.slug} className="border-b border-[#C2DFE3]/50 pb-2.5 last:border-0 last:pb-0">
                <Link
                  to={`/events/${ev.frontmatter.slug}`}
                  className="text-sm font-medium text-[var(--vdta-color-text)] hover:text-[var(--vdta-color-primary)] no-underline block"
                >
                  {ev.frontmatter.title}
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
    <div className={showSidebar ? 'lg:col-span-8 min-w-0' : ''}>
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
