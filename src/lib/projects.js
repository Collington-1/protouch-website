// NOTE: goal/challenge/solution/results copy below is placeholder case-study
// content generated to match each screenshot's apparent industry. Replace
// with accurate details (and real metrics) from each engagement before launch.
//
// liveUrl: "" means the live link hasn't been provided yet — the "Visit
// Site" button still renders but is disabled. Fill in the URL once known.
//
// type: "website" | "app" — used to split the Projects page into the
// /projects/websites and /projects/apps sub-pages.

export const PROJECTS = [
  {
    slug: "caritas-nigeria",
    type: "website",
    title: "Caritas Nigeria",
    category: "Nonprofit",
    industry: "Nonprofit & Public Sector",
    tagline: "A trustworthy digital home for a national relief organization.",
    liveUrl: "https://caritasnigeria.org/",
    image: "/projects/caritas-nigeria.png",
    gallery: ["/projects/caritas-nigeria.png"],
    goal: "Give a long-established humanitarian organization a website that reflects the scale and credibility of its work.",
    challenge:
      "Complex program information across many regions needed to be organized clearly for donors, partners, and the public.",
    solution:
      "A clean, content-first information architecture with clear calls-to-action for donations and program discovery.",
    results: [
      { stat: "Faster", label: "content updates for staff" },
      { stat: "Clearer", label: "donor & program pathways" },
    ],
    stack: ["WordPress", "PHP", "Tailwind"],
  },
  {
    slug: "arise-capital",
    type: "website",
    title: "Arise Capital",
    category: "Real Estate",
    industry: "Real Estate & Construction",
    tagline: "A premium real estate & construction investment platform.",
    liveUrl: "https://arisecapitalmgmt.com/",
    image: "/projects/arise-capital-home.png",
    gallery: [
      "/projects/arise-capital-home.png",
      "/projects/arise-capital-construction.png",
    ],
    goal: "Position the brand as a premium player in real estate and construction investment.",
    challenge:
      "Showcase large-scale developments and investment opportunities without overwhelming prospective investors.",
    solution:
      "A polished, image-led layout with structured project showcases and investor-focused messaging.",
    results: [
      { stat: "Premium", label: "brand-consistent presentation" },
      { stat: "Streamlined", label: "investor inquiry flow" },
    ],
    stack: ["Next.js", "Tailwind", "Framer Motion"],
  },
  {
    slug: "jglobal-properties",
    type: "website",
    title: "Jglobal Properties",
    category: "Real Estate",
    industry: "Real Estate",
    tagline: "A modern listings experience for a growing property brand.",
    liveUrl: "", // TODO: add live link when available
    image: "/projects/jglobal-properties-home.png",
    gallery: ["/projects/jglobal-properties-home.png"],
    goal: "Help buyers browse and evaluate property listings with confidence.",
    challenge:
      "Present detailed property data in a way that stays fast and visually appealing on every device.",
    solution:
      "A responsive listings framework with clear filtering and high-quality property presentation.",
    results: [
      { stat: "Mobile-first", label: "browsing experience" },
      { stat: "Simplified", label: "inquiry-to-agent flow" },
    ],
    stack: ["WordPress", "Elementor", "Custom PHP"],
  },
  {
    slug: "rapid-kitchen",
    type: "website",
    title: "Rapid Kitchen",
    category: "eCommerce",
    industry: "Retail & eCommerce",
    tagline: "A UK kitchen brand's flagship eCommerce storefront.",
    liveUrl: "", // TODO: add live link when available
    image: "/projects/rapid-kitchen-2.png",
    gallery: ["/projects/rapid-kitchen-2.png"],
    goal: "Build a storefront that reflects a premium UK kitchen brand and converts browsers into buyers.",
    challenge:
      "Present a large product catalog while keeping the browsing and checkout experience simple.",
    solution:
      "A conversion-focused eCommerce build with rich product presentation and a streamlined checkout.",
    results: [
      { stat: "Optimized", label: "checkout flow" },
      { stat: "Improved", label: "product discoverability" },
    ],
    stack: ["Shopify", "Liquid", "JavaScript"],
  },
  {
    slug: "imasco-travels",
    type: "website",
    title: "Imasco Travels",
    category: "Travel",
    industry: "Travel & Logistics",
    tagline: "A booking-ready platform for a travel & logistics company.",
    liveUrl: "https://imascotravels.ca/",
    image: "/projects/imasco-travels.png",
    gallery: ["/projects/imasco-travels.png"],
    goal: "Give travelers a fast, trustworthy way to explore and book travel packages.",
    challenge:
      "Balance rich destination content with a frictionless booking and inquiry process.",
    solution:
      "A vibrant, structured layout pairing destination storytelling with clear booking CTAs.",
    results: [
      { stat: "Streamlined", label: "booking inquiries" },
      { stat: "Richer", label: "destination storytelling" },
    ],
    stack: ["Next.js", "Node.js", "Tailwind"],
  },
  {
    slug: "m-pizzas",
    type: "website",
    title: "M Pizzas",
    category: "Food & Beverage",
    industry: "Food & Beverage",
    tagline: "A wood-fired pizza brand's digital storefront in Tamale, Ghana.",
    liveUrl: "https://gh-pizza.netlify.app/",
    image: "/projects/m-pizzas.png",
    gallery: ["/projects/m-pizzas.png"],
    goal: "Create an appetizing, order-ready presence for a local premium pizza brand.",
    challenge:
      "Translate an in-person dining experience into a digital-first ordering journey.",
    solution:
      "A warm, appetite-driven design with a simple menu and ordering/contact flow.",
    results: [
      { stat: "Higher", label: "menu engagement" },
      { stat: "Simplified", label: "ordering journey" },
    ],
    stack: ["WordPress", "WooCommerce"],
  },
  {
    slug: "powersurface-decor",
    type: "website",
    title: "Powersurface Decor",
    category: "Retail",
    industry: "Retail & Home",
    tagline: "A home decor storefront with a distinctive visual identity.",
    liveUrl: "https://powersurfacedecor.com/",
    image: "/projects/powersurface-decor-home-2.png",
    gallery: ["/projects/powersurface-decor-home-2.png"],
    goal: "Reflect a bold, design-forward brand identity in the storefront experience.",
    challenge:
      "Keep a visually rich catalog performant and easy to browse across devices.",
    solution:
      "A gallery-driven storefront layout with optimized imagery and clear category navigation.",
    results: [
      { stat: "Elevated", label: "brand presentation" },
      { stat: "Faster", label: "page load times" },
    ],
    stack: ["Shopify", "JavaScript", "Tailwind"],
  },
  {
    slug: "remo-free-zone",
    type: "website",
    title: "Remo Industrial Free Zone",
    category: "Government",
    industry: "Government & Public Sector",
    tagline: "An institutional platform for an industrial free zone authority.",
    liveUrl: "https://iprfz.com/",
    image: "/projects/remo-free-zone-home.png",
    gallery: ["/projects/remo-free-zone-home.png"],
    goal: "Communicate large-scale industrial infrastructure and investment opportunities clearly.",
    challenge:
      "Present dense regulatory and investment information in an approachable, credible way.",
    solution:
      "A structured, authoritative layout with clear sections for investors, partners, and media.",
    results: [
      { stat: "Clearer", label: "investor communication" },
      { stat: "Improved", label: "information hierarchy" },
    ],
    stack: ["WordPress", "Custom PHP"],
  },
  {
    slug: "airi",
    type: "website",
    title: "AIRI",
    category: "Corporate",
    industry: "Corporate & Institutional",
    tagline: "A corporate/institutional site rebuilt for clarity and trust.",
    liveUrl: "https://airinstitute.co/",
    image: "/projects/airi-about.png",
    gallery: ["/projects/airi-about.png"],
    goal: "Modernize the organization's online presence to match its real-world reputation.",
    challenge:
      "Consolidate a broad range of institutional content without losing clarity.",
    solution:
      "A refined content structure with strong typography and a clear narrative flow.",
    results: [
      { stat: "Modernized", label: "brand presentation" },
      { stat: "Simplified", label: "site navigation" },
    ],
    stack: ["Next.js", "Tailwind"],
  },
  {
    slug: "ed-and-dre",
    type: "website",
    title: "Ed & Dre",
    category: "Corporate",
    industry: "Professional Services",
    tagline: "A polished digital presence for a professional services brand.",
    liveUrl: "https://ed-dre.com/",
    image: "/projects/ed-and-dre-2.png",
    gallery: ["/projects/ed-and-dre-2.png"],
    goal: "Build credibility and generate qualified inquiries for a professional services brand.",
    challenge:
      "Differentiate the brand in a competitive market with a limited existing digital footprint.",
    solution:
      "A confident, editorial-style layout that foregrounds expertise and client outcomes.",
    results: [
      { stat: "Stronger", label: "brand differentiation" },
      { stat: "Increased", label: "inbound inquiries" },
    ],
    stack: ["Next.js", "Tailwind"],
  },
  {
    slug: "decolossus-hotels",
    type: "website",
    title: "Decolossus Hotels",
    category: "Hospitality",
    industry: "Hospitality",
    tagline: "A refined booking-ready presence for a boutique hotel brand.",
    liveUrl: "https://decolossushotels.com/",
    image: "/projects/Decolossus-Hotels.png",
    gallery: ["/projects/Decolossus-Hotels.png"],
    goal: "Give guests a fast, elegant way to explore rooms and amenities and book directly.",
    challenge:
      "Present a premium hospitality experience online without a heavy, slow-loading site.",
    solution:
      "A visually rich, fast-loading layout with clear room showcases and a direct booking path.",
    results: [
      { stat: "Streamlined", label: "direct booking flow" },
      { stat: "Elevated", label: "brand presentation" },
    ],
    stack: ["Next.js", "Tailwind"],
  },
  {
    slug: "yebbit",
    type: "website",
    title: "Yebbit",
    category: "Technology",
    industry: "Technology & SaaS",
    tagline: "A modern product site for a technology-driven brand.",
    liveUrl: "https://www.yebbit.com/",
    image: "/projects/yebbit.png",
    gallery: ["/projects/yebbit.png"],
    goal: "Give a tech-forward product a site that matches its product quality.",
    challenge:
      "Explain a technical product simply, for both technical and non-technical visitors.",
    solution:
      "A clean, benefit-led layout with clear product explainers and a strong call-to-action.",
    results: [
      { stat: "Clearer", label: "product messaging" },
      { stat: "Improved", label: "signup conversion path" },
    ],
    stack: ["React", "Node.js"],
  },
  {
    slug: "perfectcareersng",
    type: "website",
    title: "PerfectCareersNG",
    category: "Recruitment",
    industry: "Jobs & Career Services",
    tagline: "A modern platform connecting Nigerians to jobs, scholarships, and grants.",
    liveUrl: "https://perfectcareersng.netlify.app/",
    image: "/projects/perfectcareersng.png",
    gallery: ["/projects/perfectcareersng.png"],
    goal: "Give jobseekers a fast, trustworthy hub to find verified jobs, scholarships, and grants.",
    challenge:
      "Present a high volume of listings and career advice content without feeling cluttered or untrustworthy.",
    solution:
      "A clean, credibility-focused platform pairing curated opportunity listings with practical career content.",
    results: [
      { stat: "Curated", label: "jobs, scholarships & grants" },
      { stat: "Clearer", label: "career advice pathways" },
    ],
    stack: ["Next.js", "Tailwind"],
  },
  {
    slug: "npgc-church",
    type: "website",
    title: "NPGC Church",
    category: "Nonprofit",
    industry: "Religious & Community Organization",
    tagline: "A warm, modern digital home for a growing Port Harcourt church.",
    liveUrl: "https://thenpgc.org/",
    image: "/projects/npgc-church.png",
    gallery: ["/projects/npgc-church.png"],
    goal: "Give the congregation and newcomers an inviting online home to explore sermons, programs, and events.",
    challenge:
      "Present a large volume of media — sermons, testimonials, gallery — without feeling cluttered or impersonal.",
    solution:
      "A warm, editorial layout blending video content, testimonials, and clear service information.",
    results: [
      { stat: "Richer", label: "sermon & event discovery" },
      { stat: "Warmer", label: "first impression for newcomers" },
    ],
    stack: ["Next.js", "Tailwind"],
  },
  {
    slug: "flowleadsapp",
    type: "app",
    title: "FlowLeads",
    category: "SaaS",
    industry: "WhatsApp Lead Management",
    tagline: "Follow up on every lead over WhatsApp — without risking the number you built trust on.",
    liveUrl: "https://flowleadsapp.netlify.app/",
    image: "/projects/flowleadsapp.png",
    gallery: ["/projects/flowleadsapp.png"],
    goal: "Let sales and support teams follow up on WhatsApp and email leads from one inbox, safely.",
    challenge:
      "WhatsApp numbers get banned when new lines send too many messages too fast — teams needed reach without risking the number.",
    solution:
      "A warm-up ladder that ramps new numbers gradually, a unified inbox for WhatsApp and email, and campaigns that pause themselves at the daily cap.",
    results: [
      { stat: "Safer", label: "WhatsApp number warm-up" },
      { stat: "Unified", label: "inbox for every conversation" },
    ],
    stack: ["React", "Node.js", "WhatsApp API"],
  },
];

export function getProjectsByType(type) {
  return PROJECTS.filter((p) => p.type === type);
}

export function getCategories(projects) {
  return ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
}

// Kept for any existing callers that still want the full, unfiltered list.
export const PROJECT_CATEGORIES = getCategories(PROJECTS);
