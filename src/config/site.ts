type NavItem = { label: string; href: string };
type SocialLink = { label: string; href: string };

export type ProjectLink = { label: string; href: string };

export type Project = {
  name: string;
  description: string;
  /** Preview screenshot in `public/projects/`, cropped to 16:10 by the card. */
  image: string;
  imageAlt: string;
  /**
   * Outbound links under the description. The first one also carries the
   * title and the screenshot. A private repository simply has no source link.
   */
  links: ProjectLink[];
};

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

/**
 * Side projects shown on the home page. Each entry renders as a card with its
 * preview screenshot on top; keep the description to a couple of sentences.
 */
export const projects: Project[] = [
  {
    name: "Moka Pot Simulator",
    description:
      "A stovetop moka pot you can watch in 3D. A physics model drives boiler temperature, pressure and flow while you change grind size, stove power and pot size, with cutaway, X-ray and infrared views.",
    image: "/projects/mokapotsimulator.webp",
    imageAlt:
      "Moka Pot Simulator screenshot: a green moka pot on a hotplate in a sunlit kitchen, with brew settings beside live temperature and pressure readouts.",
    links: [{ label: "Try the simulator", href: "https://mokapotsimulator.vercel.app/" }],
  },
  {
    name: "retrolm",
    description:
      "A transformer LLM inference engine written from scratch in C and 32-bit x86 assembly, cross-compiled to run on a 1998 Pentium II under FreeDOS. The inference path leans on no PyTorch, NumPy or BLAS: the linear algebra is hand-written.",
    image: "/projects/retrolm.webp",
    imageAlt:
      "retrolm banner: a pixel-art wordmark for the project over a circuit board, vacuum tubes and a floppy disk.",
    links: [{ label: "Source on GitHub", href: "https://github.com/agaz1985/retrolm" }],
  },
];

/** Header navigation. Add or remove entries freely; the header renders them in order. */
export const navigation: NavItem[] = [
  { label: "Posts", href: "/posts/" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/contact/" },
];

/** Secondary navigation rendered in the footer. */
export const footerNavigation: NavItem[] = [
  { label: "Contact", href: "/contact/" },
  { label: "Privacy", href: "/privacy/" },
];
