import type { Root } from 'react-dom/client';
import { App } from './App';
import { connectCmsPreview, replaceContents } from './cmsPreviewClient';
import { applyDesign, design } from './design/siteDesign';
import { compileBody } from './draftBody';
import { allEvents, allPages, siteConfig, themeConfig } from './lib/content';
import { applyThemeToDocument } from './lib/themeEngine';
import type { LoadedEvent, LoadedPage } from './types/content';

export function startPreview(root: Root) {
  let latest = 0;
  connectCmsPreview(async ({ collection, file, path, data }) => {
    const turn = ++latest;
    const { body, ...frontmatter } = data;
    const Content = (await compileBody(String(body ?? ''))) ?? (() => null);
    if (turn !== latest) return; // A newer draft arrived while this one compiled.

    let route = window.location.pathname;
    if (file === 'site') replaceContents(siteConfig, frontmatter);
    if (file === 'theme') replaceContents(themeConfig, frontmatter);
    if (file === 'design') replaceContents(design, frontmatter);
    if (collection === 'pages' || collection === 'events') {
      const list: (LoadedPage | LoadedEvent)[] = collection === 'pages' ? allPages : allEvents;
      const filePath = `/${path.replace(/^\//, '')}`;
      const fileSlug = filePath.split('/').pop()!.replace(/\.mdx$/, '');
      const slug = String(frontmatter.slug || fileSlug).replace(/^\/+|\/+$/g, '');
      const item = { frontmatter: { ...frontmatter, slug }, Content, filePath } as LoadedPage | LoadedEvent;
      const index = list.findIndex((entry) => entry.filePath === filePath);
      if (index < 0) list.push(item);
      else list[index] = item;
      route = collection === 'events' ? `/events/${slug}` : slug === 'home' ? '/' : `/${slug}`;
    }

    applyThemeToDocument(themeConfig, siteConfig);
    applyDesign();
    root.render(<App previewRoute={route} />);
  });
}
