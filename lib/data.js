export const CV_URL =
  "https://drive.google.com/uc?export=download&id=1ExYcnYTe376HrS82kMKo_Z1LYYlwAme3";

export const NAV = [
  "About",
  "Skills",
  "Certifications",
  "Experience",
  "Projects",
  "Services",
  "Contact",
];

export const STATS = [
  { n: "5+", l: "Years Experience" },
  { n: "20+", l: "Projects Shipped" },
  { n: "6", l: "Companies & Teams" },
  { n: "4", l: "UK / EU Clients" },
];

export const SKILLS = [
  {
    group: "Frontend",
    items: [
      { n: "React / Next.js / Angular", v: 95 },
      { n: "TypeScript / JavaScript (ES6+)", v: 92 },
      { n: "Tailwind, Material UI, Bootstrap", v: 90 },
    ],
  },
  {
    group: "Backend & APIs",
    items: [
      { n: "Node.js / Express", v: 90 },
      { n: "REST APIs / Microservices", v: 88 },
      { n: "Auth (Auth0, JWT, OAuth2)", v: 85 },
    ],
  },
  {
    group: "Data & Cloud",
    items: [
      { n: "MongoDB / PostgreSQL / MySQL", v: 87 },
      { n: "Redux / State Management", v: 88 },
      { n: "AWS, Docker, CI/CD", v: 78 },
    ],
  },
  {
    group: "Web3 & Tooling",
    items: [
      { n: "Web3.js / Ether.js / Solidity", v: 82 },
      { n: "Payment Gateways / M-Pesa", v: 80 },
      { n: "Figma, OnlyOffice, Uizard AI", v: 75 },
    ],
  },
];

export const EXPERIENCE = [
  {
    role: "Senior Software Engineer",
    stack: "React.js / Next.js / Angular / Node.js",
    company: "Retail Direct Group Pvt Ltd",
    time: "Jan 2026 — Present",
    location: "Remote · UK client",
    points: [
      "Own frontend delivery for two live UK e-commerce platforms, BOX and Laptop Outlet, across React, Next.js and Angular.",
      "Run technical discussions directly with UK-based stakeholders across Scrum ceremonies and roadmap planning.",
      "Drive performance optimization, third-party integrations, and code-quality reviews across both codebases.",
    ],
  },
  {
    role: "Senior Software Engineer",
    stack: "Next.js / React / Node.js",
    company: "DotLabS Pvt Ltd",
    time: "Oct 2024 — Dec 2025",
    location: "Lahore, Pakistan",
    points: [
      "Built and maintained Node.js backend services powering production-scale applications.",
      "Shipped dynamic, high-performance UIs in Next.js and React, resolving cross-browser and responsiveness issues.",
      "Mentored junior engineers through code review and hands-on technical guidance.",
    ],
  },
  {
    role: "Software Engineer",
    stack: "React / Node / Redux / MongoDB",
    company: "BitBytes Pvt Ltd",
    time: "Jul 2023 — Sep 2024",
    location: "Lahore, Pakistan",
    points: [
      "Designed database schemas and integrated third-party APIs across a full MERN stack.",
      "Implemented Redux for predictable state management tied to live backend responses.",
      "Owned backend Cypress testing and code analysis for optimized, production-ready releases.",
    ],
  },
  {
    role: "Software Engineer",
    stack: "React / Node / Web3.js / EVM",
    company: "ArhamSoft Pvt Ltd",
    time: "Nov 2021 — Jul 2023",
    location: "Lahore, Pakistan",
    points: [
      "Built scalable schema designs and RESTful APIs with WebSocket-based real-time notifications.",
      "Integrated Web3.js and Ether.js to enable blockchain features inside production frontends.",
      "Resolved wallet-to-platform balance sync issues between on-chain transactions and the backend database.",
    ],
  },
];

