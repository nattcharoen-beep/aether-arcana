import type { LocaleDictionary } from "./types";

export const en: LocaleDictionary = {
  code: "en",
  label: "EN",
  meta: {
    title: "Aether Arcana — Cosmic Tarot & Quiet Self-Reflection",
    description:
      "A calm nocturnal tarot sanctuary across all 22 Major Arcana. Draw upright and reversed spreads interactively in Thai, English, and Traditional Chinese.",
  },
  nav: {
    home: "Home",
    services: "Packages",
    reading: "Reading Room",
    blog: "Journal",
    about: "About",
    signIn: "Sign In",
    profile: "Profile",
    signOut: "Sign Out",
    menuOpen: "Open menu",
    menuClose: "Close menu",
  },
  hero: {
    kicker: "AETHER ARCANA • NOCTURNAL CLARITY",
    titleTop: "Read the Unseen",
    titleBottom: "Shape Your Path",
    subtitle:
      "Step into a serene celestial space. Draw from all 22 Major Arcana archetypes to transform uncertainty into calm, actionable clarity.",
    cta: "BEGIN JOURNEY",
    secondaryCta: "VIEW PACKAGES",
    scrollLabel: "Scroll to explore",
  },
  cards: [
    {
      id: "trial",
      badge: "01 • FREE SANCTUARY",
      title: "Free Daily Readings",
      subtitle: "2 complimentary spreads daily, zero friction",
      description:
        "Start reflecting right away without creating an account first. Shuffle the 22-card arcana deck by hand and receive context-aware counsel.",
      cta: "Draw Cards Now",
      href: "/reading",
    },
    {
      id: "packages",
      badge: "02 • EXTENDED ACCESS",
      title: "Flexible Access Plans",
      subtitle: "Unlimited draws & 3,000-character inquiry room",
      description:
        "Choose a rhythm that fits—from single focused sessions to year-round sanctuary access with expanded question context and permanent local journaling.",
      cta: "Explore Packages",
      href: "/pricing",
    },
    {
      id: "room",
      badge: "03 • INTERACTIVE SPREAD",
      title: "The Reading Room",
      subtitle: "1-Card Mirror & 3-Card Deep Arc in 3 languages",
      description:
        "Interactive card flipping, upright and reversed orientation balance, and elemental synthesis crafted to translate ancient archetypes into clear next steps.",
      cta: "Enter Reading Room",
      href: "/reading",
    },
  ],
  intro: {
    kicker: "DESIGNED FOR QUIET CLARITY",
    title: "Tarot that honors your mind, agency, and calm",
    lead: "Aether Arcana pairs classical archetypal symbolism with an unhurried nocturnal interface—free of ad clutter, sensationalism, or fatalistic decrees.",
    body1:
      "Rather than claiming rigid fortune-telling, each spread acts as an intentional mirror. Untangle complex decisions across career transitions, relationships, creative work, and personal equilibrium.",
    body2:
      "Framed in deep midnight navy and warm parchment ink, every screen invites you to pause, breathe, and draw with quiet focus.",
    pillars: [
      { label: "Full Archetypes", value: "22 Major Arcana" },
      { label: "Native Parity", value: "TH • EN • 中文" },
      { label: "Zero Tracking", value: "Local Journal" },
    ],
  },
  workflow: {
    kicker: "THE RITUAL • 4 STEPS",
    title: "Four calm steps inside the Reading Room",
    subtitle: "Designed to quiet mental noise and bring your genuine question into sharp relief.",
    steps: [
      {
        step: "01",
        title: "Frame Your Question",
        description:
          "Type what sits on your mind or select one of five curated prompt templates, then choose your preferred output language.",
      },
      {
        step: "02",
        title: "Choose Your Spread",
        description:
          "Select a 1-Card Quick Insight for immediate posture, or a 3-Card Deep Spread tracing Root, Threshold, and Emerging Horizon.",
      },
      {
        step: "03",
        title: "Shuffle & Draw by Hand",
        description:
          "Pick face-down geometric cards directly from the fanned Major Arcana deck and reveal their upright or reversed orientation in 3D.",
      },
      {
        step: "04",
        title: "Read Synthesis & Save",
        description:
          "Explore integrated guidance, elemental balance, and a closing reflection question—then archive the draw in your private journal.",
      },
    ],
  },
  faq: {
    kicker: "QUESTIONS & CLARITY",
    title: "Frequently Asked Questions",
    subtitle: "Everything worth knowing before drawing your first spread.",
    items: [
      {
        question: "Do I need an account before trying a tarot reading?",
        answer:
          "No. Guests immediately receive 2 free daily readings in /reading with both 1-card and 3-card spreads unlocked. Signing in via our local demo account is optional and adds profile archiving and demo tier testing.",
      },
      {
        question: "When should I pick 1 Card versus 3 Cards?",
        answer:
          "Choose 1 Card when you want a crisp daily focus or single decision anchor. Choose 3 Cards when a situation has unfolding layers—comparing Past Root, Present Threshold, and Emerging Horizon.",
      },
      {
        question: "Does a reversed card mean bad news?",
        answer:
          "Not at all. In Aether Arcana, reversals highlight energy turning inward, timing delays, or subtle friction ready for calibration rather than negative superstition.",
      },
      {
        question: "How do /pricing and /checkout work in this preview?",
        answer:
          "Both pages form a transparent interactive preview. Selecting any tier opens our mock PromptPay QR or test card checkout flow, unlocking unlimited credits and 3,000-character questions locally in your browser without any real billing.",
      },
      {
        question: "Where are my saved readings stored?",
        answer:
          "Your journal entries, language selection, and consent settings stay strictly in your browser's LocalStorage. Nothing is transmitted to external ad trackers, and you can delete records anytime from /profile.",
      },
      {
        question: "Can I ask a question in one language and read the result in another?",
        answer:
          "Yes. Inside the Reading Room you can independently switch the reading synthesis output between Thai, English, and Traditional Chinese at any time.",
      },
    ],
  },
  reading: {
    kicker: "THE SANCTUARY • READING ROOM",
    title: "Interactive Reading Room",
    subtitle: "Settle your attention, frame an honest inquiry, and select your cards directly from the fanned deck.",
    creditBadge: "Daily free draws left",
    unlimitedBadge: "Unlimited Access Active",
    guestHint: "2 free readings included today—sign in anytime to unlock local journal sync.",
    spreadLabel: "Select Spread Mode",
    spreadOne: "1 Card • Quick Insight",
    spreadThree: "3 Cards • Deep Spread",
    spreadOneDesc: "Single focal mirror for today's posture",
    spreadThreeDesc: "Past Root • Present Threshold • Emerging Horizon",
    questionLabel: "Your Question or Context",
    inputPlaceholder:
      "Describe what you are navigating—for example, what posture best serves my career shift over the next quarter...",
    charLimitLabel: "chars",
    promptToggleOpen: "Browse 5 guided prompt ideas",
    promptToggleClose: "Hide prompt suggestions",
    promptPills: [
      "Over the next 3 months, which strength should I prioritize for career momentum?",
      "In this key relationship, what unspoken pattern calls for calm honesty?",
      "What overlooked risk or opportunity surrounds my upcoming decision?",
      "How can I cultivate steadier financial and energetic balance this season?",
      "What outdated expectation am I ready to release so I can move lightly?",
    ],
    outputLangLabel: "Reading Output Language",
    drawButton: "Shuffle Deck & Prepare Spread",
    redrawButton: "Start Fresh Inquiry",
    shuffleBanner: "22 Major Arcana shuffled cleanly — follow your intuition to select",
    pickInstructionOne: "Tap 1 card from the fanned deck below",
    pickInstructionThree: "Tap 3 cards in sequence to fill Past, Present, and Horizon",
    pickRemaining: "Cards remaining to pick",
    revealAllButton: "Quick-Reveal Remaining",
    resetButton: "Reset & Reshuffle",
    saveButton: "Save to Journal",
    savedBadge: "Saved in Profile Journal",
    journalLink: "Open Profile Journal",
    overviewTitle: "Energetic Context",
    synthesisTitle: "Integrated Reading",
    reflectionTitle: "Closing Reflection",
    elementalTitle: "Dominant Element",
    positionsOne: ["Present Mirror"],
    positionsThree: [
      "I • Past Root",
      "II • Present Threshold",
      "III • Emerging Horizon",
    ],
    uprightBadge: "Upright",
    reversedBadge: "Reversed",
    adviceLabel: "Grounded Next Step:",
    emptyQuestionAlert: "Please type a question or tap one of the guided prompt ideas before drawing.",
    noCreditsAlert: "You have used both free daily draws for today. Preview any plan on /pricing to unlock unlimited draws instantly.",
    upgradeCta: "Preview Unlimited Plans",
    signInCta: "Demo Sign In",
    pickCardAria: "Select Tarot Card {n}",
    elements: {
      fire: "FIRE",
      water: "WATER",
      air: "AIR",
      earth: "EARTH",
      aether: "AETHER",
    },
  },
  pricing: {
    kicker: "MEMBERSHIP & ACCESS",
    title: "Plans & Access Tiers",
    subtitle: "Choose a cadence suited to your practice—from one focused inquiry to full-year sanctuary membership.",
    demoBanner:
      "Interactive Preview Notice: Choosing any tier opens a simulated checkout flow that activates perks locally in your browser without real payment charges.",
    billingNote: "Displayed in Thai Baht (THB) • Simulated preview unlockable instantaneously",
    activeBadge: "Active",
    promptLimitLabel: "Prompt Limit",
    plans: [
      {
        id: "single-question",
        name: "Single Inquiry",
        badge: "One-Time",
        priceThb: "79",
        periodLabel: "THB / 1 Deep Session",
        charLimit: "1,500 Characters",
        description: "Ideal for an extra high-detail question whenever daily complimentary credits run out.",
        features: [
          "Instant +1 reading credit in local session",
          "Supports 1-Card & 3-Card spreads",
          "Expanded 1,500-character context prompt",
          "Permanent saving inside your local journal",
        ],
        cta: "Select Single Session",
      },
      {
        id: "monthly-orbit",
        name: "Monthly Orbit",
        badge: "Monthly • Popular",
        priceThb: "899",
        periodLabel: "THB / Month",
        charLimit: "3,000 Characters",
        description: "Unlimited monthly access with full 3,000-character reflection space across all languages.",
        features: [
          "Unlimited daily 1-Card & 3-Card readings",
          "Full 3,000-character nuanced question box",
          "Instant TH / EN / ZH reading synthesis",
          "Unlimited private journal entries",
        ],
        cta: "Start Monthly Preview",
        popular: true,
      },
      {
        id: "quarterly-eclipse",
        name: "Quarterly Eclipse",
        badge: "3 Months",
        priceThb: "2,499",
        periodLabel: "THB / 3 Months",
        charLimit: "3,000 Characters",
        description: "Designed to accompany a full ninety-day personal transition or creative sprint.",
        features: [
          "Unlimited draws for 90 days",
          "3,000-character deep inquiry input",
          "Better monthly value vs standard tier",
          "Full trilingual journaling continuity",
        ],
        cta: "Choose 3 Months",
      },
      {
        id: "solstice-biannual",
        name: "Solstice Cycle",
        badge: "6 Months",
        priceThb: "4,299",
        periodLabel: "THB / 6 Months",
        charLimit: "3,000 Characters",
        description: "Half-year steady companionship through seasonal shifts and long-range planning.",
        features: [
          "Unlimited draws for 180 days",
          "3,000-character expanded context input",
          "Priority preview of upcoming spread layouts",
          "Full local history archive",
        ],
        cta: "Choose 6 Months",
      },
      {
        id: "astral-annual",
        name: "Astral Sanctuary",
        badge: "Annual • Best Value",
        priceThb: "7,899",
        periodLabel: "THB / Year",
        charLimit: "3,000 Characters",
        description: "Complete year-round sanctuary membership for consistent reflective journaling.",
        features: [
          "365 days of unlimited tarot spreads",
          "3,000-character inquiry box unlocked",
          "Lowest effective monthly cost",
          "Full access to every future card essay & spread",
        ],
        cta: "Choose Annual",
      },
    ],
  },
  checkout: {
    kicker: "INTERACTIVE DEMO CHECKOUT",
    title: "Simulated Membership Activation",
    subtitle: "Review your chosen plan and confirm to unlock tier features directly inside your local session.",
    demoNotice:
      "Transparency Notice: This checkout is an interactive preview with zero real payment processing. Never enter real bank card credentials.",
    selectedPlanLabel: "Selected Plan",
    changePlan: "Change Plan",
    paymentTitle: "Simulated Payment Method",
    tabPromptPay: "Mock PromptPay QR",
    tabCard: "Test Card Entry",
    promptpayTitle: "Simulated PromptPay QR Preview",
    promptpayScanNote: "This geometric SVG QR graphic is strictly illustrative—no real financial transfer occurs.",
    promptpayRef: "Preview Reference",
    cardHolderLabel: "Demo Cardholder Name",
    cardNumberLabel: "Test Card Number",
    expiryLabel: "Expiry",
    cvcLabel: "Test CVC",
    demoCardNote: "Pre-filled with safe test digits; processed strictly in-memory inside your browser.",
    confirmButton: "Activate Preview Tier Now",
    processingLabel: "Activating local session...",
    successTitle: "Preview Access Activated",
    successDesc:
      "Your browser session now carries your selected plan tier with expanded {capacity}-character capacity and immediate reading access.",
    goReadingButton: "Open Reading Room",
    goProfileButton: "View Profile Status",
    summaryTotal: "Preview Total (฿0 Real Charge)",
    orderSummaryTitle: "Order Summary",
    instantUnlockNote: "Instant Local Activation • Zero Real Billing",
    loadingLabel: "Preparing checkout sanctuary...",
    promptCapacityLabel: "Prompt Capacity",
    promptpayQrAria: "Illustrative geometric QR motif for preview only",
  },
  auth: {
    demoBanner:
      "Local Demo Sanctuary: Accounts and saved readings live purely in your browser's LocalStorage for private previewing.",
    loginKicker: "MEMBER SANCTUARY",
    loginTitle: "Sign In to Aether Arcana",
    loginSubtitle: "Reconnect with your saved tarot journal and active tier preferences.",
    emailLabel: "Email Address",
    passwordLabel: "Password",
    signInButton: "Sign In",
    demoSignInButton: "Instant 1-Click Demo Sign In",
    orDivider: "OR",
    noAccount: "New to Aether Arcana?",
    registerLink: "Create an Account",
    forgotLink: "Forgot password?",
    registerKicker: "CREATE SANCTUARY PROFILE",
    registerTitle: "Create Your Account",
    registerSubtitle: "Save readings locally and personalize your reading language.",
    nameLabel: "Display Name",
    confirmPasswordLabel: "Confirm Password",
    createAccountButton: "Create Demo Account",
    hasAccount: "Already registered?",
    loginLink: "Sign In",
    forgotKicker: "RESET ACCESS",
    forgotTitle: "Reset Account Access",
    forgotSubtitle: "Enter your email address to simulate a password reset flow.",
    resetButton: "Request Demo Reset",
    resetSuccess:
      "Simulated reset confirmed! Return to Sign In or use our 1-click Demo Sign In anytime.",
    backToLogin: "Back to Sign In",
    errorRequired: "Please complete all required fields.",
    errorMismatch: "Passwords do not match.",
    errorInvalid: "Please enter a valid email and at least 6 characters for the password.",
  },
  profile: {
    kicker: "PERSONAL SANCTUARY",
    title: "Profile & Reading Journal",
    subtitle: "Inspect your active access tier and revisit saved tarot spreads anytime.",
    memberTierLabel: "Active Access Tier",
    dailyCreditsLabel: "Daily Free Draws Left",
    unlimitedLabel: "Unlimited Active",
    accountEmailLabel: "Account Email",
    upgradePlanLink: "Switch / Preview Plan",
    newReadingLink: "New Reading",
    signOutButton: "Sign Out",
    historyTitle: "Saved Tarot Journal",
    historyEmpty: "No readings archived yet. Visit the Reading Room to draw and save your first reflection.",
    historyEmptyCta: "Visit Reading Room",
    clearHistoryButton: "Clear All History",
    deleteEntryButton: "Remove",
    spreadLabel1: "1-Card Quick Insight",
    spreadLabel3: "3-Card Deep Spread",
    questionLabel: "Inquiry",
    drawnCardsLabel: "Cards Drawn",
    guestFallbackTitle: "Viewing as Guest Session",
    guestFallbackDesc:
      "Your locally saved spreads remain visible below. Sign in with our 1-click demo account to customize your profile identity.",
    guestSignInBtn: "Go to Sign In",
  },
  blog: {
    kicker: "COSMIC JOURNAL & ESSAYS",
    title: "Essays on Symbolism & Reflection",
    subtitle: "Contemporary notes on the Major Arcana, inquiry design, and mindful journaling.",
    readMore: "Read Essay",
    backToBlog: "All Essays",
    minRead: "Reading Time",
    publishedLabel: "Published",
    allArticles: "All Essays",
    langNote: "Available seamlessly in Thai, English, and Traditional Chinese using the language switcher above.",
    relatedTitle: "Continue Reading",
    ctaTitle: "Ready to reflect with the deck?",
    ctaSubtitle: "Enter the Reading Room to draw from all 22 Major Arcana at your own pace.",
    ctaButton: "Enter Reading Room",
  },
  about: {
    kicker: "OUR PHILOSOPHY & CRAFT",
    title: "About Aether Arcana",
    subtitle: "A quiet bridge between timeless archetypal art and intentional modern decision-making.",
    storyTitle: "Why We Built This Sanctuary",
    storyParagraphs: [
      "Aether Arcana began with a straightforward desire: to rescue online tarot from cluttered layouts, intrusive tracking pixels, and anxiety-driven fortune-telling tropes.",
      "Deep midnight navy tones, disciplined typography, and unhurried whitespace encourage a calmer state of attention before a single card is drawn.",
      "Our 22 Major Arcana deck pairs crisp geometric emblems with reflective readings designed to honor your own agency across Thai, English, and Traditional Chinese.",
    ],
    philosophyTitle: "Three Guiding Principles",
    pillars: [
      {
        title: "Transparency First",
        description: "Zero ad trackers, honest demo checkout notices, and client-side privacy by design.",
      },
      {
        title: "Agency Over Fatalism",
        description: "Every spread highlights actionable framing and open reflection rather than rigid predictions.",
      },
      {
        title: "Trilingual Craft",
        description: "Thoughtfully authored—never mechanically mangled—across Thai, English, and Traditional Chinese.",
      },
    ],
    disclaimerTitle: "Intended Scope",
    disclaimerBody:
      "Aether Arcana is offered strictly for cultural reflection, mindfulness, and personal entertainment. It does not substitute for medical, psychological, legal, or financial advice.",
    ctaButton: "Enter Reading Room",
  },
  terms: {
    kicker: "LEGAL FRAMEWORK",
    title: "Terms of Service",
    lastUpdated: "Last updated: December 1, 2026",
    intro:
      "These Terms of Service govern your use of the Aether Arcana web application and its interactive static preview features.",
    clauses: [
      {
        num: "Clause 1",
        title: "Scope of Platform",
        body: [
          "Aether Arcana provides interactive tarot symbolism spreads, educational essays, and local-storage personal journaling tools.",
        ],
      },
      {
        num: "Clause 2",
        title: "Reflective & Entertainment Purpose Only",
        body: [
          "All card meanings and synthesized spreads are presented strictly for contemplation and personal inspiration.",
          "Nothing on this site constitutes medical, psychiatric, legal, tax, or investment advice.",
        ],
      },
      {
        num: "Clause 3",
        title: "Free Daily Access & Demo Accounts",
        body: [
          "Guests receive complimentary daily spreads without registration. Optional demo accounts allow local archiving and feature previewing.",
        ],
      },
      {
        num: "Clause 4",
        title: "Acceptable Conduct",
        body: [
          "Users agree not to misuse the platform for unlawful content, automated scraping, or disruption of hosting infrastructure.",
        ],
      },
      {
        num: "Clause 5",
        title: "Original Intellectual Property",
        body: [
          "All Aether Arcana brand marks, geometric tarot vector emblems, copy, and source code remain original works protected under applicable laws.",
        ],
      },
      {
        num: "Clause 6",
        title: "Simulated Commerce & Pricing",
        body: [
          "Displayed prices and checkout interfaces operate as non-transactional interactive demonstrations; no real currency is charged.",
        ],
      },
      {
        num: "Clause 7",
        title: "Local Data Control & Deletion",
        body: [
          "Users maintain sole control over entries stored inside browser LocalStorage and may wipe them instantly at any time.",
        ],
      },
      {
        num: "Clause 8",
        title: "Availability",
        body: [
          "While engineered for resilient static edge hosting, uninterrupted uptime is not guaranteed against local cache clears or maintenance windows.",
        ],
      },
      {
        num: "Clause 9",
        title: "Modifications",
        body: [
          "We may refine these terms periodically alongside platform updates, reflected by the revision date above.",
        ],
      },
      {
        num: "Clause 10",
        title: "Governing Principles",
        body: [
          "These terms are interpreted under general digital commerce and consumer transparency standards.",
        ],
      },
      {
        num: "Clause 11",
        title: "Contact Information",
        body: [
          "Questions regarding these terms may be directed to hello@aether-arcana.studio.",
        ],
      },
    ],
  },
  privacy: {
    kicker: "PRIVACY & DATA SOVEREIGNTY",
    title: "Privacy & Cookie Policy",
    lastUpdated: "Last updated: December 1, 2026",
    intro:
      "Aether Arcana follows a strict local-first architecture so your private questions never leave your browser.",
    tocTitle: "Policy Directory (Clauses 12–21)",
    clauses: [
      {
        id: "clause-12",
        num: "Clause 12",
        title: "Minimal Data Architecture",
        body: [
          "Tarot reflections, deck shuffling, and synthesis run locally in your browser without sending personal questions to external ad databases.",
        ],
      },
      {
        id: "clause-13",
        num: "Clause 13",
        title: "Browser LocalStorage Usage",
        body: [
          "Your selected UI language, remaining daily credits, demo account profile, and saved journal spreads reside strictly inside your device's LocalStorage.",
        ],
      },
      {
        id: "clause-14",
        num: "Clause 14",
        title: "Purpose of Local Persistence",
        body: [
          "Local persistence ensures smooth multi-page navigation, language continuity across TH/EN/ZH, and optional history recall.",
        ],
      },
      {
        id: "clause-15",
        num: "Clause 15",
        title: "Absence of Third-Party Ad Trackers",
        body: [
          "We include zero social pixels, zero third-party behavioral retargeting scripts, and zero invasive fingerprinting.",
        ],
      },
      {
        id: "clause-16",
        num: "Clause 16",
        title: "Transport & Header Security",
        body: [
          "Pages are served over HTTPS with strict Content-Type, Frame-Options, and Referrer security headers.",
        ],
      },
      {
        id: "clause-17",
        num: "Clause 17",
        title: "Your Control & Erasure Rights",
        body: [
          "You may inspect or erase individual saved readings or clear your entire local profile directly from /profile.",
        ],
      },
      {
        id: "clause-18",
        num: "Clause 18",
        title: "Younger Visitors",
        body: [
          "This platform is intended for reflective adult audiences; minors should explore symbolic tools with guardian guidance.",
        ],
      },
      {
        id: "clause-19",
        num: "Clause 19",
        title: "External References",
        body: [
          "Should any external link be provided, that destination operates under its own independent privacy terms.",
        ],
      },
      {
        id: "clause-20",
        num: "Clause 20",
        title: "Cookie & Storage Policy",
        body: [
          "Storage preferences are organized into three clear tiers: (1) Strictly Necessary for consent state and security, (2) Preferences for TH/EN/ZH language and saved journal state, and (3) Optional Performance Diagnostics disabled by default.",
          "You may reopen and adjust your storage preferences anytime via the 'Cookie Settings' link in the footer.",
        ],
      },
      {
        id: "clause-21",
        num: "Clause 21",
        title: "Policy Updates & Contact",
        body: [
          "Any future updates will be documented clearly here. Reach us at hello@aether-arcana.studio.",
        ],
      },
    ],
  },
  cookie: {
    bannerTitle: "Respecting Your Quiet Space",
    bannerBody:
      "We rely solely on essential browser storage to remember your language, daily spreads, and private journal—zero ad tracking pixels.",
    acceptAll: "Accept All",
    essentialOnly: "Essential Only",
    customize: "Customize",
    modalTitle: "Privacy & Storage Preferences",
    modalDesc: "Choose which browser storage categories remain active during your visit.",
    necessaryTitle: "Strictly Necessary",
    necessaryDesc: "Maintains security headers, consent record, and core page navigation.",
    prefsTitle: "Language & Tarot Journal",
    prefsDesc: "Preserves TH/EN/ZH preference and locally archived tarot readings.",
    analyticsTitle: "Local Performance Diagnostics",
    analyticsDesc: "Optional non-identifying render checks; never transmits personal questions.",
    marketingTitle: "Marketing & Tracking",
    marketingDesc: "Off by default — Aether Arcana loads zero external advertising pixels or third-party trackers.",
    savePrefs: "Save Preferences",
    policyLinkLabel: "Read Cookie Policy (Clause 20)",
    alwaysActive: "Always Active",
  },
  footer: {
    tagline: "Read the Unseen • Shape Your Path",
    brandNote:
      "A calm nocturnal tarot sanctuary dedicated to clear reflection, timeless symbolism, and personal sovereignty.",
    exploreTitle: "Explore",
    legalTitle: "Governance",
    contactTitle: "Contact",
    contactEmail: "hello@aether-arcana.studio",
    privacyLink: "Privacy Policy",
    termsLink: "Terms of Service",
    aboutLink: "About Us",
    cookieSettingsBtn: "Cookie Settings",
    copyright: "© 2026 Aether Arcana Studio. All rights reserved.",
    disclaimer: "For personal contemplation & cultural artistry only — not medical, legal, or financial advice.",
  },
  notFound: {
    kicker: "404 • UNCHARTED ARCANA",
    title: "This Sanctuary Page Was Not Found",
    subtitle:
      "The path you followed does not appear on our current celestial map, yet the reading room remains open.",
    homeCta: "Return Home",
    readingCta: "Open Reading Room",
  },
};
