import type { ComponentType } from 'react';

export interface ThemeColors {
  primary: string;
  secondary: string;
  text: string;
  accent: string;
  pageBackground: string;
  headerBackground: string;
  footerBackground: string;
  listDot: string;
  heroDarkOverlay: string;
  mobileNavBg: string;
  mobileNavText: string;
  mobileNavActiveBg: string;
  mobileNavActiveText: string;
  divider: string;
  buttonPrimaryBg: string;
  buttonPrimaryText: string;
  buttonPrimaryHoverBg: string;
  buttonPrimaryHoverText: string;
  buttonOutlineText: string;
  buttonOutlineBorder: string;
  buttonOutlineHoverBg: string;
  buttonOutlineHoverText: string;
}

export interface ThemeFonts {
  googleFontsUrl: string;
  primaryFontFamily: string;
  headingFontFamily: string;
  bodyFontFamily: string;
}

export interface ThemeTypography {
  h1Desktop: string;
  h1Tablet: string;
  h1Mobile: string;
  h1Weight: string;
  h1LineHeight: string;
  h1LineHeightMobile: string;
  h1LetterSpacing: string;
  h2Desktop: string;
  h2Tablet: string;
  h2Mobile: string;
  h2Weight: string;
  h2LineHeight: string;
  h3Desktop: string;
  h3Tablet: string;
  h3Mobile: string;
  h3Weight: string;
  h3LineHeight: string;
  h4Desktop: string;
  h4Mobile: string;
  h4Weight: string;
  h4LineHeight: string;
  h4Transform: string;
  bodyDesktop: string;
  bodyMobile: string;
  bodyWeight: string;
  bodyLineHeight: string;
  bodyLetterSpacing: string;
  navDesktop: string;
  navMobile: string;
  navWeight: string;
  navTransform: string;
  buttonSizeDesktop: string;
  buttonSizeMobile: string;
  buttonWeight: string;
  buttonTransform: string;
  subtitleDesktop: string;
  subtitleMobile: string;
  subtitleWeight: string;
}

export interface ThemeLayout {
  containerMaxWidth: string;
  sectionPaddingXDesktop: string;
  sectionPaddingXTablet: string;
  widgetSpacing: string;
  buttonBorderRadius: string;
  buttonBorderWidth: string;
  buttonPaddingHero: string;
  buttonPaddingInner: string;
}

export interface ThemeConfig {
  title: string;
  colors: ThemeColors;
  fonts: ThemeFonts;
  typography: ThemeTypography;
  layout: ThemeLayout;
  customCss?: string;
}

export interface NavItem {
  label: string;
  href: string;
  openInNewTab?: boolean;
  visible?: boolean;
  children?: NavItem[];
}

export interface FooterLink {
  label: string;
  href: string;
  openInNewTab?: boolean;
}

export interface SiteConfig {
  siteName: string;
  siteTitle: string;
  titleSeparator?: string;
  siteDescription?: string;
  favicon?: string;
  appleTouchIcon?: string;
  formEndpointUrl?: string;
  header: {
    visible?: boolean;
    sticky?: boolean;
    backgroundColor?: string;
    heightDesktop?: string;
    heightMobile?: string;
    paddingXDesktop?: string;
    paddingXTablet?: string;
    logo?: string;
    logoAlt?: string;
    logoWidth?: string;
    logoHref?: string;
    navLinkColor?: string;
    navLinkHoverColor?: string;
    navLinkActiveColor?: string;
    mobileToggleColor?: string;
    mobileToggleBg?: string;
    dropdownBackgroundColor?: string;
    dropdownDividerColor?: string;
    dropdownCaretColor?: string;
    dropdownMinWidth?: string;
    enableMobileSubmenuToggle?: boolean;
    navItems: NavItem[];
  };
  footer: {
    visible?: boolean;
    backgroundColor?: string;
    textColor?: string;
    paddingY?: string;
    textPrefix?: string;
    contactEmail?: string;
    makeEmailClickable?: boolean;
    textSuffix?: string;
    extraLinks?: FooterLink[];
  };
  notFound: {
    heading: string;
    message: string;
    buttonLabel: string;
    buttonHref: string;
  };
}

