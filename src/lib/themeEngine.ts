import type { SiteConfig, ThemeConfig } from '../types/content';

export function applyThemeToDocument(theme: ThemeConfig, site: SiteConfig): void {
  const root = document.documentElement;
  const { colors, fonts, typography, layout } = theme;

  const vars: Record<string, string | undefined> = {
    '--vdta-color-primary': colors?.primary,
    '--vdta-color-secondary': colors?.secondary,
    '--vdta-color-text': colors?.text,
    '--vdta-color-accent': colors?.accent,
    '--vdta-color-page-bg': colors?.pageBackground,
    '--vdta-color-header-bg': site.header?.backgroundColor || colors?.headerBackground,
    '--vdta-color-footer-bg': site.footer?.backgroundColor || colors?.footerBackground,
    '--vdta-color-list-dot': colors?.listDot,
    '--vdta-color-hero-overlay': colors?.heroDarkOverlay,
    '--vdta-color-mobile-nav-bg': colors?.mobileNavBg,
    '--vdta-color-mobile-nav-text': colors?.mobileNavText,
    '--vdta-color-mobile-nav-active-bg': colors?.mobileNavActiveBg,
    '--vdta-color-mobile-nav-active-text': colors?.mobileNavActiveText,
    '--vdta-color-divider': colors?.divider,
    '--vdta-btn-primary-bg': colors?.buttonPrimaryBg,
    '--vdta-btn-primary-text': colors?.buttonPrimaryText,
    '--vdta-btn-primary-hover-bg': colors?.buttonPrimaryHoverBg,
    '--vdta-btn-primary-hover-text': colors?.buttonPrimaryHoverText,
    '--vdta-btn-outline-text': colors?.buttonOutlineText,
    '--vdta-btn-outline-border': colors?.buttonOutlineBorder,
    '--vdta-btn-outline-hover-bg': colors?.buttonOutlineHoverBg,
    '--vdta-btn-outline-hover-text': colors?.buttonOutlineHoverText,

    '--vdta-font-primary': fonts?.primaryFontFamily,
    '--vdta-font-heading': fonts?.headingFontFamily,
    '--vdta-font-body': fonts?.bodyFontFamily,

    '--vdta-h1-desktop': typography?.h1Desktop,
    '--vdta-h1-tablet': typography?.h1Tablet,
    '--vdta-h1-mobile': typography?.h1Mobile,
    '--vdta-h1-weight': typography?.h1Weight,
    '--vdta-h1-lh': typography?.h1LineHeight,
    '--vdta-h1-lh-mobile': typography?.h1LineHeightMobile,
    '--vdta-h1-ls': typography?.h1LetterSpacing,

    '--vdta-h2-desktop': typography?.h2Desktop,
    '--vdta-h2-tablet': typography?.h2Tablet,
    '--vdta-h2-mobile': typography?.h2Mobile,
    '--vdta-h2-weight': typography?.h2Weight,
    '--vdta-h2-lh': typography?.h2LineHeight,

    '--vdta-h3-desktop': typography?.h3Desktop,
    '--vdta-h3-tablet': typography?.h3Tablet,
    '--vdta-h3-mobile': typography?.h3Mobile,
    '--vdta-h3-weight': typography?.h3Weight,
    '--vdta-h3-lh': typography?.h3LineHeight,

    '--vdta-h4-desktop': typography?.h4Desktop,
    '--vdta-h4-mobile': typography?.h4Mobile,
    '--vdta-h4-weight': typography?.h4Weight,
    '--vdta-h4-lh': typography?.h4LineHeight,
    '--vdta-h4-transform': typography?.h4Transform,

    '--vdta-body-desktop': typography?.bodyDesktop,
    '--vdta-body-mobile': typography?.bodyMobile,
    '--vdta-body-weight': typography?.bodyWeight,
    '--vdta-body-lh': typography?.bodyLineHeight,
    '--vdta-body-ls': typography?.bodyLetterSpacing,

    '--vdta-nav-desktop': typography?.navDesktop,
    '--vdta-nav-mobile': typography?.navMobile,
    '--vdta-nav-weight': typography?.navWeight,
    '--vdta-nav-transform': typography?.navTransform,

    '--vdta-btn-size-desktop': typography?.buttonSizeDesktop,
    '--vdta-btn-size-mobile': typography?.buttonSizeMobile,
    '--vdta-btn-weight': typography?.buttonWeight,
    '--vdta-btn-transform': typography?.buttonTransform,

    '--vdta-subtitle-desktop': typography?.subtitleDesktop,
    '--vdta-subtitle-mobile': typography?.subtitleMobile,
    '--vdta-subtitle-weight': typography?.subtitleWeight,

    '--vdta-container-max': layout?.containerMaxWidth,
    '--vdta-section-px-desktop': layout?.sectionPaddingXDesktop,
    '--vdta-section-px-tablet': layout?.sectionPaddingXTablet,
    '--vdta-widget-spacing': layout?.widgetSpacing,
    '--vdta-btn-radius': layout?.buttonBorderRadius,
    '--vdta-btn-border-width': layout?.buttonBorderWidth,
    '--vdta-btn-padding-hero': layout?.buttonPaddingHero,
    '--vdta-btn-padding-inner': layout?.buttonPaddingInner,
  };

  for (const [key, value] of Object.entries(vars)) {
    if (value !== undefined && value !== '') {
      root.style.setProperty(key, value);
    }
  }

  // Sync Google Fonts stylesheet URL dynamically from theme.mdx
  if (fonts?.googleFontsUrl) {
    let fontLink = document.getElementById('vdta-google-fonts') as HTMLLinkElement | null;
    if (!fontLink) {
      fontLink = document.createElement('link');
      fontLink.id = 'vdta-google-fonts';
      fontLink.rel = 'stylesheet';
      document.head.appendChild(fontLink);
    }
    if (fontLink.href !== fonts.googleFontsUrl) {
      fontLink.href = fonts.googleFontsUrl;
    }
  }

  // Sync favicon from site.mdx
  if (site.favicon) {
    const iconLink = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (iconLink) {
      iconLink.href = site.favicon;
    }
  }

  // Inject global custom CSS from theme.mdx
  let styleTag = document.getElementById('vdta-theme-custom-css') as HTMLStyleElement | null;
  if (!styleTag) {
    styleTag = document.createElement('style');
    styleTag.id = 'vdta-theme-custom-css';
    document.head.appendChild(styleTag);
  }
  styleTag.textContent = theme.customCss || '';
}
