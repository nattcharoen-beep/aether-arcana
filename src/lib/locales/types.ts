export type Locale = "th" | "en" | "zh";

export interface NavTranslations {
  home: string;
  services: string;
  reading: string;
  blog: string;
  about: string;
  signIn: string;
  profile: string;
  signOut: string;
  menuOpen: string;
  menuClose: string;
}

export interface HeroTranslations {
  kicker: string;
  titleTop: string;
  titleBottom: string;
  subtitle: string;
  cta: string;
  secondaryCta: string;
  scrollLabel: string;
}

export interface FeatureCardItem {
  id: "trial" | "packages" | "room";
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  cta: string;
  href: string;
}

export interface IntroTranslations {
  kicker: string;
  title: string;
  lead: string;
  body1: string;
  body2: string;
  pillars: { label: string; value: string }[];
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
}

export interface WorkflowTranslations {
  kicker: string;
  title: string;
  subtitle: string;
  steps: WorkflowStep[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqTranslations {
  kicker: string;
  title: string;
  subtitle: string;
  items: FaqItem[];
}

export interface ReadingTranslations {
  kicker: string;
  title: string;
  subtitle: string;
  creditBadge: string;
  unlimitedBadge: string;
  guestHint: string;
  spreadLabel: string;
  spreadOne: string;
  spreadThree: string;
  spreadOneDesc: string;
  spreadThreeDesc: string;
  questionLabel: string;
  inputPlaceholder: string;
  charLimitLabel: string;
  promptToggleOpen: string;
  promptToggleClose: string;
  promptPills: string[];
  outputLangLabel: string;
  drawButton: string;
  redrawButton: string;
  shuffleBanner: string;
  pickInstructionOne: string;
  pickInstructionThree: string;
  pickRemaining: string;
  revealAllButton: string;
  resetButton: string;
  saveButton: string;
  savedBadge: string;
  journalLink: string;
  overviewTitle: string;
  synthesisTitle: string;
  reflectionTitle: string;
  elementalTitle: string;
  positionsOne: [string];
  positionsThree: [string, string, string];
  uprightBadge: string;
  reversedBadge: string;
  adviceLabel: string;
  emptyQuestionAlert: string;
  noCreditsAlert: string;
  upgradeCta: string;
  signInCta: string;
  pickCardAria: string;
  elements: {
    fire: string;
    water: string;
    air: string;
    earth: string;
    aether: string;
  };
}

export interface PricingPlanItem {
  id: string;
  name: string;
  badge: string;
  priceThb: string;
  periodLabel: string;
  charLimit: string;
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
}

export interface PricingTranslations {
  kicker: string;
  title: string;
  subtitle: string;
  demoBanner: string;
  billingNote: string;
  activeBadge: string;
  promptLimitLabel: string;
  plans: PricingPlanItem[];
}

export interface CheckoutTranslations {
  kicker: string;
  title: string;
  subtitle: string;
  demoNotice: string;
  selectedPlanLabel: string;
  changePlan: string;
  paymentTitle: string;
  tabPromptPay: string;
  tabCard: string;
  promptpayTitle: string;
  promptpayScanNote: string;
  promptpayRef: string;
  cardHolderLabel: string;
  cardNumberLabel: string;
  expiryLabel: string;
  cvcLabel: string;
  demoCardNote: string;
  confirmButton: string;
  processingLabel: string;
  successTitle: string;
  successDesc: string;
  goReadingButton: string;
  goProfileButton: string;
  summaryTotal: string;
  orderSummaryTitle: string;
  instantUnlockNote: string;
  loadingLabel: string;
  promptCapacityLabel: string;
  promptpayQrAria: string;
}

export interface AuthTranslations {
  demoBanner: string;
  loginKicker: string;
  loginTitle: string;
  loginSubtitle: string;
  emailLabel: string;
  passwordLabel: string;
  signInButton: string;
  demoSignInButton: string;
  orDivider: string;
  noAccount: string;
  registerLink: string;
  forgotLink: string;
  registerKicker: string;
  registerTitle: string;
  registerSubtitle: string;
  nameLabel: string;
  confirmPasswordLabel: string;
  createAccountButton: string;
  hasAccount: string;
  loginLink: string;
  forgotKicker: string;
  forgotTitle: string;
  forgotSubtitle: string;
  resetButton: string;
  resetSuccess: string;
  backToLogin: string;
  errorRequired: string;
  errorMismatch: string;
  errorInvalid: string;
}

export interface ProfileTranslations {
  kicker: string;
  title: string;
  subtitle: string;
  memberTierLabel: string;
  dailyCreditsLabel: string;
  unlimitedLabel: string;
  accountEmailLabel: string;
  upgradePlanLink: string;
  newReadingLink: string;
  signOutButton: string;
  historyTitle: string;
  historyEmpty: string;
  historyEmptyCta: string;
  clearHistoryButton: string;
  deleteEntryButton: string;
  spreadLabel1: string;
  spreadLabel3: string;
  questionLabel: string;
  drawnCardsLabel: string;
  guestFallbackTitle: string;
  guestFallbackDesc: string;
  guestSignInBtn: string;
}

export interface BlogTranslations {
  kicker: string;
  title: string;
  subtitle: string;
  readMore: string;
  backToBlog: string;
  minRead: string;
  publishedLabel: string;
  allArticles: string;
  langNote: string;
  relatedTitle: string;
  ctaTitle: string;
  ctaSubtitle: string;
  ctaButton: string;
}

export interface AboutTranslations {
  kicker: string;
  title: string;
  subtitle: string;
  storyTitle: string;
  storyParagraphs: string[];
  philosophyTitle: string;
  pillars: { title: string; description: string }[];
  disclaimerTitle: string;
  disclaimerBody: string;
  ctaButton: string;
}

export interface LegalClause {
  id?: string;
  num: string;
  title: string;
  body: string[];
}

export interface TermsTranslations {
  kicker: string;
  title: string;
  lastUpdated: string;
  intro: string;
  clauses: LegalClause[];
}

export interface PrivacyTranslations {
  kicker: string;
  title: string;
  lastUpdated: string;
  intro: string;
  tocTitle: string;
  clauses: LegalClause[];
}

export interface CookieTranslations {
  bannerTitle: string;
  bannerBody: string;
  acceptAll: string;
  essentialOnly: string;
  customize: string;
  modalTitle: string;
  modalDesc: string;
  necessaryTitle: string;
  necessaryDesc: string;
  prefsTitle: string;
  prefsDesc: string;
  analyticsTitle: string;
  analyticsDesc: string;
  marketingTitle: string;
  marketingDesc: string;
  savePrefs: string;
  policyLinkLabel: string;
  alwaysActive: string;
}

export interface FooterTranslations {
  tagline: string;
  brandNote: string;
  exploreTitle: string;
  legalTitle: string;
  contactTitle: string;
  contactEmail: string;
  privacyLink: string;
  termsLink: string;
  aboutLink: string;
  cookieSettingsBtn: string;
  copyright: string;
  disclaimer: string;
}

export interface NotFoundTranslations {
  kicker: string;
  title: string;
  subtitle: string;
  homeCta: string;
  readingCta: string;
}

export interface LocaleDictionary {
  code: Locale;
  label: string;
  meta: {
    title: string;
    description: string;
  };
  nav: NavTranslations;
  hero: HeroTranslations;
  cards: [FeatureCardItem, FeatureCardItem, FeatureCardItem];
  intro: IntroTranslations;
  workflow: WorkflowTranslations;
  faq: FaqTranslations;
  reading: ReadingTranslations;
  pricing: PricingTranslations;
  checkout: CheckoutTranslations;
  auth: AuthTranslations;
  profile: ProfileTranslations;
  blog: BlogTranslations;
  about: AboutTranslations;
  terms: TermsTranslations;
  privacy: PrivacyTranslations;
  cookie: CookieTranslations;
  footer: FooterTranslations;
  notFound: NotFoundTranslations;
}