export interface ButtonConfig {
  label: string;
  href: string;
  variant?: 'primary' | 'outline' | 'darkHero' | 'custom';
  textColor?: string;
  backgroundColor?: string;
  borderColor?: string;
  hoverTextColor?: string;
  hoverBackgroundColor?: string;
  paddingX?: string;
  paddingY?: string;
  borderRadius?: string;
  openInNewTab?: boolean;
  download?: boolean;
  visible?: boolean;
}

export interface IconLinkConfig {
  label: string;
  href?: string;
  icon?: 'dot' | 'envelope' | 'map-pin' | 'phone' | 'file' | 'calendar' | 'external' | 'none';
  iconColor?: string;
  textColor?: string;
  hoverColor?: string;
  italic?: boolean;
  underline?: boolean;
  openInNewTab?: boolean;
  visible?: boolean;
}

export interface SectionStyleConfig {
  id?: string;
  visible?: boolean;
  backgroundColor?: string;
  textColor?: string;
  minHeightDesktop?: string;
  minHeightTablet?: string;
  minHeightMobile?: string;
  paddingTop?: string;
  paddingBottom?: string;
  paddingXDesktop?: string;
  paddingXTablet?: string;
  marginTopDesktop?: string;
  marginTopMobile?: string;
  marginBottom?: string;
  maxWidth?: string;
  customClass?: string;
  customCss?: string;
}

export interface SplitHeroSectionData {
  type: 'splitHero';
  style?: SectionStyleConfig;
  imageSide?: 'left' | 'right';
  reverseOnMobile?: boolean;
  leftColumnWidth?: string;
  rightColumnWidth?: string;
  contentPaddingDesktop?: string;
  contentPaddingTablet?: string;
  contentPaddingMobile?: string;
  heading?: string;
  headingTag?: 'h1' | 'h2' | 'h3';
  headingSizeDesktop?: string;
  headingColor?: string;
  bodyRichText?: string;
  bodyPaddingRightDesktop?: string;
  iconLinks?: IconLinkConfig[];
  iconListMarginTop?: string;
  buttons?: ButtonConfig[];
  buttonsMarginTop?: string;
  subSectionHeading?: string;
  subSectionHeadingMarginTop?: string;
  subIconLinks?: IconLinkConfig[];
  image?: string;
  imageAlt?: string;
  imageFit?: 'cover' | 'contain';
  imagePosition?: string;
  imageMinHeightTablet?: string;
  imageMinHeightMobile?: string;
}

export interface BannerHeroSectionData {
  type: 'bannerHero';
  style?: SectionStyleConfig;
  backgroundImage?: string;
  backgroundPositionDesktop?: string;
  backgroundPositionMobile?: string;
  overlayColor?: string;
  overlayOpacity?: number;
  innerMaxWidth?: string;
  heading?: string;
  headingTag?: 'h1' | 'h2';
  headingColor?: string;
  subtitle?: string;
  subtitleColor?: string;
  subtitlePaddingXDesktop?: string;
  buttons?: ButtonConfig[];
}

export interface CenteredTextSectionData {
  type: 'centeredText';
  style?: SectionStyleConfig;
  innerMaxWidth?: string;
  textAlign?: 'center' | 'left' | 'right';
  heading?: string;
  headingTag?: 'h1' | 'h2' | 'h3';
  headingColor?: string;
  bodyRichText?: string;
  buttons?: ButtonConfig[];
  showEventsFromCategory?: 'none' | 'all' | 'events' | 'recent-events' | 'meetings';
  emptyEventsText?: string;
}

export interface BoardMember {
  name: string;
  role: string;
  photo?: string;
  photoAlt?: string;
  bio?: string;
  visible?: boolean;
}

export interface BoardGridSectionData {
  type: 'boardGrid';
  style?: SectionStyleConfig;
  heading?: string;
  headingTag?: 'h2' | 'h1';
  headingColor?: string;
  intro?: string;
  headerMaxWidth?: string;
  columnsDesktop?: number;
  columnsTablet?: number;
  nameColor?: string;
  roleColor?: string;
  imageBorderRadius?: string;
  imageHoverZoom?: boolean;
  members?: BoardMember[];
}

