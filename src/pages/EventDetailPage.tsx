import React, { Fragment, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import type { LoadedEvent } from '../types/content';
import { siteConfig } from '../lib/content';
import { CroppedImage, resolveBlockOrder } from '../components/CroppedImage';

interface EventDetailPageProps {
  event: LoadedEvent;
}

const DEFAULT_EVENT_ORDER = ['back', 'header', 'featured-image', 'body'];

export const EventDetailPage: React.FC<EventDetailPageProps> = ({ event }) => {
  const { frontmatter, Content } = event;

  useEffect(() => {
    document.title = `${frontmatter.title}${siteConfig.titleSeparator ?? ' – '}${siteConfig.siteName}`;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [frontmatter]);

  const order = resolveBlockOrder(frontmatter.layoutOrder, DEFAULT_EVENT_ORDER);

  const blocks: Record<string, React.ReactNode> = {
    back: (
      <div className="mb-8">
        <Link
          to="/events"
          className="inline-flex items-center gap-2 text-[14px] text-[var(--vdta-color-primary)] hover:underline"
        >
          <ArrowLeft size={16} />
          <span>Back to Events</span>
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
    'featured-image': frontmatter.featuredImage ? (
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

  return (
    <article className="w-full flex-1 py-12 px-[8%] max-lg:px-[5%]">
      {frontmatter.customCss?.trim() && <style>{frontmatter.customCss}</style>}

      <div className="mx-auto" style={{ maxWidth: 'var(--vdta-container-max)' }}>
        {order.map((id) => (
          <Fragment key={id}>{blocks[id]}</Fragment>
        ))}
      </div>
    </article>
  );
};