export const PROJECTS = [
  {
    id: "aurelle",
    tag: "Web · E-commerce",
    name: "Aurelle",
    short:
      "Full-stack luxury fragrance storefront — Next.js 16, TypeScript, Tailwind v4, and a Node/Express/PostgreSQL backend with JWT auth and guest cart merging.",
    long:
      "A complete monorepo build for a luxury fragrance and cosmetics storefront. Covers a full authentication system with OTP-based login and email notifications, a user account module, and cart/wishlist APIs backed by PostgreSQL. Built as a personal deep-dive into Next.js 16 and Tailwind v4 ahead of senior frontend interviews.",
    stack: ["Next.js 16", "TypeScript", "Tailwind v4", "PostgreSQL"],
    liveUrl: null,
    icon: "ShoppingBag",
    grad: ["#33d6e8", "#8b6cf9"],
  },
  {
    id: "box-cwv",
    tag: "Web · Performance",
    name: "BOX — Core Web Vitals Optimization",
    short:
      "Diagnosed and resolved LCP, CLS and INP regressions across the BOX Angular & Next.js codebase.",
    long:
      "Led a full Core Web Vitals audit across BOX's Angular and Next.js surfaces — tracing image-dimension mismatches, layout shift from unsized containers, lazy-loading conflicts, and a ViewEncapsulation.ShadowDom bug that was hiding hero images from the LCP scanner entirely. Delivered a stakeholder-facing CWV strategy document with clear confidence-level disclaimers for each fix.",
    stack: ["Angular", "Next.js", "Lighthouse", "Core Web Vitals"],
    liveUrl: "https://box.co.uk/",
    icon: "Gauge",
    grad: ["#8b6cf9", "#f0b866"],
  },
  {
    id: "box-seo",
    tag: "Web · SEO",
    name: "BOX — SEO & Meta Architecture",
    short:
      "Built dynamic robots meta tag logic for category and filter pages, balancing server-side and client-side timing.",
    long:
      "Designed the robots meta tag logic that decides what gets indexed across BOX's category and filter pages, weighing the tradeoffs between server-side rendering timing and client-side hydration to avoid indexing noise from faceted navigation — a common SEO pitfall on large e-commerce catalogs.",
    stack: ["Next.js", "Angular", "Technical SEO", "SSR"],
    liveUrl: "https://box.co.uk/",
    icon: "Search",
    grad: ["#33d6e8", "#f0b866"],
  },
  {
    id: "box-angular-fixes",
    tag: "Web · Angular",
    name: "BOX — Angular Component Fixes",
    short:
      "Implemented meta tags for TrackOrder & BoxReviews, and fixed a locale/slider bug affecting product pages.",
    long:
      "Rolled out Angular meta tag support for the TrackOrder and BoxReviews components, updated the app locale from en to en-GB with SSR-safety in mind, and fixed a price-range slider tooltip bug that was misreporting values on product listing pages.",
    stack: ["Angular", "SSR", "i18n", "Component Debugging"],
    liveUrl: "https://box.co.uk/",
    icon: "Layers",
    grad: ["#f0b866", "#8b6cf9"],
  },
  {
    id: "laptopoutlet-cwv",
    tag: "Web · Performance",
    name: "Laptop Outlet — CWV Optimization",
    short:
      "Delivered a stakeholder-facing CWV strategy and Excel workplan, fixing image and layout-shift issues at scale.",
    long:
      "Mirrored the BOX Core Web Vitals workstream for Laptop Outlet — diagnosing LCP, CLS and INP issues across the React/Next.js frontend, then packaging findings into a professional workplan with confidence-level disclaimers so stakeholders could prioritize fixes with clear expectations.",
    stack: ["Next.js", "React", "Core Web Vitals", "Reporting"],
    liveUrl: "https://www.laptopoutlet.co.uk/",
    icon: "Gauge",
    grad: ["#33d6e8", "#8b6cf9"],
  },
  {
    id: "laptopoutlet-fixes",
    tag: "Web · Bug Fixes",
    name: "Laptop Outlet — MUI & Lazy-Load Fixes",
    short:
      "Resolved MUI component conflicts and lazy-loading issues that were suppressing image rendering signals.",
    long:
      "Tracked down a set of MUI component and lazy-loading conflicts that were interfering with how images were prioritized for Largest Contentful Paint, working through the timing tradeoffs between eager and lazy rendering strategies on high-traffic product pages.",
    stack: ["React", "Material UI", "Performance"],
    liveUrl: "https://www.laptopoutlet.co.uk/",
    icon: "Wrench",
    grad: ["#8b6cf9", "#33d6e8"],
  },
  {
    id: "mutopad",
    tag: "Web3 · Fundraising",
    name: "MutoPad",
    short:
      "Decentralized multi-chain fundraising platform for crypto entrepreneurs, with staking, KYC flows, and tiered token access.",
    long:
      "A decentralized fundraising platform where Muto token holders get staking, early access, and startup-token purchase rights depending on tier. Implemented strict KYC flows to keep the platform compliant while still feeling frictionless for early-stage investors.",
    stack: ["Solidity", "Web3.js", "React", "MongoDB"],
    liveUrl: null,
    icon: "Coins",
    grad: ["#f0b866", "#33d6e8"],
  },
  {
    id: "cryptoindex",
    tag: "Web3 · Trading",
    name: "CryptoIndex",
    short:
      "Ethereum-based multichain trading platform with wallet connect and live token management for retail investors.",
    long:
      "A sophisticated multichain trading platform built on Ethereum, letting users connect a wallet and trade across networks from a single interface. Focused on making the on-chain trading experience feel as responsive as a traditional exchange.",
    stack: ["Ether.js", "Solidity", "React", "Node.js"],
    liveUrl: null,
    icon: "TrendingUp",
    grad: ["#8b6cf9", "#f0b866"],
  },
  {
    id: "simpleformations",
    tag: "SaaS · Compliance",
    name: "SimpleFormations",
    short:
      "PaaS for corporate and legal compliance management, automating business registration workflows for emerging markets.",
    long:
      "A Platform-as-a-Service that helps companies manage their corporate lifecycle and stay on top of evolving due-diligence requirements. Automated business registration and maintenance flows, with M-Pesa payment integration for emerging-market customers and Auth0 for secure access.",
    stack: ["Redux Toolkit", "M-Pesa", "Auth0", "MongoDB"],
    liveUrl: null,
    icon: "FileCheck",
    grad: ["#33d6e8", "#8b6cf9"],
  },
  {
    id: "oppo-landing",
    tag: "Marketing · Landing Page",
    name: "OPPO Find X9 Ultra — Landing Page",
    short:
      "Built a pixel-precise, mobile-first marketing landing page from scratch for oppostore.co.uk.",
    long:
      "Built every section of this product launch landing page from scratch in HTML and CSS against precise design specs — mobile-first, pixel-accurate, and optimized to load fast for paid traffic campaigns.",
    stack: ["HTML5", "CSS3", "Responsive Design"],
    liveUrl: null,
    icon: "Smartphone",
    grad: ["#f0b866", "#8b6cf9"],
  },
  {
    id: "portfolio",
    tag: "Web · Personal",
    name: "Developer Portfolio",
    short:
      "This site — a Next.js, Tailwind and Framer Motion rebuild driven entirely by resume data.",
    long:
      "The site you're looking at right now. Every stat, skill, role and project is pulled from a single data file, so the whole portfolio updates from one source of truth instead of scattered hardcoded copy across components.",
    stack: ["Next.js", "Tailwind CSS", "Framer Motion"],
    liveUrl: null,
    icon: "Code2",
    grad: ["#8b6cf9", "#33d6e8"],
  },
  {
    id: "yt-shorts",
    tag: "Content · AI Pipeline",
    name: "AI-Assisted Football Shorts Pipeline",
    short:
      "Explored an AI video workflow for a football YouTube Shorts channel using Creen.ai, KikiVoice.ai and CapCut.",
    long:
      "A side project outside of client work: building an AI-assisted video pipeline for football content — generating footage and voiceover with Creen.ai and KikiVoice.ai, then editing and pacing final cuts in CapCut, after ruling out reusing existing broadcast footage due to copyright risk.",
    stack: ["Creen.ai", "KikiVoice.ai", "CapCut"],
    liveUrl: null,
    icon: "Video",
    grad: ["#33d6e8", "#f0b866"],
  },
];