export interface ProfileCardSectionData {
  type: 'profileCard';
  style?: SectionStyleConfig;
  innerMaxWidth?: string;
  photo?: string;
  photoAlt?: string;
  photoWidthPercent?: number;
  photoBorderRadius?: string;
  imageHoverZoom?: boolean;
  name?: string;
  nameColor?: string;
  lines?: string[];
  phoneLabel?: string;
  phone?: string;
  emailLabel?: string;
  email?: string;
  makeContactLinksClickable?: boolean;
}

export interface MapSplitSectionData {
  type: 'mapSplit';
  style?: SectionStyleConfig;
  mapSide?: 'left' | 'right';
  reverseOnMobile?: boolean;
  leftColumnWidth?: string;
  rightColumnWidth?: string;
  mapEmbedUrl: string;
  mapTitle?: string;
  mapHeightDesktop?: string;
  mapHeightTablet?: string;
  mapHeightMobile?: string;
  heading?: string;
  headingTag?: 'h1' | 'h2';
  headingColor?: string;
  addressLabel?: string;
  addressLines?: string[];
  contentPaddingLeftDesktop?: string;
}

export interface EventsFeedSectionData {
  type: 'eventsFeed';
  style?: SectionStyleConfig;
  innerMaxWidth?: string;
  heading?: string;
  headingTag?: 'h2' | 'h1';
  headingColor?: string;
  subtitle?: string;
  category?: 'all' | 'events' | 'recent-events' | 'meetings';
  showCards?: boolean;
  columnsDesktop?: number;
  readMoreLabel?: string;
  emptyMessage?: string;
}

export interface RichContentSectionData {
  type: 'richContent';
  style?: SectionStyleConfig;
  innerMaxWidth?: string;
  textAlign?: 'left' | 'center' | 'right';
  heading?: string;
  headingTag?: 'h1' | 'h2' | 'h3';
  content?: string;
  documentFile?: string;
  documentLabel?: string;
  buttons?: ButtonConfig[];
  showDivider?: boolean;
  dividerColor?: string;
}

export type DynamicFormFieldType =
  | 'text'
  | 'email'
  | 'phone'
  | 'textarea'
  | 'select'
  | 'radio'
  | 'checkbox'
  | 'date'
  | 'number'
  | 'file'
  | 'section'
  | 'info';

export interface DynamicFormField {
  label: string;
  name?: string;
  type?: DynamicFormFieldType;
  required?: boolean;
  width?: 'full' | 'half';
  placeholder?: string;
  options?: string;
  helpText?: string;
  conditionalField?: string;
  conditionalValue?: string;
}

export interface DynamicFormConfig {
  title?: string;
  formType?: string;
  heading?: string;
  intro?: string;
  introText?: string;
  submitLabel?: string;
  successHeading?: string;
  successMessage?: string;
  published?: boolean;
  fields?: DynamicFormField[];
}

export interface FormSectionData {
  type: 'formSection';
  style?: SectionStyleConfig;
  innerMaxWidth?: string;
  formKind?: 'contact' | 'membership' | 'custom';
  customFormSlug?: string;
  heading?: string;
  intro?: string;
}

export interface StatsBandSectionData {
  type: 'statsBand';
  style?: SectionStyleConfig;
  heading?: string;
  subtitle?: string;
  items?: Array<{ value: string; suffix?: string; label: string }>;
}

export interface FaqAccordionSectionData {
  type: 'faqAccordion';
  style?: SectionStyleConfig;
  innerMaxWidth?: string;
  heading?: string;
  intro?: string;
  items?: Array<{ question: string; answer: string }>;
}

export interface CtaBannerSectionData {
  type: 'ctaBanner';
  style?: SectionStyleConfig;
  heading?: string;
  subtitle?: string;
  buttons?: ButtonConfig[];
}

export interface ImageGallerySectionData {
  type: 'imageGallery';
  style?: SectionStyleConfig;
  heading?: string;
  intro?: string;
  columnsDesktop?: number;
  images?: Array<{ image: string; caption?: string; alt?: string }>;
}

export interface NewsFeedSectionData {
  type: 'newsFeed';
  style?: SectionStyleConfig;
  heading?: string;
  subtitle?: string;
  count?: number;
  columnsDesktop?: number;
  readMoreLabel?: string;
}

export interface ResourcesFeedSectionData {
  type: 'resourcesFeed';
  style?: SectionStyleConfig;
  heading?: string;
  subtitle?: string;
  category?: string;
}

