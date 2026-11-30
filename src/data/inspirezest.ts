export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  location: string;
  sector: string;
  category: "Web & E-Commerce" | "Branding & Logos" | "Healthcare & Education" | "Hospitality & Retail";
  image: string;
  tags: string[];
  summary: string;
  featured?: boolean;
}

export interface ServiceItem {
  id: string;
  slug: string;
  tag: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  href: string;
}

export const COMPANY = {
  name: "InspireZest Technologies",
  legalName: "InspireZest Technologies Pvt. Ltd.",
  shortName: "InspireZest",
  eyebrow: "IT & Digital Solutions · Kollam & Abu Dhabi",
  tagline: "Designed properly. Built faster.",
  subTagline:
    "InspireZest Technologies Pvt. Ltd. — crafting high-performance websites, custom software, mobile apps, and AI integrations that elevate ambitious businesses.",
  email: "info@inspirezesttechnologies.com",
  phones: ["+91 9037374266", "+91 9037613266"],
  whatsappUrl: "https://wa.me/+919037374266",
  offices: {
    india: {
      country: "India HQ",
      address: "2nd Floor, Velayudha Mansion, SN College Junction, Kollam, Kerala, India - 691001",
      shortAddress: "SN College Junction, Kollam, Kerala 691001",
    },
    uae: {
      country: "UAE Branch",
      address: "M26, Mussafah, Abu Dhabi, United Arab Emirates (UAE)",
      shortAddress: "M26, Mussafah, Abu Dhabi, UAE",
    },
  },
  socials: {
    linkedin: "https://www.linkedin.com/company/inspirezest/?viewAsMember=true",
    facebook: "https://www.facebook.com/inspirezesttechnologies",
    instagram: "https://www.instagram.com/inspirezesttechnologies",
    youtube: "https://www.youtube.com/@inspirezesttechnologies",
  },
  mission:
    "At InspireZest Technologies, our mission is to be the catalyst for your business success. We strive to provide best-in-class software solutions that exceed expectations through cutting-edge engineering, measurable growth, and compelling digital experiences.",
  vision:
    "Our vision is to drive positive transformation across the global business landscape through thoughtful design, intelligent AI automation, and an unwavering commitment to client satisfaction.",
};

export const TRUST_BADGES = [
  { name: "DPIIT Recognized Startup", image: "/images/DPIIT.png" },
  { name: "Startup India", image: "/images/startupindia.png" },
  { name: "Kerala Startup Mission", image: "/images/startupmission.png" },
  { name: "MSME Registered", image: "/images/msme-logo.png" },
];

export const TECH_STACK = [
  { name: "Python", image: "/images/py.png" },
  { name: "Django", image: "/images/dj.png" },
  { name: "Flask", image: "/images/fl.png" },
  { name: "React", image: "/images/re.png" },
  { name: "CSS3 & Modern UI", image: "/images/css.png" },
];

export const DIRECTORS = [
  {
    name: "Piyush Babu",
    role: "Managing Director",
    image: "/images/piyush.jpeg",
    bio: "Leading InspireZest Technologies across India and the UAE with a focus on scalable enterprise architectures, AI automation, and strategic digital transformation.",
  },
  {
    name: "Aswathy A S",
    role: "Director",
    image: "/images/aswathy.jpeg",
    bio: "Driving design excellence, client success, and cross-functional delivery across web platforms, branding systems, and digital growth engagements.",
  },
];

export const CLIENT_NAMES = [
  "Winskart",
  "Atrium Design Studio",
  "Homely Spices",
  "Vimala Hridaya",
  "Nila Palace",
  "Frankstreet",
  "Bishop Jerome School",
  "Global Compact",
  "AMCOS",
  "MASKN",
  "TSCPI",
  "My Health Spot",
  "S S Samithi",
  "Dentouch",
  "Celebrations",
  "Zolo",
  "Vijaya Hospital",
  "LEADZ Study Abroad",
  "Karunya Eye Hospital",
  "Fur Haven",
  "Rosebowl Restaurant",
  "Orthopaedic Surgeons",
];

