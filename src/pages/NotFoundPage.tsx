import React, { useEffect } from 'react';
import { siteConfig } from '../lib/content';
import { ActionButton } from '../components/ActionButton';

export const NotFoundPage: React.FC = () => {
  const nf = siteConfig.notFound;

  useEffect(() => {
    document.title = `${nf?.heading || 'Page Not Found'}${siteConfig.titleSeparator ?? ' – '}${siteConfig.siteName}`;
  }, [nf]);

  return (
    <section className="w-full flex-1 flex items-center justify-center py-24 px-[8%] max-lg:px-[5%] text-center">
      <div className="max-w-[600px] flex flex-col items-center gap-5">
        <h1 className="vdta-h1">{nf?.heading || 'Page Not Found'}</h1>
        <p className="vdta-body m-0">
          {nf?.message || 'The page you are looking for could not be found.'}
        </p>
        <div className="mt-2">
          <ActionButton
            button={{
              label: nf?.buttonLabel || 'Return Home',
              href: nf?.buttonHref || '/',
              variant: 'primary',
              paddingX: '35px',
              paddingY: '16px',
            }}
          />
        </div>
      </div>
    </section>
  );
};
