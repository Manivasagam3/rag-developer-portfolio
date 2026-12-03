export interface KnowledgeDoc {
  id: string;
  title: string;
  content: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  stack: string[];
  bullets: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PROFILE_META = {
  name: "Manivasagam S",
  role: "Software Developer",
  location: "Chennai, Tamil Nadu, India",
  phone: "+91 93617 75481",
  email: "manivasagamselvakumar@gmail.com",
  summary:
    "Software Developer with 1.5+ years of experience owning web applications end to end across React, Next.js, TypeScript, and Node.js/Express APIs. Proven track record in modular UI architecture, backend-for-frontend (BFF) services, authentication, payments integration, and collaborative SDLC practices across multi-brand booking platforms.",
  links: {
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    portfolio: "#portfolio-chat",
  },
};

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: "krds-jr",
    role: "Junior Frontend Developer",
    company: "KRDS India",
    period: "August 2025 - Present",
    location: "Chennai, India",
    highlights: [
      "Develop and maintain responsive, accessible storefront and kiosk web applications with React.js, Next.js, and TypeScript, translating requirements and Figma designs into reusable Storybook components that eliminate duplicate UI code across multi-brand flows.",
      "Architect server-side Next.js data fetching, resilient REST API integrations, and structured error handling across a multi-brand, multi-locale booking platform spanning centralized routing, theme configurations, CMS content, authentication, payments, and Zustand state.",
      "Collaborate with peers and project leads across the SDLC, participating in code reviews, following engineering conventions, and resolving application bugs and security issues across browsers and devices.",
    ],
  },
  {
    id: "krds-intern",
    role: "Frontend Developer Intern",
    company: "KRDS India",
    period: "April 2025 - July 2025",
    location: "Chennai, India",
    highlights: [
      "Developed reusable Storybook UI components for multi-locale client projects using Next.js, Tailwind CSS, and SCSS following internal coding conventions and peer code review standards.",
      "Resolved bugs and maintained clean, modular codebase standards across active sprint deliverables.",
    ],
  },
  {
    id: "techvolt-intern",
    role: "Web Developer Intern",
    company: "Techvolt Software Pvt. Ltd.",
    period: "May 2022 - June 2022",
    location: "Coimbatore, India",
    highlights: [
      "Built responsive web pages and interactive interfaces while strengthening core web development fundamentals.",
    ],
  },
];