export const CAPABILITY_CELLS = [
  {
    tag: "Web",
    label: "Web & E-Commerce",
    blurb: "High-speed custom websites & conversion-ready online storefronts",
    href: "/services#web-development",
  },
  {
    tag: "Mobile",
    label: "Mobile App Development",
    blurb: "Immersive native iOS, Android & cross-platform experiences",
    href: "/services#mobile-apps",
  },
  {
    tag: "Systems",
    label: "Custom Software & ERP",
    blurb: "Tailored ERP modules, CRMs & workflow automation engines",
    href: "/services#erp-software",
  },
  {
    tag: "AI",
    label: "AI Integrations",
    blurb: "Bespoke AI agents, chatbots & process automation for your team",
    href: "/services#ai-integrations",
  },
  {
    tag: "Growth",
    label: "Digital Marketing & SEO",
    blurb: "Search ranking dominance, Google Ads & ROI-focused campaigns",
    href: "/services#digital-marketing",
  },
  {
    tag: "Branding",
    label: "Logo & Brand Identity",
    blurb: "Memorable visual identities that command instant authority",
    href: "/services#branding",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "winskart",
    slug: "winskart",
    title: "Winskart",
    location: "E-Commerce Platform · India & UAE",
    sector: "Online Retail",
    category: "Web & E-Commerce",
    image: "/images/ecom1.jpg",
    tags: ["E-Commerce", "Custom Storefront"],
    summary: "High-performance multi-category e-commerce platform engineered for fast checkout, scalable inventory, and mobile conversion.",
    featured: true,
  },
  {
    id: "atrium-design-studio",
    slug: "atrium-design-studio",
    title: "Atrium Design Studio",
    location: "Architecture & Interiors · Kerala",
    sector: "Architecture",
    category: "Branding & Logos",
    image: "/images/brand20.jpg",
    tags: ["Web Design", "Brand Identity"],
    summary: "Minimal architectural showcase and cohesive identity crafted to highlight luxury residential and commercial spaces.",
    featured: true,
  },
  {
    id: "vijaya-hospital",
    slug: "vijaya-hospital",
    title: "Vijaya Hospital",
    location: "Multi-Specialty Healthcare · Kollam",
    sector: "Healthcare",
    category: "Healthcare & Education",
    image: "/images/BrandNew_1.jpg",
    tags: ["Brand Identity", "Digital Presence"],
    summary: "Comprehensive visual identity and patient-first digital positioning for a trusted multi-specialty medical center.",
    featured: true,
  },
  {
    id: "nila-palace",
    slug: "nila-palace",
    title: "Nila Palace",
    location: "Luxury Hospitality · Kerala",
    sector: "Hospitality",
    category: "Hospitality & Retail",
    image: "/images/brand12.jpg",
    tags: ["Hospitality", "Branding"],
    summary: "Refined hospitality branding and digital guest experience reflecting premium warmth and regional heritage.",
    featured: true,
  },
  {
    id: "leadz-study-abroad",
    slug: "leadz-study-abroad",
    title: "LEADZ Study Abroad",
    location: "Overseas Education Consultancy",
    sector: "Education",
    category: "Healthcare & Education",
    image: "/images/BrandNew_2.jpg",
    tags: ["Branding", "Lead Generation"],
    summary: "Modern identity and student inquiry ecosystem built to inspire trust among international university applicants.",
    featured: true,
  },
  {
    id: "homely-spices",
    slug: "homely-spices",
    title: "Homely Spices",
    location: "FMCG & Culinary · Kerala",
    sector: "Food & Retail",
    category: "Hospitality & Retail",
    image: "/images/brand11.jpg",
    tags: ["Packaging", "Brand Identity"],
    summary: "Authentic spice packaging and brand identity celebrating pure Kerala flavours.",
  },
  {
    id: "vimala-hridaya",
    slug: "vimala-hridaya",
    title: "Vimala Hridaya Convent School",
    location: "Educational Institution · Kollam",
    sector: "Education",
    category: "Healthcare & Education",
    image: "/images/brand9.jpg",
    tags: ["Web Portal", "Branding"],
    summary: "Structured school web presence and cohesive institutional branding for students and parents.",
  },
  {
    id: "frankstreet",
    slug: "frankstreet",
    title: "Frankstreet",
    location: "Contemporary Fashion Retail",
    sector: "Apparel",
    category: "Hospitality & Retail",
    image: "/images/brand10.jpg",
    tags: ["Retail", "Logo Design"],
    summary: "Bold streetwear-inspired visual identity engineered for strong recall across storefronts and apparel tags.",
  },
  {
    id: "karunya-eye-hospital",
    slug: "karunya-eye-hospital",
    title: "Karunya Eye Hospital",
    location: "Ophthalmic Care · Kerala",
    sector: "Healthcare",
    category: "Healthcare & Education",
    image: "/images/web3.jpg",
    tags: ["Web Development", "Appointment Flow"],
    summary: "Accessible medical website designed for effortless doctor discovery and appointment booking.",
  },
  {
    id: "fur-haven",
    slug: "fur-haven",
    title: "Fur Haven",
    location: "Pet Care & Veterinary",
    sector: "Pet Services",
    category: "Web & E-Commerce",
    image: "/images/web4.jpg",
    tags: ["Web Design", "Booking UI"],
    summary: "Warm, responsive web platform connecting pet owners with grooming and veterinary care.",
  },
  {
    id: "rosebowl-restaurant",
    slug: "rosebowl-restaurant",
    title: "Rosebowl Restaurant",
    location: "Fine Dining & Culinary",
    sector: "Hospitality",
    category: "Hospitality & Retail",
    image: "/images/web5.jpg",
    tags: ["Web Design", "Menu Experience"],
    summary: "Appetizing digital dining showcase highlighting signature menus and table reservations.",
  },
  {
    id: "orthopaedic-surgeons",
    slug: "orthopaedic-surgeons",
    title: "Orthopaedic Surgeons Association",
    location: "Medical Association Portal",
    sector: "Healthcare",
    category: "Web & E-Commerce",
    image: "/images/web_dev2.jpg",
    tags: ["Web Application", "Member Portal"],
    summary: "Custom web portal built for medical professionals, conferences, and member communications.",
  },
  {
    id: "bishop-jerome-school",
    slug: "bishop-jerome-school",
    title: "Bishop Jerome School",
    location: "Academic Institution · Kollam",
    sector: "Education",
    category: "Healthcare & Education",
    image: "/images/brand2.jpg",
    tags: ["Branding", "Institutional Identity"],
    summary: "Distinguished academic emblem and visual identity.",
  },
  {
    id: "global-compact",
    slug: "global-compact",
    title: "Global Compact",
    location: "Corporate & Industrial",
    sector: "Enterprise",
    category: "Branding & Logos",
    image: "/images/brand3.jpg",
    tags: ["Logo", "Corporate Identity"],
    summary: "Crisp corporate identity engineered for international credibility.",
  },
  {
    id: "amcos",
    slug: "amcos",
    title: "AMCOS",
    location: "Engineering & Manufacturing",
    sector: "Industrial",
    category: "Branding & Logos",
    image: "/images/brand4.jpg",
    tags: ["Logo Design", "Brand System"],
    summary: "Industrial-strength geometric brand mark and stationery guidelines.",
  },
  {
    id: "maskn",
    slug: "maskn",
    title: "MASKN",
    location: "Real Estate & Architecture",
    sector: "Real Estate",
    category: "Branding & Logos",
    image: "/images/brand5.jpg",
    tags: ["Brand Identity", "Visual System"],
    summary: "Modern architectural luxury branding tailored for property developments.",
  },
  {
    id: "tscpi",
    slug: "tscpi",
    title: "TSCPI",
    location: "Training & Consulting",
    sector: "Consulting",
    category: "Branding & Logos",
    image: "/images/brand6.jpg",
    tags: ["Corporate Logo", "Identity"],
    summary: "Authoritative corporate mark for training and consulting excellence.",
  },
  {
    id: "my-health-spot",
    slug: "my-health-spot",
    title: "My Health Spot",
    location: "Healthcare & Diagnostics",
    sector: "Healthcare",
    category: "Healthcare & Education",
    image: "/images/brand7.jpg",
    tags: ["Healthcare", "Logo Design"],
    summary: "Approachable wellness brand mark conveying trust and clinical precision.",
  },
  {
    id: "dentouch",
    slug: "dentouch",
    title: "Dentouch",
    location: "Dental Care & Aesthetics",
    sector: "Healthcare",
    category: "Healthcare & Education",
    image: "/images/brand13.jpg",
    tags: ["Brand Identity", "Clinic Design"],
    summary: "Clean, reassuring dental brand identity and signage.",
  },
  {
    id: "celebrations",
    slug: "celebrations",
    title: "Celebrations",
    location: "Events & Hospitality",
    sector: "Events",
    category: "Hospitality & Retail",
    image: "/images/brand14.jpg",
    tags: ["Logo", "Brand Collateral"],
    summary: "Festive yet refined branding crafted for memorable event experiences.",
  },
  {
    id: "zolo",
    slug: "zolo",
    title: "Zolo",
    location: "Lifestyle & Living",
    sector: "Hospitality",
    category: "Hospitality & Retail",
    image: "/images/brand15.jpg",
    tags: ["Brand Mark", "Identity"],
    summary: "Contemporary lifestyle identity built for urban living audiences.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "web-development",
    slug: "web-development",
    tag: "Web",
    title: "Web Design & Development",
    shortDesc:
      "Stop losing leads to outdated websites. We engineer blazing-fast, responsive platforms using React, Next.js, Django, and Flask that turn visitors into enquiries.",
    fullDesc:
      "From sleek corporate sites to complex web applications, our seasoned developers blend visual craft with rock-solid backend engineering in Python, Django, Flask, and React.",
    deliverables: ["Custom UI/UX Architecture", "Next.js / React / Django Stack", "Technical SEO & Speed Optimization", "CMS & Admin Dashboards"],
    href: "/services#web-development",
  },
  {
    id: "ecommerce-development",
    slug: "ecommerce-development",
    tag: "Commerce",
    title: "E-Commerce Development",
    shortDesc:
      "Seamless, high-converting online stores engineered with intuitive product discovery, secure payment gateways, and automated inventory management.",
    fullDesc:
      "Every online retail brand is unique. We build bespoke e-commerce platforms tailored to maximize average order value, checkout speed, and customer retention.",
    deliverables: ["Custom Storefront Design", "Razorpay / Stripe / UAE Gateways", "Inventory & Order Automation", "Conversion Rate Optimization"],
    href: "/services#ecommerce-development",
  },
  {
    id: "mobile-apps",
    slug: "mobile-apps",
    tag: "Mobile",
    title: "Mobile App Development",
    shortDesc:
      "Immersive iOS and Android apps built for smooth performance, intuitive gestures, and lasting user engagement in the palm of your customers' hands.",
    fullDesc:
      "We take mobile ideas from wireframe to App Store and Play Store launch, building scalable native and cross-platform experiences engineered for real-world usage.",
    deliverables: ["iOS & Android Apps", "Cross-Platform Architecture", "Push Notifications & Offline Sync", "App Store Deployment"],
    href: "/services#mobile-apps",
  },
  {
    id: "erp-software",
    slug: "erp-software",
    tag: "Systems",
    title: "Custom Software & ERP Development",
    shortDesc:
      "Tailor-made ERP modules, CRMs, and enterprise software built around your exact operational workflows so your software adapts to your business.",
    fullDesc:
      "As companies scale, off-the-shelf spreadsheets break down. We engineer bespoke Enterprise Resource Planning systems integrating HR, billing, inventory, and reporting.",
    deliverables: ["Custom ERP & CRM Modules", "Role-Based Access Portals", "Automated Billing & Inventory", "Third-Party API Integrations"],
    href: "/services#erp-software",
  },
  {
    id: "ai-integrations",
    slug: "ai-integrations",
    tag: "AI",
    title: "Bespoke AI Integrations",
    shortDesc:
      "Harness artificial intelligence to automate customer support, qualify leads, streamline internal operations, and unlock predictive business insights.",
    fullDesc:
      "Our AI engineers design and integrate practical LLM workflows, intelligent chat assistants, and automated pipelines directly into your existing web and ERP stack.",
    deliverables: ["Custom AI Chat Assistants", "Workflow & Support Automation", "Document & Data Processing", "CRM AI Lead Qualification"],
    href: "/services#ai-integrations",
  },
  {
    id: "digital-marketing",
    slug: "digital-marketing",
    tag: "Growth",
    title: "Digital Marketing, SEO & Google Ads",
    shortDesc:
      "Data-driven SEO, high-ROI Google Ads management, and social media campaigns engineered to boost search visibility and cut acquisition costs.",
    fullDesc:
      "Be visible when customers search. We combine technical on-page SEO, authoritative backlinks, and targeted Google PPC campaigns to deliver sustainable organic and paid traffic.",
    deliverables: ["Technical & Local SEO", "Google Search & Display PPC", "Social Media Marketing", "Conversion Analytics & Reporting"],
    href: "/services#digital-marketing",
  },
  {
    id: "branding",
    slug: "branding",
    tag: "Identity",
    title: "Branding & Logo Designing",
    shortDesc:
      "Distinctive, timeless logos and comprehensive brand identities that differentiate your business and build immediate credibility across every touchpoint.",
    fullDesc:
      "A brand is more than a mark—it is a promise. We craft complete visual identities, typography systems, packaging, and corporate brand books tailored to your audience.",
    deliverables: ["Custom Logo Systems", "Brand Guidelines & Color Systems", "Packaging & Print Collateral", "Social Media Brand Kits"],
    href: "/services#branding",
  },
];

