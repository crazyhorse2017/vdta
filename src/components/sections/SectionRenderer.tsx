import React from 'react';
import { Link } from 'react-router-dom';
import { FileDown } from 'lucide-react';
import type {
  BannerHeroSectionData,
  BoardGridSectionData,
  CenteredTextSectionData,
  EventsFeedSectionData,
  LoadedEvent,
  MapSplitSectionData,
  PageSectionData,
  ProfileCardSectionData,
  RichContentSectionData,
  SectionStyleConfig,
  SplitHeroSectionData,
} from '../../types/content';
import { getEventsByCategory } from '../../lib/content';
import { ActionButton } from '../ActionButton';
import { IconLinkList } from '../IconLinkList';
import { MarkdownText } from '../MarkdownText';

function parsePaddingShorthand(value?: string): {
  top?: string;
  right?: string;
  bottom?: string;
  left?: string;
} {
  if (!value) return {};
  const parts = value.trim().split(/\s+/);
  if (parts.length === 1) {
    return { left: parts[0], right: parts[0] };
  }
  if (parts.length === 2) {
    return { top: parts[0], bottom: parts[0], left: parts[1], right: parts[1] };
  }
  if (parts.length === 3) {
    return { top: parts[0], left: parts[1], right: parts[1], bottom: parts[2] };
  }
  return { top: parts[0], right: parts[1], bottom: parts[2], left: parts[3] };
}

function buildSectionVars(style?: SectionStyleConfig): React.CSSProperties {
  const desktopPad = parsePaddingShorthand(style?.paddingXDesktop);
  const tabletPad = parsePaddingShorthand(style?.paddingXTablet);

  return {
    backgroundColor: style?.backgroundColor || undefined,
    color: style?.textColor || undefined,
    '--sec-mt-desktop': style?.marginTopDesktop || '0px',
    '--sec-mt-mobile': style?.marginTopMobile || style?.marginTopDesktop || '0px',
    '--sec-mb': style?.marginBottom || '0px',
    '--sec-pt': style?.paddingTop || desktopPad.top || '0px',
    '--sec-pb': style?.paddingBottom || desktopPad.bottom || '0px',
    '--sec-pl-desktop': desktopPad.left || '0px',
    '--sec-pr-desktop': desktopPad.right || '0px',
    '--sec-pl-tablet': tabletPad.left || '0px',
    '--sec-pr-tablet': tabletPad.right || '0px',
    '--sec-minh-desktop': style?.minHeightDesktop || 'auto',
    '--sec-minh-tablet': style?.minHeightTablet || 'auto',
    '--sec-minh-mobile': style?.minHeightMobile || 'auto',
  } as React.CSSProperties;
}

function Heading({
  tag = 'h2',
  text,
  color,
  desktopSizeOverride,
  className = '',
}: {
  tag?: 'h1' | 'h2' | 'h3';
  text?: string;
  color?: string;
  desktopSizeOverride?: string;
  className?: string;
}) {
  if (!text) return null;
  const cls = `${tag === 'h1' ? 'vdta-h1' : tag === 'h2' ? 'vdta-h2' : 'vdta-h3'} ${className}`;
  const style = {
    color: color || undefined,
    ...(desktopSizeOverride ? { '--vdta-h1-override': desktopSizeOverride } : {}),
  } as React.CSSProperties;

  if (tag === 'h1') return <h1 className={cls} style={style}>{text}</h1>;
  if (tag === 'h3') return <h3 className={cls} style={style}>{text}</h3>;
  return <h2 className={cls} style={style}>{text}</h2>;
}

