import React, { useEffect } from 'react';
import { BrowserRouter, MemoryRouter, Route, Routes, useParams } from 'react-router-dom';
import { MDXProvider } from '@mdx-js/react';
import {
  allPages,
  getEventBySlug,
  getPageBySlug,
  siteConfig,
  themeConfig,
} from './lib/content';
import { applyThemeToDocument } from './lib/themeEngine';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CmsPage } from './pages/CmsPage';
import { EventDetailPage } from './pages/EventDetailPage';
import { NotFoundPage } from './pages/NotFoundPage';

const EventSlugRoute: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const event = slug ? getEventBySlug(slug) : undefined;
  if (!event) return <NotFoundPage />;
  return <EventDetailPage event={event} />;
};

const DynamicSlugRoute: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  if (!slug) return <NotFoundPage />;

  const page = getPageBySlug(slug);
  if (page) return <CmsPage page={page} />;

  const event = getEventBySlug(slug);
  if (event) return <EventDetailPage event={event} />;

  return <NotFoundPage />;
};

/** `previewRoute` is set only by the editor's live preview, whose frame may not change its address. */
export const App: React.FC<{ previewRoute?: string }> = ({ previewRoute }) => {
  useEffect(() => {
    applyThemeToDocument(themeConfig, siteConfig);
  }, []);

  const homePage = getPageBySlug('home');

  const site = (
    <div className="min-h-screen flex flex-col bg-[var(--vdta-color-page-bg)] text-[var(--vdta-color-text)]">
      <Header site={siteConfig} />

      <main className="flex-1 flex flex-col w-full">
        <Routes>
          <Route
            path="/"
            element={homePage ? <CmsPage page={homePage} /> : <NotFoundPage />}
          />

          {allPages
            .filter((p) => p.frontmatter.slug !== 'home')
            .map((page) => (
              <Route
                key={page.frontmatter.slug}
                path={`/${page.frontmatter.slug}`}
                element={<CmsPage page={page} />}
              />
            ))}

          <Route path="/events/:slug" element={<EventSlugRoute />} />
          <Route path="/:slug" element={<DynamicSlugRoute />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer site={siteConfig} />
    </div>
  );

  return (
    <MDXProvider>
      {previewRoute ? (
        <MemoryRouter key={previewRoute} initialEntries={[previewRoute]}>
          {site}
        </MemoryRouter>
      ) : (
        <BrowserRouter>{site}</BrowserRouter>
      )}
    </MDXProvider>
  );
};

export default App;