export const LANES_COMPARISON = [
  {
    feature: "Turnaround",
    lane1: "2 to 4 weeks",
    lane2: "4 to 10 weeks",
  },
  {
    feature: "Design Process",
    lane1: "AI-accelerated concepting, refined by our senior designers",
    lane2: "Full strategy workshops, wireframing & custom UI architecture",
  },
  {
    feature: "Engineering Stack",
    lane1: "Next.js / React / Tailwind high-speed marketing & business sites",
    lane2: "Full-stack Python, Django, Flutter apps, Custom ERP & AI pipelines",
  },
  {
    feature: "Content & Copy",
    lane1: "Structured conversion copy crafted & polished by our team",
    lane2: "Deep brand narrative, product copywriting & SEO architecture",
  },
  {
    feature: "Post-Launch Care",
    lane1: "Dedicated onboarding & ongoing maintenance options",
    lane2: "Full SLA support, analytics tuning & iterative scaling",
  },
  {
    feature: "Best For",
    lane1: "Ambitious SMEs, startups & clinics launching high-impact web presences fast",
    lane2: "Enterprises, custom e-commerce, mobile ecosystems & bespoke software",
  },
];

export const PROCESS_STEPS = [
  {
    num: "01",
    label: "Discovery",
    title: "We map your business goals first.",
    body: "Whether you're launching a brand website in Kollam or scaling an enterprise portal in Abu Dhabi, we start by understanding your audience, bottlenecks, and conversion targets.",
  },
  {
    num: "02",
    label: "Exploration",
    title: "Rapid concepts. Sharp directions.",
    body: "Using modern AI-assisted prototyping alongside human creative direction, we explore visual systems, layout hierarchies, and brand moods in days rather than months.",
  },
  {
    num: "03",
    label: "Refinement",
    title: "Designers elevate every pixel.",
    body: "Our UI/UX designers refine typography, spacing, dark-mode contrast, and responsive layouts until every interaction feels cohesive, deliberate, and effortless.",
  },
  {
    num: "04",
    label: "Engineering & QA",
    title: "Clean code. Rigorous testing.",
    body: "Built on modern stacks—Next.js, React, Python, Django, and Flutter—with strict quality assurance across speed, mobile viewports, security, and technical SEO.",
  },
  {
    num: "05",
    label: "Launch & Scale",
    title: "We ship on time, then help you grow.",
    body: "Our agile workflow guarantees punctual launches without cutting corners. Post-launch, our SEO, Google Ads, and support teams keep your momentum compounding.",
  },
];

