type NavItem = { label: string; href: string };
type SocialLink = { label: string; href: string };

export const siteConfig = {
  /** Wordmark shown in the header and footer. Monograph uses text, never a logo image. */
  name: "Angelo Zuffianò",
  tagline: "",
  title: "Angelo Zuffianò",
  description:
    "Senior machine learning researcher in medical imaging. Writing about physics, simulations, and the occasional side project.",
  siteUrl: "https://angelozuffiano.com",
  authorName: "Angelo Zuffianò",
  /** Public contact address; left empty so the contact form is the only way in. */
  email: "",
  language: "en",
  dateLocale: "en-US",
  locale: "en_US",
  socialImage: "/og.png",
  /** Shown in the home sidebar "About" card. */
  about:
    "Senior machine learning researcher working on AI for medical imaging. I write about the physics behind everyday devices, simulations, and side projects.",
  /**
   * The contact form posts to the Vercel function in api/contact.mjs, which
   * delivers through Resend. Set RESEND_API_KEY in Vercel (and optionally
   * CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL) to enable delivery.
   */
  contact: {
    enabled: true,
    action: "/api/contact",
    method: "post",
    responseTime: "Replies usually go out within two business days.",
  },
  /**
   * Giscus comment threads, backed by GitHub Discussions. The source repo must
   * stay PUBLIC for giscus to work (readers need to read the Discussions it
   * writes to), and the `giscus` GitHub App must be installed on the repo.
   */
  comments: {
    repo: "agaz1985/angelozuffiano",
    repoId: "R_kgDOQzEsmw",
    category: "General",
    categoryId: "DIC_kwDOQzEsm84C0ijq",
  },
  socials: [
    { label: "GitHub", href: "https://github.com/agaz1985" },
    { label: "LinkedIn", href: "https://linkedin.com/in/angantzuff" },
    { label: "RSS", href: "/rss.xml" },
  ] as SocialLink[],
};

/** Header navigation. Add or remove entries freely; the header renders them in order. */
export const navigation: NavItem[] = [
  { label: "Posts", href: "/posts/" },
  { label: "Contact", href: "/contact/" },
];

/** Secondary navigation rendered in the footer. */
export const footerNavigation: NavItem[] = [
  { label: "Contact", href: "/contact/" },
  { label: "Privacy", href: "/privacy/" },
];
