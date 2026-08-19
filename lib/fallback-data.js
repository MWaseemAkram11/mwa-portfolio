// Static content for the frontend-only deployment. Shaped to match what
// lib/getPortfolioData.js expects, so the site works standalone on Vercel
// with no backend at all — this IS the primary data source for now, not
// just a fallback, since NEXT_PUBLIC_API_URL is intentionally left unset.
// https://drive.google.com/file/d/1QMEzZdTp6q8_zdrJktgsImQNgrOLHmr5/view?usp=sharing
export const FALLBACK_BUNDLE = {
  profile: {
    full_name: "Muhammad Waseem Akram",
    role_title: "Senior Full Stack Developer",
    location: "Lahore, Pakistan",
    email: "mwaseemakram335@gmail.com",
    phone: "+92 302 6589335",
    tagline: "Building fast, production-grade web platforms.",
    cv_url: "https://drive.google.com/uc?export=download&id=1QMEzZdTp6q8_zdrJktgsImQNgrOLHmr5",
    photo: "/profile.jpg",
    years_experience: "5+",
    projects_shipped: "20+",
    companies_count: "6",
    clients_count: "4",
  },

  skill_groups: [
    {
      id: 1,
      name: "Frontend",
      items: [
        { id: 1, name: "React / Next.js / Angular", proficiency: 95 },
        { id: 2, name: "TypeScript / JavaScript (ES6+)", proficiency: 92 },
        { id: 3, name: "Tailwind, Material UI, Bootstrap", proficiency: 90 },
      ],
    },
    {
      id: 2,
      name: "Backend & APIs",
      items: [
        { id: 4, name: "Node.js / Express / Python / Django", proficiency: 90 },
        { id: 5, name: "REST APIs / Microservices", proficiency: 88 },
        { id: 6, name: "Auth (Auth0, JWT, OAuth2)", proficiency: 85 },
      ],
    },
    {
      id: 3,
      name: "Data & Cloud",
      items: [
        { id: 7, name: "MongoDB / PostgreSQL / MySQL", proficiency: 87 },
        { id: 8, name: "Redux / State Management", proficiency: 88 },
        { id: 9, name: "AWS, Docker, CI/CD", proficiency: 78 },
      ],
    },
    {
      id: 4,
      name: "Web3 & Tooling",
      items: [
        { id: 10, name: "Web3.js / Ether.js / Solidity", proficiency: 82 },
        { id: 11, name: "Payment Gateways / M-Pesa", proficiency: 80 },
        { id: 12, name: "Figma, OnlyOffice, Uizard AI", proficiency: 75 },
      ],
    },
  ],

  experience: [
    {
      id: 1,
      role: "Senior Software Engineer",
      company: "Retail Direct Group Pvt Ltd",
      stack: "React.js / Next.js / Angular / Node.js",
      location: "Remote · UK client",
      start_label: "Jan 2026",
      end_label: "Present",
      time_label: "Jan 2026 — Present",
      points: [
        { id: 1, text: "Own frontend delivery for two live UK e-commerce platforms, BOX and Laptop Outlet, across React, Next.js and Angular." },
        { id: 2, text: "Run technical discussions directly with UK-based stakeholders across Scrum ceremonies and roadmap planning." },
        { id: 3, text: "Drive performance optimization, third-party integrations, and code-quality reviews across both codebases." },
      ],
    },
    {
      id: 2,
      role: "Senior Software Engineer",
      company: "DotLabS Pvt Ltd",
      stack: "Next.js / React / Node.js",
      location: "Lahore, Pakistan",
      start_label: "Oct 2024",
      end_label: "Dec 2025",
      time_label: "Oct 2024 — Dec 2025",
      points: [
        { id: 4, text: "Built and maintained Node.js backend services powering production-scale applications." },
        { id: 5, text: "Shipped dynamic, high-performance UIs in Next.js and React, resolving cross-browser and responsiveness issues." },
        { id: 6, text: "Mentored junior engineers through code review and hands-on technical guidance." },
      ],
    },
    {
      id: 3,
      role: "Software Engineer",
      company: "BitBytes Pvt Ltd",
      stack: "React / Node / Redux / MongoDB",
      location: "Lahore, Pakistan",
      start_label: "Jul 2023",
      end_label: "Sep 2024",
      time_label: "Jul 2023 — Sep 2024",
      points: [
        { id: 7, text: "Designed database schemas and integrated third-party APIs across a full MERN stack." },
        { id: 8, text: "Implemented Redux for predictable state management tied to live backend responses." },
        { id: 9, text: "Owned backend Cypress testing and code analysis for optimized, production-ready releases." },
      ],
    },
    {
      id: 4,
      role: "Software Engineer",
      company: "ArhamSoft Pvt Ltd",
      stack: "React / Node / Web3.js / EVM",
      location: "Lahore, Pakistan",
      start_label: "Nov 2021",
      end_label: "Jul 2023",
      time_label: "Nov 2021 — Jul 2023",
      points: [
        { id: 10, text: "Built scalable schema designs and RESTful APIs with WebSocket-based real-time notifications." },
        { id: 11, text: "Integrated Web3.js and Ether.js to enable blockchain features inside production frontends." },
        { id: 12, text: "Resolved wallet-to-platform balance sync issues between on-chain transactions and the backend database." },
      ],
    },
  ],

  projects: [
    { id: 1, slug: "aurelle", tag: "Web · E-commerce", name: "Aurelle",
      short_description: "Full-stack luxury fragrance storefront — Next.js 16, TypeScript, Tailwind v4, and a Node/Express/PostgreSQL backend with JWT auth and guest cart merging.",
      long_description: "A complete monorepo build for a luxury fragrance and cosmetics storefront. Covers a full authentication system with OTP-based login and email notifications, a user account module, and cart/wishlist APIs backed by PostgreSQL.",
      stack: ["Next.js 16", "TypeScript", "Tailwind v4", "PostgreSQL"], live_url: null, cover_image: null,
      icon: "ShoppingBag", gradient_start: "#33d6e8", gradient_end: "#8b6cf9" },

    { id: 2, slug: "box-cwv", tag: "Web · Performance", name: "BOX — Core Web Vitals Optimization",
      short_description: "Diagnosed and resolved LCP, CLS and INP regressions across the BOX Angular & Next.js codebase.",
      long_description: "Led a full Core Web Vitals audit across BOX's Angular and Next.js surfaces — tracing image-dimension mismatches, layout shift from unsized containers, lazy-loading conflicts, and a ViewEncapsulation.ShadowDom bug hiding hero images from the LCP scanner.",
      stack: ["Angular", "Next.js", "Lighthouse", "Core Web Vitals"], live_url: "https://box.co.uk/", cover_image: "/projects/box.jpg",
      icon: "Gauge", gradient_start: "#8b6cf9", gradient_end: "#f0b866" },

    { id: 3, slug: "box-seo", tag: "Web · SEO", name: "BOX — SEO & Meta Architecture",
      short_description: "Built dynamic robots meta tag logic for category and filter pages, balancing server-side and client-side timing.",
      long_description: "Designed the robots meta tag logic deciding what gets indexed across BOX's category and filter pages, weighing SSR timing against client-side hydration to avoid indexing noise from faceted navigation.",
      stack: ["Next.js", "Angular", "Technical SEO", "SSR"], live_url: "https://box.co.uk/", cover_image: "/projects/box.jpg",
      icon: "Search", gradient_start: "#33d6e8", gradient_end: "#f0b866" },

    { id: 4, slug: "box-angular-fixes", tag: "Web · Angular", name: "BOX — Angular Component Fixes",
      short_description: "Implemented meta tags for TrackOrder & BoxReviews, and fixed a locale/slider bug affecting product pages.",
      long_description: "Rolled out Angular meta tag support for TrackOrder and BoxReviews, updated the locale from en to en-GB with SSR-safety, and fixed a price-range slider tooltip bug on product listing pages.",
      stack: ["Angular", "SSR", "i18n", "Component Debugging"], live_url: "https://box.co.uk/", cover_image: "/projects/box.jpg",
      icon: "Layers", gradient_start: "#f0b866", gradient_end: "#8b6cf9" },

    { id: 5, slug: "laptopoutlet-cwv", tag: "Web · Performance", name: "Laptop Outlet — CWV Optimization",
      short_description: "Delivered a stakeholder-facing CWV strategy and Excel workplan, fixing image and layout-shift issues at scale.",
      long_description: "Mirrored the BOX Core Web Vitals workstream for Laptop Outlet — diagnosing LCP, CLS and INP issues, then packaging findings into a workplan with confidence-level disclaimers for stakeholders.",
      stack: ["Next.js", "React", "Core Web Vitals", "Reporting"], live_url: "https://laptopoutlet.co.uk/", cover_image: "/projects/laptop-outlet.jpg",
      icon: "Gauge", gradient_start: "#33d6e8", gradient_end: "#8b6cf9" },

    { id: 6, slug: "laptopoutlet-fixes", tag: "Web · Bug Fixes", name: "Laptop Outlet — MUI & Lazy-Load Fixes",
      short_description: "Resolved MUI component conflicts and lazy-loading issues that were suppressing image rendering signals.",
      long_description: "Tracked down MUI component and lazy-loading conflicts interfering with image prioritization for Largest Contentful Paint on high-traffic product pages.",
      stack: ["React", "Material UI", "Performance"], live_url: "https://laptopoutlet.co.uk/", cover_image: "/projects/laptop-outlet.jpg",
      icon: "Wrench", gradient_start: "#8b6cf9", gradient_end: "#33d6e8" },

    { id: 7, slug: "mutopad", tag: "Web3 · Fundraising", name: "MutoPad",
      short_description: "Decentralized multi-chain fundraising platform for crypto entrepreneurs, with staking, KYC flows, and tiered token access.",
      long_description: "A decentralized fundraising platform where Muto token holders get staking, early access, and startup-token purchase rights depending on tier, with strict KYC flows to stay compliant.",
      stack: ["Solidity", "Web3.js", "React", "MongoDB"], live_url: "https://mutopad.metamuto.com/", cover_image: null,
      icon: "Coins", gradient_start: "#f0b866", gradient_end: "#33d6e8" },

    { id: 8, slug: "cryptoindex", tag: "Web3 · Trading", name: "CryptoIndex",
      short_description: "Ethereum-based multichain trading platform with wallet connect and live token management for retail investors.",
      long_description: "A multichain trading platform built on Ethereum, letting users connect a wallet and trade across networks from a single interface.",
      stack: ["Ether.js", "Solidity", "React", "Node.js"], live_url: "https://cryptoindex.com/", cover_image: null,
      icon: "TrendingUp", gradient_start: "#8b6cf9", gradient_end: "#f0b866" },

    { id: 9, slug: "simpleformations", tag: "SaaS · Compliance", name: "SimpleFormations",
      short_description: "PaaS for corporate and legal compliance management, automating business registration workflows for emerging markets.",
      long_description: "A Platform-as-a-Service helping companies manage their corporate lifecycle and due-diligence requirements, with M-Pesa payments and Auth0 for secure access.",
      stack: ["Redux Toolkit", "M-Pesa", "Auth0", "MongoDB"], live_url: "https://simpleformations.ke/", cover_image: null,
      icon: "FileCheck", gradient_start: "#33d6e8", gradient_end: "#8b6cf9" },

    { id: 10, slug: "oppo-landing", tag: "Marketing · Landing Page", name: "OPPO Find X9 Ultra — Landing Page",
      short_description: "Built a pixel-precise, mobile-first marketing landing page from scratch for oppostore.co.uk.",
      long_description: "Built every section of this product launch landing page from scratch in HTML and CSS against precise design specs — mobile-first and optimized for paid traffic.",
      stack: ["HTML5", "CSS3", "Responsive Design"], live_url: null, cover_image: null,
      icon: "Smartphone", gradient_start: "#f0b866", gradient_end: "#8b6cf9" },

    { id: 11, slug: "portfolio", tag: "Web · Personal", name: "Developer Portfolio",
      short_description: "This site — a Next.js, Tailwind and Framer Motion build driven entirely by a single content file.",
      long_description: "The site you're looking at right now. Every stat, skill, role and project comes from one data file, so the whole portfolio updates from a single source of truth.",
      stack: ["Next.js", "Tailwind CSS", "Framer Motion"], live_url: null, cover_image: null,
      icon: "Code2", gradient_start: "#8b6cf9", gradient_end: "#33d6e8" },

    { id: 12, slug: "yt-shorts", tag: "Content · AI Pipeline", name: "AI-Assisted Football Shorts Pipeline",
      short_description: "Explored an AI video workflow for a football YouTube Shorts channel using Creen.ai, KikiVoice.ai and CapCut.",
      long_description: "A side project outside client work: an AI-assisted video pipeline for football content — generating footage/voiceover with Creen.ai and KikiVoice.ai, then editing in CapCut.",
      stack: ["Creen.ai", "KikiVoice.ai", "CapCut"], live_url: null, cover_image: null,
      icon: "Video", gradient_start: "#33d6e8", gradient_end: "#f0b866" },
  ],

  certifications: [
    { id: 1, emoji: "📜", title: "MERN Stack Development", issuer: "Udemy" },
    { id: 2, emoji: "🤖", title: "Web Automation", issuer: "Pakistan Software Export Board" },
    { id: 3, emoji: "🧠", title: "JavaScript Essentials", issuer: "Udemy · 2021" },
  ],

  achievements: [
    { id: 1, emoji: "🏆", text: "5+ years across 6 companies — from Web3 startups to UK enterprise retail platforms." },
    { id: 2, emoji: "🚀", text: "Led Core Web Vitals overhauls across two live UK e-commerce platforms, BOX and Laptop Outlet." },
    { id: 3, emoji: "🤝", text: "Run technical discussions directly with UK-based stakeholders and management on a weekly basis." },
    { id: 4, emoji: "🌱", text: "Mentored junior engineers through code review and hands-on technical guidance at DotLabS." },
  ],

  services: [
    { id: 1, title: "Full-Stack Web Apps", description: "End-to-end product builds across React, Next.js, Angular and Node — from data model to deployed UI." },
    { id: 2, title: "E-commerce & Performance", description: "Storefront development plus Core Web Vitals and CWV optimization with zero visual regressions." },
    { id: 3, title: "Web3 Integration", description: "Wallet connect, smart-contract-facing frontends, and on-chain/off-chain balance sync with Web3.js & Ether.js." },
    { id: 4, title: "Team Lead & Delivery", description: "Scrum facilitation, stakeholder alignment, code review and mentorship for cross-functional engineering teams." },
  ],
};