export const PROOF_STATS = [
  {
    num: "500+",
    label: "Completed Projects",
    desc: "Websites, mobile apps, e-commerce stores, ERPs, and brand identities shipped across industries.",
  },
  {
    num: "200+",
    label: "Active Clients",
    desc: "Long-term partnerships across India, the UAE, and global markets built on transparent delivery.",
  },
  {
    num: "1M+",
    label: "Lines of Code",
    desc: "Production software engineered with Python, Django, Flask, React, Next.js, and Flutter.",
  },
  {
    num: "2 Hubs",
    label: "India & UAE",
    desc: "Serving local and international businesses from Kollam, Kerala and Mussafah, Abu Dhabi.",
  },
];

export const WHY_TILES = [
  {
    num: "01",
    title: "Expertise across full-stack & AI.",
    body: "From Python and Django backends to React frontends, Flutter mobile apps, and bespoke AI integrations, our specialists handle complex engineering under one roof.",
  },
  {
    num: "02",
    title: "Transparent communication.",
    body: "No jargon or disappearing acts. We keep you informed at every milestone with clear timelines, live previews, and direct access to the people building your product.",
  },
  {
    num: "03",
    title: "Quality assurance & timely delivery.",
    body: "Rigorous multi-device testing is embedded into our agile workflow—ensuring reliable, bug-free software delivered on schedule without compromising craft.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Aswin",
    role: "AI & Digital Transformation Client",
    quote:
      "InspireZest has been instrumental in propelling our business to new heights. Their AI integrations and digital solutions have not only optimized our processes but have also enhanced our customer experience. We're incredibly impressed with their expertise!",
  },
  {
    name: "Anshad",
    role: "Web & AI Growth Partner",
    quote:
      "Choosing InspireZest was a game-changer for our business. Their seamless integration of AI technologies and web development expertise catapulted our online presence to new heights, resulting in increased engagement and revenue.",
  },
  {
    name: "Priya",
    role: "Custom Solutions Client",
    quote:
      "InspireZest's team demonstrated unparalleled expertise and professionalism throughout our project. Their ability to understand our unique needs and deliver tailored solutions made them an invaluable partner in our journey towards digital success.",
  },
  {
    name: "David",
    role: "Enterprise Operations Client",
    quote:
      "InspireZest truly understands the pulse of modern business. Their innovative AI integrations and seamless digital solutions have not only streamlined our operations but also enhanced our competitive edge.",
  },
  {
    name: "Ganesh",
    role: "Brand & Web Client",
    quote:
      "InspireZest exceeded all our expectations! Their team's dedication, creativity, and technical prowess brought our vision to life, delivering results that truly set us apart in the market.",
  },
];