export interface BoardDirectorySectionData {
  type: 'boardDirectory';
  style?: SectionStyleConfig;
  heading?: string;
  intro?: string;
  columnsDesktop?: number;
}

export type PageSectionData =
  | SplitHeroSectionData
  | BannerHeroSectionData
  | CenteredTextSectionData
  | BoardGridSectionData
  | ProfileCardSectionData
  | MapSplitSectionData
  | EventsFeedSectionData
  | RichContentSectionData
  | FormSectionData
  | StatsBandSectionData
  | FaqAccordionSectionData
  | CtaBannerSectionData
  | ImageGallerySectionData
  | NewsFeedSectionData
  | ResourcesFeedSectionData
  | BoardDirectorySectionData;

export interface PageFrontmatter {
  title: string;
  slug: string;
  seoTitle?: string;
  seoDescription?: string;
  published?: boolean;
  pageBackgroundColor?: string;
  customCss?: string;
  sections?: PageSectionData[];
}

export interface ImageCropConfig {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  naturalRatio?: number;
  aspect?: string;
  size?: 'full' | 'large' | 'medium' | 'compact';
  align?: 'left' | 'center' | 'right';
  radius?: 'none' | 'soft' | 'rounded' | 'pill';
  maxHeight?: number;
  caption?: string;
  alt?: string;
}

export interface LayoutBlockItem {
  id: string;
  visible?: boolean;
}

export interface EventFrontmatter {
  title: string;
  slug: string;
  date?: string;
  category?: 'events' | 'recent-events' | 'meetings';
  summary?: string;
  featuredImage?: string;
  featuredImageCrop?: ImageCropConfig;
  layoutOrder?: Array<string | LayoutBlockItem>;
  sidebarOrder?: Array<string | LayoutBlockItem>;
  published?: boolean;
  showDate?: boolean;
  showFeaturedImage?: boolean;
  backLinkLabel?: string;
  backLinkHref?: string;
  showSidebar?: boolean;
  sidebarPosition?: 'right' | 'left';
  showRecentEvents?: boolean;
  recentEventsHeading?: string;
  recentEventsCount?: number;
  showContactBox?: boolean;
  contactBoxHeading?: string;
  contactForm?: Partial<DynamicFormConfig>;
  customSidebarHeading?: string;
  customSidebarBody?: string;
  customCss?: string;
}

export interface NewsFrontmatter {
  title: string;
  slug: string;
  date?: string;
  category?: string;
  excerpt?: string;
  featuredImage?: string;
  featuredImageCrop?: ImageCropConfig;
  layoutOrder?: Array<string | LayoutBlockItem>;
  sidebarOrder?: Array<string | LayoutBlockItem>;
  published?: boolean;
  showDate?: boolean;
  showFeaturedImage?: boolean;
  backLinkLabel?: string;
  backLinkHref?: string;
  showSidebar?: boolean;
  sidebarPosition?: 'right' | 'left';
  showRecentNews?: boolean;
  recentNewsHeading?: string;
  recentNewsCount?: number;
  showContactBox?: boolean;
  contactBoxHeading?: string;
  contactForm?: Partial<DynamicFormConfig>;
  customSidebarHeading?: string;
  customSidebarBody?: string;
  customCss?: string;
}

export interface ResourceItem {
  title: string;
  slug: string;
  category?: string;
  description?: string;
  file?: string;
  externalUrl?: string;
  buttonLabel?: string;
  featured?: boolean;
  order?: number;
  published?: boolean;
}

export interface BoardDirectoryMember {
  name: string;
  slug: string;
  role?: string;
  company?: string;
  photo?: string;
  photoCrop?: ImageCropConfig;
  bio?: string;
  phone?: string;
  email?: string;
  linkedin?: string;
  order?: number;
  visible?: boolean;
}

export type MdxComponent = ComponentType<{ components?: Record<string, ComponentType<any>> }>;

export interface LoadedPage {
  frontmatter: PageFrontmatter;
  Content: MdxComponent;
  filePath: string;
}

export interface LoadedEvent {
  frontmatter: EventFrontmatter;
  Content: MdxComponent;
  filePath: string;
}

export interface LoadedNews {
  frontmatter: NewsFrontmatter;
  Content: MdxComponent;
  filePath: string;
}