function EventCardsGrid({
  events,
  columnsDesktop = 3,
  readMoreLabel = 'Read More',
}: {
  events: LoadedEvent[];
  columnsDesktop?: number;
  readMoreLabel?: string;
}) {
  const colClass =
    columnsDesktop === 1
      ? 'lg:grid-cols-1'
      : columnsDesktop === 2
      ? 'lg:grid-cols-2'
      : columnsDesktop === 4
      ? 'lg:grid-cols-4'
      : 'lg:grid-cols-3';

  return (
    <div className={`mt-10 grid grid-cols-1 md:grid-cols-2 ${colClass} gap-8 text-left`}>
      {events.map((event) => (
        <article
          key={event.frontmatter.slug}
          className="flex flex-col bg-white border border-[#C2DFE3]/70 overflow-hidden transition-shadow duration-200 hover:shadow-md"
        >
          {event.frontmatter.featuredImage && (
            <Link
              to={`/events/${event.frontmatter.slug}`}
              className="block overflow-hidden aspect-[4/3] bg-slate-100"
            >
              <img
                src={event.frontmatter.featuredImage}
                alt={event.frontmatter.title}
                className="w-full h-full object-cover vdta-img-zoom"
                loading="lazy"
              />
            </Link>
          )}
          <div className="p-6 flex flex-col flex-1">
            <h4 className="vdta-h4 mb-3" style={{ color: 'var(--vdta-color-primary)' }}>
              <Link
                to={`/events/${event.frontmatter.slug}`}
                className="hover:underline"
              >
                {event.frontmatter.title}
              </Link>
            </h4>
            {event.frontmatter.summary && (
              <p className="vdta-body text-[14px] mb-5 flex-1">
                {event.frontmatter.summary}
              </p>
            )}
            <div>
              <Link
                to={`/events/${event.frontmatter.slug}`}
                className="inline-flex items-center text-[14px] font-medium text-[var(--vdta-color-primary)] hover:underline"
              >
                {readMoreLabel} &rarr;
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

const SplitHeroSection: React.FC<{ data: SplitHeroSectionData }> = ({ data }) => {
  const imageOnLeft = data.imageSide === 'left';
  const styleVars = {
    ...buildSectionVars(data.style),
    '--split-left-w': data.leftColumnWidth || '50%',
    '--split-right-w': data.rightColumnWidth || '50%',
    '--split-content-pad-desktop': data.contentPaddingDesktop || '0',
    '--split-content-pad-tablet': data.contentPaddingTablet || '0 5%',
    '--split-content-pad-mobile': data.contentPaddingMobile || '24px 5%',
    '--split-body-pr-desktop': data.bodyPaddingRightDesktop || '0',
    '--split-img-minh-tablet': data.imageMinHeightTablet || '280px',
    '--split-img-minh-mobile': data.imageMinHeightMobile || '350px',
  } as React.CSSProperties;

  const visibleButtons = (data.buttons ?? []).filter((b) => b.visible !== false);

  const textColumn = (
    <div
      className={`vdta-split-content ${
        imageOnLeft ? 'vdta-split-col-right' : 'vdta-split-col-left'
      }`}
    >
      <div className="flex flex-col gap-[20px]">
        <Heading
          tag={data.headingTag || 'h1'}
          text={data.heading}
          color={data.headingColor}
          desktopSizeOverride={data.headingSizeDesktop}
        />

        {data.bodyRichText && (
          <div className="vdta-split-body-pad">
            <MarkdownText text={data.bodyRichText} />
          </div>
        )}

        <IconLinkList items={data.iconLinks} marginTop={data.iconListMarginTop} />

        {visibleButtons.length > 0 && (
          <div
            className="flex flex-wrap items-center gap-4 max-md:flex-col max-md:items-stretch"
            style={{ marginTop: data.buttonsMarginTop || '0px' }}
          >
            {visibleButtons.map((btn, idx) => (
              <ActionButton key={`${btn.label}-${idx}`} button={btn} />
            ))}
          </div>
        )}

        {data.subSectionHeading && (
          <h4
            className="vdta-h4"
            style={{
              marginTop: data.subSectionHeadingMarginTop || '8%',
              color: 'var(--vdta-color-text)',
            }}
          >
            {data.subSectionHeading}
          </h4>
        )}

        <IconLinkList items={data.subIconLinks} marginTop="4px" />
      </div>
    </div>
  );

  const imageColumn = (
    <div className={imageOnLeft ? 'vdta-split-col-left' : 'vdta-split-col-right'}>
      <div
        role={data.imageAlt ? 'img' : undefined}
        aria-label={data.imageAlt || undefined}
        className="vdta-split-image-panel"
        style={{
          backgroundImage: data.image ? `url('${data.image}')` : undefined,
          backgroundSize: data.imageFit || 'cover',
          backgroundPosition: data.imagePosition || 'center center',
        }}
      />
    </div>
  );

  return (
    <section
      id={data.style?.id}
      style={styleVars}
      className={`vdta-section ${data.style?.customClass || ''}`}
    >
      <div
        className="vdta-split-grid"
        data-reverse-mobile={data.reverseOnMobile ? 'true' : 'false'}
      >
        {imageOnLeft ? (
          <>
            {imageColumn}
            {textColumn}
          </>
        ) : (
          <>
            {textColumn}
            {imageColumn}
          </>
        )}
      </div>
    </section>
  );
};

const BannerHeroSection: React.FC<{ data: BannerHeroSectionData }> = ({ data }) => {
  const styleVars = {
    ...buildSectionVars(data.style),
    '--banner-pos-desktop': data.backgroundPositionDesktop || 'center center',
    '--banner-pos-mobile': data.backgroundPositionMobile || 'center center',
    '--banner-sub-px-desktop': data.subtitlePaddingXDesktop || '15%',
    backgroundImage: data.backgroundImage ? `url('${data.backgroundImage}')` : undefined,
  } as React.CSSProperties;

  const visibleButtons = (data.buttons ?? []).filter((b) => b.visible !== false);

  return (
    <section
      id={data.style?.id}
      style={styleVars}
      className={`vdta-section vdta-banner-bg flex items-center justify-center text-center overflow-hidden ${
        data.style?.customClass || ''
      }`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundColor: data.overlayColor || 'var(--vdta-color-hero-overlay)',
          opacity: data.overlayOpacity ?? 0.6,
        }}
      />

      <div
        className="relative z-10 w-full mx-auto flex flex-col items-center gap-[20px] py-12"
        style={{ maxWidth: data.innerMaxWidth || '700px' }}
      >
        <Heading
          tag={data.headingTag || 'h1'}
          text={data.heading}
          color={data.headingColor || '#FFFFFF'}
        />

        {data.subtitle && (
          <p
            className="vdta-subtitle vdta-banner-subtitle m-0"
            style={{ color: data.subtitleColor || '#FFFFFF' }}
          >
            {data.subtitle}
          </p>
        )}

        {visibleButtons.length > 0 && (
          <div className="flex flex-wrap justify-center gap-4 mt-2">
            {visibleButtons.map((btn, idx) => (
              <ActionButton key={`${btn.label}-${idx}`} button={btn} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

const CenteredTextSection: React.FC<{ data: CenteredTextSectionData }> = ({ data }) => {
  const styleVars = buildSectionVars(data.style);
  const alignClass =
    data.textAlign === 'left'
      ? 'text-left items-start'
      : data.textAlign === 'right'
      ? 'text-right items-end'
      : 'text-center items-center';

  const events =
    data.showEventsFromCategory && data.showEventsFromCategory !== 'none'
      ? getEventsByCategory(data.showEventsFromCategory)
      : [];

  const visibleButtons = (data.buttons ?? []).filter((b) => b.visible !== false);

  return (
    <section
      id={data.style?.id}
      style={styleVars}
      className={`vdta-section flex flex-col justify-center ${data.style?.customClass || ''}`}
    >
      <div
        className={`w-full mx-auto flex flex-col gap-[20px] ${alignClass}`}
        style={{ maxWidth: data.innerMaxWidth || '820px' }}
      >
        <Heading
          tag={data.headingTag || 'h2'}
          text={data.heading}
          color={data.headingColor}
        />

        {data.bodyRichText && <MarkdownText text={data.bodyRichText} />}

        {data.showEventsFromCategory && data.showEventsFromCategory !== 'none' && (
          events.length > 0 ? (
            <div className="w-full">
              <EventCardsGrid events={events} />
            </div>
          ) : (
            data.emptyEventsText && (
              <p className="vdta-body m-0">{data.emptyEventsText}</p>
            )
          )
        )}

        {visibleButtons.length > 0 && (
          <div className="flex flex-wrap justify-center gap-4 mt-2">
            {visibleButtons.map((btn, idx) => (
              <ActionButton key={`${btn.label}-${idx}`} button={btn} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

const BoardGridSection: React.FC<{ data: BoardGridSectionData }> = ({ data }) => {
  const styleVars = buildSectionVars(data.style);
  const members = (data.members ?? []).filter((m) => m.visible !== false);

  const lgCols =
    data.columnsDesktop === 1
      ? 'lg:grid-cols-1'
      : data.columnsDesktop === 2
      ? 'lg:grid-cols-2'
      : data.columnsDesktop === 4
      ? 'lg:grid-cols-4'
      : 'lg:grid-cols-3';

  const mdCols =
    data.columnsTablet === 1
      ? 'md:grid-cols-1'
      : data.columnsTablet === 3
      ? 'md:grid-cols-3'
      : 'md:grid-cols-2';

  return (
    <section
      id={data.style?.id}
      style={styleVars}
      className={`vdta-section ${data.style?.customClass || ''}`}
    >
      <div
        className="mx-auto text-center max-md:text-left flex flex-col gap-[20px]"
        style={{ maxWidth: data.headerMaxWidth || '720px' }}
      >
        <Heading
          tag={data.headingTag || 'h2'}
          text={data.heading}
          color={data.headingColor}
        />
        {data.intro && <MarkdownText text={data.intro} />}
      </div>

      {members.length > 0 && (
        <div
          className={`mt-[4%] max-md:mt-10 grid grid-cols-1 ${mdCols} ${lgCols} gap-x-[6%] gap-y-12`}
        >
          {members.map((member, idx) => (
            <div key={`${member.name}-${idx}`} className="text-center flex flex-col items-center">
              {member.photo && (
                <div
                  className="w-full aspect-square overflow-hidden mb-[15px] bg-slate-100"
                  style={{ borderRadius: data.imageBorderRadius || '0px' }}
                >
                  <img
                    src={member.photo}
                    alt={member.photoAlt || member.name}
                    loading="lazy"
                    className={`w-full h-full object-cover object-top ${
                      data.imageHoverZoom !== false ? 'vdta-img-zoom' : ''
                    }`}
                  />
                </div>
              )}
              <h4
                className="vdta-h4 mb-[15px]"
                style={{ color: data.nameColor || 'var(--vdta-color-primary)' }}
              >
                {member.name}
              </h4>
              <p
                className="vdta-body m-0"
                style={{ color: data.roleColor || 'var(--vdta-color-text)' }}
              >
                {member.role}
              </p>
              {member.bio && (
                <p className="vdta-body text-sm mt-2 opacity-85">{member.bio}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

const ProfileCardSection: React.FC<{ data: ProfileCardSectionData }> = ({ data }) => {
  const styleVars = buildSectionVars(data.style);
  const photoWidth = `${data.photoWidthPercent ?? 70}%`;

  return (
    <section
      id={data.style?.id}
      style={styleVars}
      className={`vdta-section ${data.style?.customClass || ''}`}
    >
      <div
        className="mx-auto text-center flex flex-col items-center"
        style={{ maxWidth: data.innerMaxWidth || '600px' }}
      >
        {data.photo && (
          <div
            className="mx-auto overflow-hidden mb-[15px]"
            style={{
              width: photoWidth,
              borderRadius: data.photoBorderRadius || '0px',
            }}
          >
            <img
              src={data.photo}
              alt={data.photoAlt || data.name || ''}
              className={`w-full h-auto block ${
                data.imageHoverZoom !== false ? 'vdta-img-zoom' : ''
              }`}
            />
          </div>
        )}

        {data.name && (
          <h4
            className="vdta-h4 mb-[15px]"
            style={{ color: data.nameColor || 'var(--vdta-color-text)' }}
          >
            {data.name}
          </h4>
        )}

        <div className="vdta-body space-y-4">
          {(data.lines ?? []).map((line, idx) => (
            <p key={idx} className="m-0">
              {line}
            </p>
          ))}

          {(data.phone || data.email) && (
            <p className="m-0">
              {data.phone && (
                <>
                  {data.phoneLabel}
                  {data.makeContactLinksClickable ? (
                    <a
                      href={`tel:${data.phone.replace(/[^\d+]/g, '')}`}
                      className="hover:underline"
                    >
                      {data.phone}
                    </a>
                  ) : (
                    data.phone
                  )}
                </>
              )}
              {data.phone && data.email && <br />}
              {data.email && (
                <>
                  {data.emailLabel}
                  {data.makeContactLinksClickable ? (
                    <a href={`mailto:${data.email}`} className="hover:underline">
                      {data.email}
                    </a>
                  ) : (
                    data.email
                  )}
                </>
              )}
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

const MapSplitSection: React.FC<{ data: MapSplitSectionData }> = ({ data }) => {
  const mapOnLeft = (data.mapSide || 'left') === 'left';
  const styleVars = {
    ...buildSectionVars(data.style),
    '--split-left-w': data.leftColumnWidth || '56.973%',
    '--split-right-w': data.rightColumnWidth || '43.027%',
    '--map-h-desktop': data.mapHeightDesktop || '730px',
    '--map-h-tablet': data.mapHeightTablet || '360px',
    '--map-h-mobile': data.mapHeightMobile || '275px',
    '--map-content-pl-desktop': data.contentPaddingLeftDesktop || '20%',
  } as React.CSSProperties;

  const mapColumn = (
    <div className={mapOnLeft ? 'vdta-split-col-left' : 'vdta-split-col-right'}>
      <iframe
        src={data.mapEmbedUrl}
        title={data.mapTitle || 'Location map'}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="vdta-map-iframe"
      />
    </div>
  );

  const addressColumn = (
    <div
      className={`${
        mapOnLeft ? 'vdta-split-col-right' : 'vdta-split-col-left'
      } flex flex-col justify-center vdta-map-content`}
    >
      <Heading
        tag={data.headingTag || 'h1'}
        text={data.heading}
        color={data.headingColor}
      />
      {data.addressLabel && (
        <h4
          className="vdta-h4 mt-[8%] max-md:mt-6"
          style={{ color: 'var(--vdta-color-text)' }}
        >
          {data.addressLabel}
        </h4>
      )}
      {data.addressLines && data.addressLines.length > 0 && (
        <div className="vdta-body mt-2 space-y-1">
          {data.addressLines.map((line, idx) => (
            <p key={idx} className="m-0">
              {line}
            </p>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <section
      id={data.style?.id}
      style={styleVars}
      className={`vdta-section ${data.style?.customClass || ''}`}
    >
      <div
        className="vdta-split-grid"
        data-reverse-mobile={data.reverseOnMobile ? 'true' : 'false'}
      >
        {mapOnLeft ? (
          <>
            {mapColumn}
            {addressColumn}
          </>
        ) : (
          <>
            {addressColumn}
            {mapColumn}
          </>
        )}
      </div>
    </section>
  );
};

const EventsFeedSection: React.FC<{ data: EventsFeedSectionData }> = ({ data }) => {
  const styleVars = buildSectionVars(data.style);
  const events = data.showCards !== false ? getEventsByCategory(data.category || 'all') : [];

  return (
    <section
      id={data.style?.id}
      style={styleVars}
      className={`vdta-section ${data.style?.customClass || ''}`}
    >
      <div
        className="mx-auto text-center max-md:text-left flex flex-col gap-[20px]"
        style={{ maxWidth: data.innerMaxWidth || '820px' }}
      >
        <Heading
          tag={data.headingTag || 'h2'}
          text={data.heading}
          color={data.headingColor}
        />
        {data.subtitle && <p className="vdta-body m-0">{data.subtitle}</p>}
      </div>

      {events.length > 0 ? (
        <div className="mx-auto" style={{ maxWidth: 'var(--vdta-container-max)' }}>
          <EventCardsGrid
            events={events}
            columnsDesktop={data.columnsDesktop || 3}
            readMoreLabel={data.readMoreLabel || 'Read More'}
          />
        </div>
      ) : (
        data.emptyMessage && (
          <p className="vdta-body text-center mt-8">{data.emptyMessage}</p>
        )
      )}
    </section>
  );
};

const RichContentSection: React.FC<{ data: RichContentSectionData }> = ({ data }) => {
  const styleVars = buildSectionVars(data.style);
  const alignClass =
    data.textAlign === 'center'
      ? 'text-center items-center'
      : data.textAlign === 'right'
      ? 'text-right items-end'
      : 'text-left items-start';

  const visibleButtons = (data.buttons ?? []).filter((b) => b.visible !== false);

  return (
    <section
      id={data.style?.id}
      style={styleVars}
      className={`vdta-section ${data.style?.customClass || ''}`}
    >
      <div
        className={`mx-auto flex flex-col gap-5 ${alignClass}`}
        style={{ maxWidth: data.innerMaxWidth || '960px' }}
      >
        {data.showDivider && (
          <hr
            className="w-full border-0 h-[1px] my-2"
            style={{ backgroundColor: data.dividerColor || 'var(--vdta-color-divider)' }}
          />
        )}

        <Heading tag={data.headingTag || 'h2'} text={data.heading} />
        {data.content && <MarkdownText text={data.content} />}

        {data.documentFile && (
          <a
            href={data.documentFile}
            download
            target="_blank"
            rel="noopener noreferrer"
            className="vdta-btn gap-2"
            style={
              {
                '--btn-bg': 'var(--vdta-btn-primary-bg)',
                '--btn-text': 'var(--vdta-btn-primary-text)',
                '--btn-border': 'var(--vdta-color-accent)',
                '--btn-hover-bg': 'transparent',
                '--btn-hover-text': 'var(--vdta-color-text)',
              } as React.CSSProperties
            }
          >
            <FileDown size={16} />
            <span>{data.documentLabel || 'Download Document'}</span>
          </a>
        )}

        {visibleButtons.length > 0 && (
          <div className="flex flex-wrap gap-4">
            {visibleButtons.map((btn, idx) => (
              <ActionButton key={`${btn.label}-${idx}`} button={btn} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export const SectionRenderer: React.FC<{ section: PageSectionData; index: number }> = ({
  section,
  index,
}) => {
  if (section.style?.visible === false) return null;

  const customCss = section.style?.customCss?.trim();

  let rendered: React.ReactNode = null;
  switch (section.type) {
    case 'splitHero':
      rendered = <SplitHeroSection data={section} />;
      break;
    case 'bannerHero':
      rendered = <BannerHeroSection data={section} />;
      break;
    case 'centeredText':
      rendered = <CenteredTextSection data={section} />;
      break;
    case 'boardGrid':
      rendered = <BoardGridSection data={section} />;
      break;
    case 'profileCard':
      rendered = <ProfileCardSection data={section} />;
      break;
    case 'mapSplit':
      rendered = <MapSplitSection data={section} />;
      break;
    case 'eventsFeed':
      rendered = <EventsFeedSection data={section} />;
      break;
    case 'richContent':
      rendered = <RichContentSection data={section} />;
      break;
    default:
      return null;
  }

  return (
    <React.Fragment key={`section-${section.type}-${section.style?.id || index}`}>
      {customCss && <style>{customCss}</style>}
      {rendered}
    </React.Fragment>
  );
};