export interface BlogPostSection {
  heading: string;
  body: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  tag: "Web Engineering" | "AI Integration" | "Brand & SEO" | "Enterprise Systems" | "E-Commerce" | "Mobile Apps";
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  image: string;
  featured?: boolean;
  sections: BlogPostSection[];
}

export interface FaqItem {
  category: "Web & Apps" | "AI & ERP" | "Pricing & Timelines" | "SEO & Branding" | "Support & Offices";
  q: string;
  a: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "why-nextjs-architecture-converts-better",
    tag: "Web Engineering",
    title: "Why High-Speed Next.js Architecture Converts Better Than Legacy Templates",
    excerpt:
      "Slow load times silently kill enquiries. Learn how clean component engineering, edge caching, and immediate above-the-fold clarity lift conversion rates.",
    date: "November 2026",
    readTime: "4 min",
    author: "InspireZest Engineering",
    image: "/images/ecom1.jpg",
    featured: true,
    sections: [
      {
        heading: "Speed is the first impression your brand makes",
        body: [
          "Most business websites lose prospective customers before the hero headline even finishes rendering. Heavy template themes, unoptimized multi-megabyte assets, and bloated JavaScript bundles force mobile visitors to wait three to six seconds on cellular connections.",
          "At InspireZest Technologies, we build marketing websites and web applications on Next.js App Router, React, and TypeScript—eliminating unused template overhead so pages render instantly and stay responsive under load.",
        ],
      },
      {
        heading: "What changes when you move off bloated templates",
        body: [
          "Replacing generic themes with clean, modular engineering improves both user perception and search rankings.",
        ],
        bullets: [
          "Sub-second First Contentful Paint via pre-rendered static & server routes",
          "Zero layout shifts and smooth 60fps GSAP scroll choreography",
          "Cleaner semantic HTML and structured metadata for Google indexing",
          "Tailored lead capture flows instead of generic contact widgets",
        ],
      },
      {
        heading: "Built to convert, not just look good in screenshots",
        body: [
          "Every layout decision should support an action: booking a discovery call, messaging on WhatsApp, or requesting a custom quote. Combining instant performance with clear visual hierarchy turns passive visitors into qualified enquiries.",
        ],
      },
    ],
  },
  {
    slug: "practical-ai-workflows-for-businesses",
    tag: "AI Integration",
    title: "Practical AI Workflows That Streamline Real Business Operations",
    excerpt:
      "Beyond buzzwords: how custom AI assistants, automated lead triage, and ERP connectors save teams hours every single week.",
    date: "November 2026",
    readTime: "5 min",
    author: "InspireZest AI Team",
    image: "/images/web3.jpg",
    sections: [
      {
        heading: "Moving past AI hype to measurable ROI",
        body: [
          "Artificial intelligence only creates value when it fits naturally into the tools your team already uses. Standalone demos rarely survive daily operations—connected workflows do.",
          "Our engineering team integrates LLM capabilities directly into customer portals, booking engines, and Python/Django backends so repetitive tasks happen automatically.",
        ],
      },
      {
        heading: "High-impact AI use cases we deploy",
        body: [
          "Across healthcare clinics, retail storefronts, and service enterprises in India and the UAE, three patterns consistently deliver immediate returns:",
        ],
        bullets: [
          "24/7 context-aware customer support & appointment qualification bots",
          "Automated invoice, order, and document extraction fed directly into your ERP",
          "Smart CRM lead scoring that routes hot inquiries straight to your sales team",
          "Natural-language internal search over SOPs, catalogs, and client records",
        ],
      },
    ],
  },
  {
    slug: "brand-identity-and-local-seo-dominance",
    tag: "Brand & SEO",
    title: "Pairing Timeless Brand Identity With Local & Global Search Dominance",
    excerpt:
      "Why cohesive branding paired with technical SEO and structured Google Ads outperforms disconnected agency campaigns.",
    date: "October 2026",
    readTime: "4 min",
    author: "InspireZest Growth Studio",
    image: "/images/brand20.jpg",
    sections: [
      {
        heading: "Traffic without trust wastes your ad budget",
        body: [
          "Running Google Ads or ranking on page one only pays off when visitors trust what they see within three seconds of landing. Inconsistent logos, mismatched typography, and outdated landing pages drive bounce rates up and increase cost-per-acquisition.",
          "When your brand identity, website experience, technical SEO, and paid search campaigns are built by one unified team, every click compounds.",
        ],
      },
      {
        heading: "Our integrated search & brand formula",
        body: [
          "We pair crisp visual design with disciplined search engineering:",
        ],
        bullets: [
          "Memorable logo marks & visual systems tailored to your market positioning",
          "Clean URL architecture, schema markup, and fast Core Web Vitals",
          "High-intent local SEO across Kerala, India & Abu Dhabi / UAE service regions",
          "Conversion-tracked Google Search & Display campaigns focused on lowering CPA",
        ],
      },
    ],
  },
  {
    slug: "custom-erp-vs-off-the-shelf-software",
    tag: "Enterprise Systems",
    title: "Custom ERP vs. Off-the-Shelf Software: When Off-the-Shelf Breaks Down",
    excerpt:
      "As teams scale, rigid SaaS subscriptions and disconnected spreadsheets create operational drag. Here is how to tell when custom software pays for itself.",
    date: "October 2026",
    readTime: "5 min",
    author: "InspireZest Systems",
    image: "/images/web_dev2.jpg",
    sections: [
      {
        heading: "Signs your business has outgrown spreadsheets",
        body: [
          "Off-the-shelf tools work well at the start, but fast-growing operations quickly hit friction: per-seat licensing fees climbing every month, manual CSV exports between billing and inventory, and rigid approval flows that don't match how your team actually works.",
        ],
      },
      {
        heading: "Why custom Python & React portals scale cleanly",
        body: [
          "A bespoke ERP built around your exact rules puts inventory, HR, billing, client portals, and management dashboards under one secure roof—with zero recurring per-user tax.",
        ],
        bullets: [
          "Role-based access tailored to branch managers, finance, and field staff",
          "Automated GST/VAT invoicing and multi-branch reporting across India & UAE",
          "Seamless API bridges to WhatsApp, payment gateways, and accounting tools",
        ],
      },
    ],
  },
  {
    slug: "ecommerce-checkout-optimization-india-uae",
    tag: "E-Commerce",
    title: "Reducing Cart Drop-Off Across Indian & UAE E-Commerce Storefronts",
    excerpt:
      "Practical UX and payment gateway improvements that turn mobile browsers into completed orders on custom online stores.",
    date: "September 2026",
    readTime: "4 min",
    author: "InspireZest Commerce",
    image: "/images/ecom1.jpg",
    sections: [
      {
        heading: "Friction in the last 30 seconds costs the sale",
        body: [
          "Shoppers in India and the UAE predominantly browse and buy on mobile devices. Forced account creation, slow page transitions between cart and payment, and unclear delivery timelines cause up to 70% of carts to be abandoned.",
        ],
      },
      {
        heading: "Essential fixes for higher conversion",
        body: [
          "Across our custom e-commerce builds like Winskart, streamlined mobile-first checkout flows consistently outperform multi-page legacy checkouts.",
        ],
        bullets: [
          "Guest checkout with instant phone/OTP or one-tap address auto-fill",
          "Native Razorpay, UPI, Stripe, and regional UAE card/wallet integrations",
          "Transparent shipping estimates and WhatsApp order confirmation updates",
        ],
      },
    ],
  },
  {
    slug: "mobile-app-ux-patterns-that-retain-users",
    tag: "Mobile Apps",
    title: "Mobile App UX Patterns That Turn First-Time Installs Into Daily Users",
    excerpt:
      "Great mobile apps feel effortless in one hand. Explore the navigation, performance, and onboarding choices behind sticky iOS and Android products.",
    date: "September 2026",
    readTime: "4 min",
    author: "InspireZest Mobile Team",
    image: "/images/web4.jpg",
    sections: [
      {
        heading: "First-minute clarity beats feature overload",
        body: [
          "Users decide whether to keep a mobile app within its first session. Long registration walls and cluttered menus drive immediate uninstalls. Progressive onboarding lets people experience core value right away.",
        ],
      },
      {
        heading: "Core principles we engineer into every mobile release",
        body: [
          "Whether building cross-platform Flutter apps or dedicated native experiences, we focus on tactile responsiveness:",
        ],
        bullets: [
          "Thumb-friendly bottom navigation and predictable gesture feedback",
          "Optimistic UI updates and graceful offline caching on weak networks",
          "Relevant, non-intrusive push notifications tied to real user actions",
        ],
      },
    ],
  },
];