export const PROJECT_LIST: ProjectItem[] = [
  {
    id: "rag-portfolio",
    name: "Developer Portfolio & Project Assistant",
    tagline: "Portfolio Q&A with Ollama, semantic search, and a resilient local fallback",
    stack: ["Next.js", "TypeScript", "Ollama", "Cosine Similarity", "Tailwind CSS"],
    bullets: [
      "Built an interactive portfolio assistant that answers recruiter and technical questions about experience and projects using document chunking, vector embeddings, and cosine similarity retrieval.",
      "Integrated a local LLM with prompt grounding and source context injection to deliver accurate, hallucination-free answers validated with prompt tests.",
    ],
  },
  {
    id: "slotpulse",
    name: "SlotPulse Real-Time Workspace & Resource Booking Platform",
    tagline: "High-concurrency slot booking with BFFs, Redis locks, WebSockets & optimistic UI",
    stack: [
      "Node.js",
      "Express",
      "REST & GraphQL BFF",
      "Redis",
      "JWT",
      "WebSockets",
      "Zustand",
      "BroadcastChannel",
    ],
    bullets: [
      "Designed and built resilient REST and GraphQL backend-for-frontend (BFF) services in Node.js/Express with Redis caching, concurrency locks, JWT authentication & token revocation, and rate limiting, while reducing initial load latency via Streaming SSR and code splitting.",
      "Implemented chunked HTTP streaming, debounced search with AbortController request cancellation, cursor pagination, and throttled IntersectionObserver infinite scroll to keep browsing smooth across 1,000+ slots.",
      "Prevented double bookings and multi-tab state drift using WebSocket event fanout, version-based optimistic concurrency checks (HTTP 409), Zustand optimistic UI with automatic rollback, and BroadcastChannel sync.",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages & Core",
    items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
  },
  {
    category: "Frameworks & Styling",
    items: ["React.js", "Next.js", "Node.js", "Express", "Tailwind CSS"],
  },
  {
    category: "State, APIs & Databases",
    items: [
      "Zustand",
      "REST APIs",
      "GraphQL",
      "Backend-for-Frontend (BFF)",
      "WebSockets",
      "MongoDB",
      "Redis",
      "JWT",
    ],
  },
  {
    category: "Tools & Practices",
    items: [
      "Git/GitHub",
      "Storybook",
      "Jest",
      "Docker",
      "Accessibility",
      "Performance Optimization",
      "Code Reviews",
    ],
  },
];

export const EDUCATION_LIST = [
  {
    degree: "M.Sc. Computer Science",
    institution: "PSG College of Arts and Science, Coimbatore",
    year: "2025",
  },
  {
    degree: "B.Sc. Computer Science",
    institution: "Periyar Maniammai Institute of Science and Technology, Thanjavur",
    year: "2023",
  },
];

// Portfolio content used to answer questions about the developer's work.
export const PORTFOLIO_DOCS: KnowledgeDoc[] = [
  {
    id: "summary",
    title: "Profile Summary & Contact",
    content: `${PROFILE_META.name} — ${PROFILE_META.role} based in ${PROFILE_META.location} (${PROFILE_META.email}, ${PROFILE_META.phone}). ${PROFILE_META.summary}`,
  },
  {
    id: "experience-krds",
    title: "Experience — KRDS India (Junior Frontend Developer & Intern)",
    content:
      "Junior Frontend Developer at KRDS India (August 2025 - Present, Chennai): Develop and maintain responsive, accessible storefront and kiosk web applications with React.js, Next.js, and TypeScript, translating requirements and Figma designs into reusable Storybook components that eliminate duplicate UI code across multi-brand flows. Architect server-side Next.js data fetching, resilient REST API integrations, and structured error handling across a multi-brand, multi-locale booking platform spanning centralized routing, theme configurations, CMS content, authentication, payments, and Zustand state. Collaborate across SDLC, code reviews, bug fixes, and security issues. Frontend Developer Intern at KRDS India (April 2025 - July 2025, Chennai): Developed reusable Storybook UI components for multi-locale client projects using Next.js, Tailwind CSS, and SCSS; resolved bugs across sprint deliverables.",
  },
  {
    id: "experience-techvolt",
    title: "Experience — Web Developer Intern at Techvolt Software Pvt. Ltd.",
    content:
      "Web Developer Intern at Techvolt Software Pvt. Ltd. (May 2022 - June 2022, Coimbatore): Built responsive web pages and interactive interfaces while strengthening core web development fundamentals.",
  },
  {
    id: "skills",
    title: "Technical Skills",
    content:
      "Languages & Core: JavaScript (ES6+), TypeScript, HTML5, CSS3. Frameworks & Styling: React.js, Next.js, Node.js, Express, Tailwind CSS. State, APIs & Databases: Zustand, REST APIs, GraphQL, Backend-for-Frontend (BFF), WebSockets, MongoDB, Redis, JWT. Tools & Practices: Git/GitHub, Storybook, Jest, Docker, Accessibility, Performance Optimization, Code Reviews.",
  },
  {
    id: "projects-rag",
    title: "Project — Developer Portfolio & Project Assistant",
    content:
      "Developer Portfolio & Project Assistant: Built an interactive portfolio assistant answering recruiter and technical questions on experience and projects using document chunking, vector embeddings, and cosine similarity retrieval. Integrated Ollama with relevant portfolio context to deliver accurate answers.",
  },
  {
    id: "projects-slotpulse",
    title: "Project — SlotPulse Real-Time Workspace & Resource Booking Platform",
    content:
      "SlotPulse Real-Time Workspace & Resource Booking Platform: Designed and built resilient REST and GraphQL backend-for-frontend (BFF) services in Node.js/Express with Redis caching, concurrency locks, JWT authentication & token revocation, and rate limiting, while reducing initial load latency via Streaming SSR and code splitting. Implemented chunked HTTP streaming, debounced search with AbortController request cancellation, cursor pagination, and throttled IntersectionObserver infinite scroll to keep browsing smooth across 1,000+ slots. Prevented double bookings and multi-tab state drift using WebSocket event fanout, version-based optimistic concurrency checks (HTTP 409), Zustand optimistic UI with automatic rollback, and BroadcastChannel sync.",
  },
  {
    id: "education",
    title: "Education",
    content:
      "M.Sc. Computer Science from PSG College of Arts and Science, Coimbatore (2025). B.Sc. Computer Science from Periyar Maniammai Institute of Science and Technology, Thanjavur (2023).",
  },
];
