import type { Target } from './slots'

export { default as design } from '../../content/settings/design.json'

// Which elements on this site each part of the "Design studio" changes. Every part is listed, also the ones no page
// uses yet, so its settings work as soon as one does.
export const targets: Record<Target, string> = {
  page: '#root > div',
  header: '.vdta-header',
  logo: '.vdta-header > a',
  menu: '.vdta-nav-menu > li > a, .vdta-mobile-nav-item',
  dropdown: '.vdta-submenu, .vdta-submenu a',
  menuButton: '.vdta-header > button, .vdta-mobile-sub-toggle',
  announcement: '#sd-bar',
  backToTop: '#sd-top',
  breadcrumb: '[aria-label="Breadcrumb"] a, [aria-label="Breadcrumb"] span',
  hero: '.vdta-banner-bg, .vdta-section:first-child',
  section: '.vdta-section',
  heading: '.vdta-h1, .vdta-h2, .vdta-h3, .vdta-h4, main h1, main h2, main h3, main h4, main h5, main h6',
  h1: 'main h1, .vdta-h1',
  h2: 'main h2, .vdta-h2',
  h3: 'main h3, .vdta-h3',
  h4: 'main h4, .vdta-h4',
  h5: 'main h5',
  h6: 'main h6',
  eyebrow: 'main .eyebrow, .vdta-eyebrow',
  lead: '.vdta-subtitle, .vdta-banner-subtitle',
  text: '.vdta-body, .vdta-mdx-prose, main p, main li',
  paragraph: 'main p',
  muted: 'main small',
  caption: 'main figcaption, main caption',
  quote: 'main blockquote',
  list: '.vdta-mdx-prose ul, .vdta-mdx-prose ol, .vdta-body ul, .vdta-body ol',
  link: '.vdta-mdx-prose a, .vdta-body a:not(.vdta-btn), .vdta-icon-link',
  code: 'main code, main pre',
  date: 'main time',
  button: '.vdta-btn',
  buttonSecondary: '.vdta-btn[data-variant=outline]',
  card: 'main article:not(:has(article)):has(a)',
  image: '.vdta-img-zoom, .vdta-mdx-prose img, .vdta-split-image-panel img',
  video: 'main video, main iframe, .vdta-map-iframe',
  icon: 'main svg',
  badge: 'main .badge, main .tag',
  table: 'main table',
  tableHead: 'main th',
  form: 'main form',
  input: 'main input, main textarea, main select',
  label: 'main label',
  divider: 'main hr',
  footer: 'footer',
  footerHeading: 'footer h2, footer h3, footer h4',
  footerLink: 'footer a',
}

/** The site's own CSS variables behind each palette colour, main font and the content width. */
export const siteVars: Record<string, string[]> = {
  background: ['--vdta-color-page-bg', '--vdta-color-header-bg', '--vdta-color-mobile-nav-bg'],
  surface: ['--vdta-color-footer-bg'],
  border: ['--vdta-color-divider'],
  text: ['--vdta-color-text', '--vdta-color-secondary', '--vdta-color-mobile-nav-text'],
  accent: ['--vdta-color-primary', '--vdta-color-accent', '--vdta-color-list-dot', '--vdta-btn-primary-bg', '--vdta-btn-primary-hover-bg', '--vdta-btn-outline-text', '--vdta-btn-outline-border', '--vdta-btn-outline-hover-bg', '--vdta-color-mobile-nav-active-bg'],
  accentText: ['--vdta-btn-primary-text', '--vdta-btn-primary-hover-text', '--vdta-btn-outline-hover-text', '--vdta-color-mobile-nav-active-text'],
  fontBody: ['--vdta-font-body', '--vdta-font-primary'],
  fontHeading: ['--vdta-font-heading'],
  contentWidth: ['--vdta-container-max'],
}

/** Whether the header stays fixed to the top of the window, over the page. */
export const fixedHeader = false

/** What a palette also has to change here, for any palette and for light or dark ones. Sections and event cards have light backgrounds of their own. */
export const paletteExtras = {
  any: '.vdta-header{background-color:var(--vdta-color-page-bg)!important}.vdta-btn:not([data-variant=outline]){--btn-bg:var(--vdta-btn-primary-bg)!important;--btn-text:var(--vdta-btn-primary-text)!important;--btn-border:var(--vdta-btn-primary-bg)!important;--btn-hover-bg:var(--vdta-btn-primary-hover-bg)!important;--btn-hover-text:var(--vdta-btn-primary-hover-text)!important}.vdta-btn[data-variant=outline]{--btn-text:var(--vdta-btn-outline-text)!important;--btn-border:var(--vdta-btn-outline-border)!important;--btn-hover-bg:var(--vdta-btn-outline-hover-bg)!important;--btn-hover-text:var(--vdta-btn-outline-hover-text)!important}footer{background-color:var(--vdta-color-footer-bg)!important}',
  light: '.vdta-header{--vdta-nav-color:var(--vdta-color-text)!important;--vdta-nav-hover-color:var(--vdta-color-primary)!important;--vdta-nav-active-color:var(--vdta-color-primary)!important;--vdta-dropdown-bg:var(--vdta-color-page-bg)!important;--vdta-dropdown-divider:var(--vdta-color-divider)!important;--vdta-dropdown-caret:var(--vdta-color-text)!important}.vdta-section:not(.vdta-banner-bg) :is(h1,h2,h3,h4,h5,h6,p,li),main article :is(h1,h2,h3,h4,h5,h6,p,li),.vdta-icon-link{color:var(--vdta-color-text)!important}footer,footer *{color:var(--vdta-color-text)!important}',
  dark: '.vdta-header{--vdta-nav-color:var(--vdta-color-text)!important;--vdta-nav-hover-color:var(--vdta-color-primary)!important;--vdta-nav-active-color:var(--vdta-color-primary)!important;--vdta-dropdown-bg:var(--vdta-color-page-bg)!important;--vdta-dropdown-divider:var(--vdta-color-divider)!important;--vdta-dropdown-caret:var(--vdta-color-text)!important}.vdta-section:not(.vdta-banner-bg) :is(h1,h2,h3,h4,h5,h6,p,li),main article :is(h1,h2,h3,h4,h5,h6,p,li),.vdta-icon-link{color:var(--vdta-color-text)!important}footer,footer *{color:var(--vdta-color-text)!important}header img{filter:drop-shadow(0 0 .7px #fff) drop-shadow(0 0 .7px #fff)}main .bg-white,.vdta-section{background-color:var(--vdta-color-page-bg)!important;color:var(--vdta-color-text)}',
}
