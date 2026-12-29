import type {
  EventFrontmatter,
  LoadedEvent,
  LoadedPage,
  MdxComponent,
  PageFrontmatter,
  SiteConfig,
  ThemeConfig,
} from '../types/content';
import * as themeModule from '../../content/settings/theme.mdx';
import * as siteModule from '../../content/settings/site.mdx';

interface RawMdxModule {
  default: MdxComponent;
  frontmatter?: Record<string, unknown>;
}

const pageModules = import.meta.glob<RawMdxModule>('/content/pages/*.mdx', {
  eager: true,
});

const eventModules = import.meta.glob<RawMdxModule>('/content/events/*.mdx', {
  eager: true,
});

export const themeConfig = (themeModule.frontmatter ?? {}) as unknown as ThemeConfig;
export const siteConfig = (siteModule.frontmatter ?? {}) as unknown as SiteConfig;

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

export function getPageBySlug(slug: string): LoadedPage | undefined {
  const normalized = slug.replace(/^\/+|\/+$/g, '') || 'home';
  return allPages.find((p) => p.frontmatter.slug.toLowerCase() === normalized.toLowerCase());
}

export function getEventBySlug(slug: string): LoadedEvent | undefined {
  const normalized = slug.replace(/^\/+|\/+$/g, '');
  return allEvents.find((e) => e.frontmatter.slug.toLowerCase() === normalized.toLowerCase());
}

export function getEventsByCategory(
  category?: 'none' | 'all' | 'events' | 'recent-events' | 'meetings'
): LoadedEvent[] {
  if (!category || category === 'none') return [];
  if (category === 'all') return allEvents;
  return allEvents.filter((e) => e.frontmatter.category === category);
}
