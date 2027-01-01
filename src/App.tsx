import React, { useEffect } from 'react';
import { BrowserRouter, MemoryRouter, Route, Routes, useParams } from 'react-router-dom';
import { MDXProvider } from '@mdx-js/react';
import {
  allPages,
  getCustomFormBySlug,
  getEventBySlug,
  getNewsBySlug,
  getPageBySlug,
  siteConfig,
  themeConfig,
} from './lib/content';
import { applyThemeToDocument } from './lib/themeEngine';
import { mdxComponents } from './components/MdxComponents';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CmsPage } from './pages/CmsPage';
import { EventDetailPage } from './pages/EventDetailPage';
import { NewsDetailPage } from './pages/NewsDetailPage';
import { CustomFormPage } from './pages/CustomFormPage';
import { NotFoundPage } from './pages/NotFoundPage';

const EventSlugRoute: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const event = slug ? getEventBySlug(slug) : undefined;
  if (!event) return <NotFoundPage />;
  return <EventDetailPage event={event} />;
};

const NewsSlugRoute: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getNewsBySlug(slug) : undefined;
  if (!post) return <NotFoundPage />;
  return <NewsDetailPage post={post} />;
};

const CustomFormSlugRoute: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const form = slug ? getCustomFormBySlug(slug) : undefined;
  if (!form) return <NotFoundPage />;
  return <CustomFormPage formConfig={form} />;
};

const DynamicSlugRoute: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  if (!slug) return <NotFoundPage />;

  const page = getPageBySlug(slug);
  if (page) return <CmsPage page={page} />;

  const event = getEventBySlug(slug);
  if (event) return <EventDetailPage event={event} />;

  const post = getNewsBySlug(slug);
  if (post) return <NewsDetailPage post={post} />;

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
          <Route path="/news/:slug" element={<NewsSlugRoute />} />
          <Route path="/forms/:slug" element={<CustomFormSlugRoute />} />
          <Route path="/:slug" element={<DynamicSlugRoute />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer site={siteConfig} />
    </div>
  );

  return (
    <MDXProvider components={mdxComponents}>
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