export const INSIGHTS = BLOG_POSTS.slice(0, 3).map((post) => ({
  slug: post.slug,
  tag: post.tag,
  title: post.title,
  excerpt: post.excerpt,
  date: post.date,
  readTime: post.readTime,
  image: post.image,
  href: `/blog/${post.slug}`,
}));

export const FAQS: FaqItem[] = [
  {
    category: "Pricing & Timelines",
    q: "How long does it take to build a website or web application?",
    a: "Rapid-launch custom websites typically ship within 2 to 4 weeks. Complex e-commerce platforms, custom ERPs, mobile applications, and deep AI integrations run 4 to 10 weeks depending on scope. We define clear milestones upfront and deliver on time.",
  },
  {
    category: "Web & Apps",
    q: "What technologies does InspireZest build with?",
    a: "We select the best modern stack for each goal—using React, Next.js, TypeScript, and Tailwind CSS for ultra-fast frontends, Python (Django & Flask) for scalable APIs and enterprise backends, and Flutter or native tooling for iOS and Android apps.",
  },
  {
    category: "AI & ERP",
    q: "Can you integrate AI directly into our existing software or website?",
    a: "Yes. Our AI team builds bespoke integrations—from 24/7 intelligent customer support assistants and lead qualification bots to automated document processing and analytics workflows tailored to your business.",
  },
  {
    category: "Support & Offices",
    q: "Do you work with clients outside Kollam and Kerala?",
    a: "Absolutely. While our India headquarters is in Kollam, Kerala, we operate a branch office in Mussafah, Abu Dhabi (UAE) and serve clients across India, the Middle East, and internationally.",
  },
  {
    category: "SEO & Branding",
    q: "Do you offer branding, SEO, and ongoing support after launch?",
    a: "Yes. Beyond web and software engineering, we provide complete logo & brand identity design, technical SEO, Google Ads management, social media marketing, and ongoing maintenance so your digital presence continues to grow.",
  },
  {
    category: "Support & Offices",
    q: "Are you a government-recognized technology company?",
    a: "Yes. InspireZest Technologies Pvt. Ltd. is a DPIIT-recognized startup under Startup India, registered with Kerala Startup Mission (KSUM) and MSME, and operates as a registered private limited entity.",
  },
  {
    category: "Pricing & Timelines",
    q: "What is the difference between Lane 1 (Rapid Launch) and Lane 2 (Bespoke Enterprise)?",
    a: "Both lanes are 100% custom-designed and never templated. Lane 1 uses AI-accelerated exploration and modern Next.js architecture to launch high-converting business sites in 2–4 weeks. Lane 2 is built for full-scale custom software, ERPs, multi-vendor e-commerce, mobile apps, and deep AI pipelines.",
  },
  {
    category: "Web & Apps",
    q: "Do you build custom e-commerce websites with Indian and UAE payment gateways?",
    a: "Yes. We engineer custom e-commerce storefronts with full support for Razorpay, UPI, Stripe, Tabby/Tamara, and UAE merchant gateways, complete with automated inventory, invoicing, and WhatsApp order notifications.",
  },
  {
    category: "AI & ERP",
    q: "Can InspireZest build a custom ERP or CRM tailored to our exact workflow?",
    a: "Yes. We specialize in custom ERP and CRM platforms using Python (Django/Flask) and React—covering inventory, billing, HR, role-based branch portals, and third-party API connectors built around how your business operates.",
  },
  {
    category: "SEO & Branding",
    q: "How do you approach logo design and complete brand identity?",
    a: "Every logo project starts with researching your market, competitors, and target audience. We deliver original vector logos (SVG, AI, PDF, PNG), typography guidelines, color systems, and brand collateral ready for digital and print.",
  },
  {
    category: "SEO & Branding",
    q: "Can you manage our Google Ads and improve our Google Search rankings?",
    a: "Yes. Our digital marketing specialists handle technical on-page SEO, local search optimization, keyword research, ad copywriting, landing page optimization, and conversion tracking to maximize ROI and lower cost-per-acquisition.",
  },
  {
    category: "Support & Offices",
    q: "Will we be able to update content ourselves, and what happens after launch?",
    a: "Every project includes clean content management, full documentation, and onboarding training. After launch, we remain available via dedicated support plans, WhatsApp, email, and scheduled SLA maintenance.",
  },
];
