import type {
  BoardDirectoryMember,
  DynamicFormConfig,
  EventFrontmatter,
  LoadedEvent,
  LoadedNews,
  LoadedPage,
  MdxComponent,
  NewsFrontmatter,
  PageFrontmatter,
  ResourceItem,
  SiteConfig,
  ThemeConfig,
} from '../types/content';
import * as themeModule from '../../content/settings/theme.mdx';
import * as siteModule from '../../content/settings/site.mdx';
import contactFormJson from '../../content/forms/contact-form.json';
import membershipFormJson from '../../content/forms/membership-application.json';

interface RawMdxModule {
  default: MdxComponent;
  frontmatter?: Record<string, unknown>;
}

const pageModules = import.meta.glob<RawMdxModule>('/content/pages/*.mdx', { eager: true });
const eventModules = import.meta.glob<RawMdxModule>('/content/events/*.mdx', { eager: true });
const newsModules = import.meta.glob<RawMdxModule>('/content/news/*.mdx', { eager: true });
const customFormModules = import.meta.glob<{ default?: DynamicFormConfig } & DynamicFormConfig>(
  '/content/forms/custom/*.json',
  { eager: true }
);
const resourceModules = import.meta.glob<{ default?: ResourceItem } & ResourceItem>(
  '/content/resources/*.json',
  { eager: true }
);
const boardModules = import.meta.glob<{ default?: BoardDirectoryMember } & BoardDirectoryMember>(
  '/content/board/*.json',
  { eager: true }
);

export const themeConfig = (themeModule.frontmatter ?? {}) as unknown as ThemeConfig;
export const siteConfig = (siteModule.frontmatter ?? {}) as unknown as SiteConfig;
export const contactFormDefaults = (contactFormJson ?? {}) as DynamicFormConfig;
export const membershipFormDefaults = (membershipFormJson ?? {}) as DynamicFormConfig;

export const allPages: LoadedPage[] = Object.entries(pageModules)
  .map(([filePath, mod]) => {
    const fm = (mod.frontmatter ?? {}) as unknown as PageFrontmatter;
    const filenameSlug = filePath.split('/').pop()?.replace(/\.mdx$/, '') ?? '';
    return {
      frontmatter: {
        ...fm,
        slug: (fm.slug || filenameSlug).replace(/^\/+|\/+$/g, ''),
      },
      Content: mod.default,
      filePath,
    };
  })
  .filter((page) => page.frontmatter.published !== false);

export const allEvents: LoadedEvent[] = Object.entries(eventModules)
  .map(([filePath, mod]) => {
    const fm = (mod.frontmatter ?? {}) as unknown as EventFrontmatter;
    const filenameSlug = filePath.split('/').pop()?.replace(/\.mdx$/, '') ?? '';
    return {
      frontmatter: {
        ...fm,
        slug: (fm.slug || filenameSlug).replace(/^\/+|\/+$/g, ''),
      },
      Content: mod.default,
      filePath,
    };
  })
  .filter((event) => event.frontmatter.published !== false)
  .sort((a, b) => {
    const dateA = a.frontmatter.date ? new Date(a.frontmatter.date).getTime() : 0;
    const dateB = b.frontmatter.date ? new Date(b.frontmatter.date).getTime() : 0;
    return dateB - dateA;
  });

export const allNews: LoadedNews[] = Object.entries(newsModules)
  .map(([filePath, mod]) => {
    const fm = (mod.frontmatter ?? {}) as unknown as NewsFrontmatter;
    const filenameSlug = filePath.split('/').pop()?.replace(/\.mdx$/, '') ?? '';
    return {
      frontmatter: {
        ...fm,
        slug: (fm.slug || filenameSlug).replace(/^\/+|\/+$/g, ''),
      },
      Content: mod.default,
      filePath,
    };
  })
  .filter((post) => post.frontmatter.published !== false)
  .sort((a, b) => {
    const dateA = a.frontmatter.date ? new Date(a.frontmatter.date).getTime() : 0;
    const dateB = b.frontmatter.date ? new Date(b.frontmatter.date).getTime() : 0;
    return dateB - dateA;
  });

export const allCustomForms: DynamicFormConfig[] = Object.entries(customFormModules)
  .map(([filePath, mod]) => {
    const data = (mod?.default ?? mod ?? {}) as DynamicFormConfig;
    const fallbackSlug = filePath.split('/').pop()?.replace(/\.json$/i, '') || 'custom-form';
    return {
      ...data,
      formType: String(data.formType || fallbackSlug).trim().toLowerCase(),
    };
  })
  .filter((f) => f.published !== false);

export const allResources: ResourceItem[] = Object.entries(resourceModules)
  .map(([filePath, mod]) => {
    const data = (mod?.default ?? mod ?? {}) as ResourceItem;
    const fallbackSlug = filePath.split('/').pop()?.replace(/\.json$/i, '') || 'resource';
    return { ...data, slug: data.slug || fallbackSlug };
  })
  .filter((r) => r.published !== false)
  .sort((a, b) => (Number(a.order) || 99) - (Number(b.order) || 99));

export const allBoardMembers: BoardDirectoryMember[] = Object.entries(boardModules)
  .map(([filePath, mod]) => {
    const data = (mod?.default ?? mod ?? {}) as BoardDirectoryMember;
    const fallbackSlug = filePath.split('/').pop()?.replace(/\.json$/i, '') || 'member';
    return { ...data, slug: data.slug || fallbackSlug };
  })
  .filter((m) => m.visible !== false)
  .sort((a, b) => (Number(a.order) || 99) - (Number(b.order) || 99));

export function getPageBySlug(slug: string): LoadedPage | undefined {
  const normalized = slug.replace(/^\/+|\/+$/g, '') || 'home';
  return allPages.find((p) => p.frontmatter.slug.toLowerCase() === normalized.toLowerCase());
}

export function getEventBySlug(slug: string): LoadedEvent | undefined {
  const normalized = slug.replace(/^\/+|\/+$/g, '');
  return allEvents.find((e) => e.frontmatter.slug.toLowerCase() === normalized.toLowerCase());
}

export function getNewsBySlug(slug: string): LoadedNews | undefined {
  const normalized = slug.replace(/^\/+|\/+$/g, '');
  return allNews.find((n) => n.frontmatter.slug.toLowerCase() === normalized.toLowerCase());
}

export function getCustomFormBySlug(slug: string): DynamicFormConfig | undefined {
  const normalized = slug.replace(/^\/+|\/+$/g, '').toLowerCase();
  return allCustomForms.find((f) => (f.formType || '').toLowerCase() === normalized);
}

export function getEventsByCategory(
  category?: 'none' | 'all' | 'events' | 'recent-events' | 'meetings'
): LoadedEvent[] {
  if (!category || category === 'none') return [];
  if (category === 'all') return allEvents;
  return allEvents.filter((e) => e.frontmatter.category === category);
}