export const CERTIFICATIONS = [
  {
    emoji: "📜",
    title: "MERN Stack Development",
    issuer: "Udemy",
  },
  {
    emoji: "🤖",
    title: "Web Automation",
    issuer: "Pakistan Software Export Board",
  },
  {
    emoji: "🧠",
    title: "JavaScript Essentials",
    issuer: "Udemy · 2021",
  },
];

export const ACHIEVEMENTS = [
  {
    emoji: "🏆",
    text: "5+ years across 6 companies — from Web3 startups to UK enterprise retail platforms.",
  },
  {
    emoji: "🚀",
    text: "Led Core Web Vitals overhauls across two live UK e-commerce platforms, BOX and Laptop Outlet.",
  },
  {
    emoji: "🤝",
    text: "Run technical discussions directly with UK-based stakeholders and management on a weekly basis.",
  },
  {
    emoji: "🌱",
    text: "Mentored junior engineers through code review and hands-on technical guidance at DotLabS.",
  },
];

export const SERVICES = [
  {
    t: "Full-Stack Web Apps",
    d: "End-to-end product builds across React, Next.js, Angular and Node — from data model to deployed UI.",
  },
  {
    t: "E-commerce & Performance",
    d: "Storefront development plus Core Web Vitals and CWV optimization with zero visual regressions.",
  },
  {
    t: "Web3 Integration",
    d: "Wallet connect, smart-contract-facing frontends, and on-chain/off-chain balance sync with Web3.js & Ether.js.",
  },
  {
    t: "Team Lead & Delivery",
    d: "Scrum facilitation, stakeholder alignment, code review and mentorship for cross-functional engineering teams.",
  },
];
