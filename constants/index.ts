export type Project = {
  title: string;
  description: string;
  tags: string[];
  link: string;
  repo?: string;
};

export type Skill = {
  category: string;
  items: string[];
};

export type SocialLink = {
  name: string;
  url: string;
  handle: string;
};

export const SITE = {
  name: "John Doe",
  role: "Tech Lead · PhD in Computer Science",
  tagline:
    "I build scalable systems at the intersection of applied research and production engineering.",
  email: "hello@example.com",
  location: "Paris, France",
} as const;

export const NAV_LINKS = [
  { href: "#about", label: "À propos" },
  { href: "#projects", label: "Projets" },
  { href: "#skills", label: "Expertise" },
  { href: "#contact", label: "Contact" },
] as const;

export const EXPERTISE: Skill[] = [
  {
    category: "Systems & Infrastructure",
    items: [
      "Distributed Systems",
      "Kubernetes",
      "Event-Driven Architecture",
      "gRPC",
      "Observability",
    ],
  },
  {
    category: "Machine Learning",
    items: [
      "LLM Serving",
      "PyTorch",
      "Graph Neural Networks",
      "MLOps",
      "Feature Stores",
    ],
  },
  {
    category: "Languages",
    items: ["Rust", "Go", "Python", "TypeScript", "C++"],
  },
  {
    category: "Leadership",
    items: [
      "Tech Strategy",
      "Hiring",
      "Mentoring",
      "Cross-Functional Delivery",
      "Writing",
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    title: "Distributed Inference Engine",
    description:
      "Low-latency LLM inference platform serving 10M+ requests/day across heterogeneous GPU clusters.",
    tags: ["Rust", "CUDA", "Kubernetes", "gRPC"],
    link: "https://example.com/inference",
    repo: "https://github.com/johndoe/inference",
  },
  {
    title: "Federated Graph Learning",
    description:
      "PhD research on privacy-preserving graph neural networks. Published at NeurIPS 2023.",
    tags: ["PyTorch", "Research", "Privacy", "GNN"],
    link: "https://arxiv.org/abs/xxxx.xxxxx",
  },
  {
    title: "Observability Platform",
    description:
      "Internal platform used by 300+ engineers to trace, monitor, and debug microservices in production.",
    tags: ["Go", "OpenTelemetry", "ClickHouse", "React"],
    link: "https://example.com/observability",
  },
  {
    title: "Real-Time Recommender",
    description:
      "Sub-50ms recommendation API powering the main feed of a large-scale social product.",
    tags: ["Python", "Redis", "TensorFlow", "Feature Store"],
    link: "https://example.com/recsys",
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: "GitHub", url: "https://github.com/johndoe", handle: "@johndoe" },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/johndoe",
    handle: "/in/johndoe",
  },
  {
    name: "Google Scholar",
    url: "https://scholar.google.com/citations?user=xxxx",
    handle: "Publications",
  },
  {
    name: "Email",
    url: "mailto:hello@example.com",
    handle: "hello@example.com",
  },
];
