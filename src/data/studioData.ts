export type ServiceCategory =
  | "All"
  | "Photography"
  | "Videography"
  | "Event Documentation"
  | "Social Media";

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  scriptAccent: string;
  tagline: string;
  description: string;
  deliverables: string[];
  image: string;
  aspectNote: string;
}

export interface PortfolioWork {
  id: string;
  index: string;
  title: string;
  scriptWord: string;
  client: string;
  category: string;
  displayCategory?: string;
  year: string;
  location: string;
  image: string;
  summary: string;
  scope: string[];
  metrics: string;
}

export interface ProcessStage {
  step: string;
  title: string;
  scriptWord: string;
  subtitle: string;
  shape: "square" | "circle" | "triangle";
  description: string;
  outputs: string[];
}

export interface ClientTestimonial {
  id: string;
  quote: string;
  scriptHighlight: string;
  author: string;
  role: string;
  brand: string;
  projectType: string;
}

export const STUDIO_SERVICES: ServiceItem[] = [
  {
    id: "photography",
    number: "01",
    title: "Photography",
    scriptAccent: "Stillness",
    tagline: "Editorial precision crafted to elevate brand identity.",
    description:
      "From sculptural product still-life and architectural campaigns to refined fashion lookbooks, we craft light-driven imagery that commands attention and endures beyond seasonal trends.",
    deliverables: [
      "Brand & Campaign Stills",
      "Product & Tabletop Direction",
      "Editorial & Lookbook Shoots",
      "High-End Retouching & Color",
    ],
    image: "/images/service-photography.jpg",
    aspectNote: "Medium Format · Studio & Location",
  },
  {
    id: "videography",
    number: "02",
    title: "Videography",
    scriptAccent: "Motion",
    tagline: "Cinematic storytelling designed to move audiences.",
    description:
      "We direct, shoot, and grade compelling brand films, commercial narratives, and atmospheric campaign visuals—translating your brand's voice into rhythmic, cinema-grade motion.",
    deliverables: [
      "Brand & Campaign Films",
      "Commercial Production",
      "Documentary & Founder Stories",
      "Cinema Color Grading & Sound",
    ],
    image: "/images/service-videography.jpg",
    aspectNote: "4K/6K Cinema · Anamorphic Optics",
  },
  {
    id: "event-documentation",
    number: "03",
    title: "Event Documentation",
    scriptAccent: "Presence",
    tagline: "Capturing fleeting atmosphere with editorial grace.",
    description:
      "Product launches, private exhibitions, cultural showcases, and corporate summits—documented seamlessly through synchronized photo and film crews with rapid highlight delivery.",
    deliverables: [
      "Full Photo & Film Coverage",
      "Same-Day Highlight Edits",
      "Aftermovies & Recap Reels",
      "VIP & Press-Ready Galleries",
    ],
    image: "/images/service-event.jpg",
    aspectNote: "Multi-Cam · Rapid Turnaround",
  },
  {
    id: "social-media",
    number: "04",
    title: "Social Media Content",
    scriptAccent: "Resonance",
    tagline: "Scroll-stopping digital narratives built for connection.",
    description:
      "Flexible, always-on content production tailored for modern digital feeds. We blend editorial craft with native pacing so every reel, carousel, and story strengthens brand equity.",
    deliverables: [
      "Short-Form Reels & TikTok",
      "Monthly Content Retainers",
      "Art-Directed Visual Grids",
      "Platform-Native Cutdowns",
    ],
    image: "/images/service-social.jpg",
    aspectNote: "Vertical & Square · Story-First",
  },
];

export const PORTFOLIO_WORKS: PortfolioWork[] = [
  {
    id: "project-01",
    index: "01",
    title: "nama project isi disini",
    scriptWord: "tema project isi disini",
    client: "nama klien isi disini",
    category: "kategori isi disini",
    year: "tahun isi disini",
    location: "lokasi isi disini",
    image: "/images/project-placeholder.svg",
    summary: "deskripsi project isi disini",
    scope: [
      "scope 1 isi disini",
      "scope 2 isi disini",
      "scope 3 isi disini",
      "scope 4 isi disini",
    ],
    metrics: "output project isi disini",
  },
  {
    id: "project-02",
    index: "02",
    title: "nama project isi disini",
    scriptWord: "tema project isi disini",
    client: "nama klien isi disini",
    category: "kategori isi disini",
    year: "tahun isi disini",
    location: "lokasi isi disini",
    image: "/images/project-placeholder.svg",
    summary: "deskripsi project isi disini",
    scope: [
      "scope 1 isi disini",
      "scope 2 isi disini",
      "scope 3 isi disini",
      "scope 4 isi disini",
    ],
    metrics: "output project isi disini",
  },
  {
    id: "project-03",
    index: "03",
    title: "nama project isi disini",
    scriptWord: "tema project isi disini",
    client: "nama klien isi disini",
    category: "kategori isi disini",
    year: "tahun isi disini",
    location: "lokasi isi disini",
    image: "/images/project-placeholder.svg",
    summary: "deskripsi project isi disini",
    scope: [
      "scope 1 isi disini",
      "scope 2 isi disini",
      "scope 3 isi disini",
      "scope 4 isi disini",
    ],
    metrics: "output project isi disini",
  },
  {
    id: "project-04",
    index: "04",
    title: "nama project isi disini",
    scriptWord: "tema project isi disini",
    client: "nama klien isi disini",
    category: "kategori isi disini",
    year: "tahun isi disini",
    location: "lokasi isi disini",
    image: "/images/project-placeholder.svg",
    summary: "deskripsi project isi disini",
    scope: [
      "scope 1 isi disini",
      "scope 2 isi disini",
      "scope 3 isi disini",
      "scope 4 isi disini",
    ],
    metrics: "output project isi disini",
  },
  {
    id: "project-05",
    index: "05",
    title: "nama project isi disini",
    scriptWord: "tema project isi disini",
    client: "nama klien isi disini",
    category: "kategori isi disini",
    year: "tahun isi disini",
    location: "lokasi isi disini",
    image: "/images/project-placeholder.svg",
    summary: "deskripsi project isi disini",
    scope: [
      "scope 1 isi disini",
      "scope 2 isi disini",
      "scope 3 isi disini",
      "scope 4 isi disini",
    ],
    metrics: "output project isi disini",
  },
  {
    id: "project-06",
    index: "06",
    title: "nama project isi disini",
    scriptWord: "tema project isi disini",
    client: "nama klien isi disini",
    category: "kategori isi disini",
    year: "tahun isi disini",
    location: "lokasi isi disini",
    image: "/images/project-placeholder.svg",
    summary: "deskripsi project isi disini",
    scope: [
      "scope 1 isi disini",
      "scope 2 isi disini",
      "scope 3 isi disini",
      "scope 4 isi disini",
    ],
    metrics: "output project isi disini",
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: "01",
    title: "Pre-Production",
    scriptWord: "Blueprint",
    subtitle: "Strategy, Direction & Planning",
    shape: "square",
    description:
      "Every impactful production begins with thorough planning. From creative concepting, scriptwriting, and visual storyboarding to location scouting, talent casting, and precision scheduling, we collaborate closely with your team to turn ambitious ideas into a clear, actionable blueprint.",
    outputs: [
      "Concept & Scriptwriting",
      "Storyboarding",
      "Location Scouting & Casting",
      "Production Scheduling",
    ],
  },
  {
    step: "02",
    title: "Production",
    scriptWord: "Execution",
    subtitle: "Cinema Capture & Live Documentation",
    shape: "circle",
    description:
      "On set and on location, we document live events, brand activations, and commercial narratives with composure and precision. Leveraging cinema-grade cameras, refined lighting design, and crisp audio engineering, we capture authentic visuals and sound at their finest.",
    outputs: [
      "Live Event Documentation",
      "Commercial Filming",
      "Editorial Photography",
      "High-Fidelity Audio",
    ],
  },
  {
    step: "03",
    title: "Post-Production",
    scriptWord: "Refinement",
    subtitle: "Editorial Polish & Visual Finishing",
    shape: "triangle",
    description:
      "Where captured moments evolve into compelling stories. Through rhythmic editorial cutting, signature color grading, immersive sound design, and refined visual effects, we deliver polished masters tailored to captivate your audience across every platform.",
    outputs: [
      "Editorial Cutting",
      "Color Grading",
      "Sound Design & Mixing",
      "Visual Effects & Delivery",
    ],
  },
];

export const STUDIO_TESTIMONIALS: ClientTestimonial[] = [
  {
    id: "t1",
    quote:
      "Honesstudio turned a rough product launch brief into a cohesive world of stills, cinema reels, and event coverage. Every frame felt unmistakably true to our brand.",
    scriptHighlight: "Unmistakably true",
    author: "Nadia Kusuma",
    role: "Brand Director",
    brand: "Atelier Verdan",
    projectType: "Campaign Photography & Brand Film",
  },
  {
    id: "t2",
    quote:
      "Their flexibility from creative planning to overnight event highlights is rare. We walked out of our exhibition with editorial galleries already ready for press and social.",
    scriptHighlight: "Effortless precision",
    author: "Dimas Pratama",
    role: "Head of Marketing",
    brand: "Lumina Living",
    projectType: "Event Documentation & Aftermovie",
  },
  {
    id: "t3",
    quote:
      "Working with Honesstudio elevated our entire social media presence. They do not just shoot content—they design visual stories that genuinely connect with our audience.",
    scriptHighlight: "Visual stories",
    author: "Clara Wijaya",
    role: "Co-Founder",
    brand: "Terra Specialty Coffee",
    projectType: "Monthly Social Media Production",
  },
];

export const STUDIO_METRICS = [
  { value: 140, suffix: "+", label: "Visual Productions", note: "Delivered across SEA" },
  { value: 48, suffix: "+", label: "Brand Partners", note: "Hospitality, fashion & lifestyle" },
  { value: 4, suffix: "", label: "Core Disciplines", note: "Photo, film, event & social" },
  { value: 100, suffix: "%", label: "Tailored Approach", note: "From concept to post-production" },
];

export const SHOWCASE_CLIENT_WORKS: PortfolioWork[] = [
  {
    id: "client-jack-daniels",
    index: "01",
    title: "nama project isi disini",
    scriptWord: "tema project isi disini",
    client: "nama klien isi disini",
    category: "Event Documentation",
    displayCategory: "kategori isi disini",
    year: "tahun isi disini",
    location: "lokasi isi disini",
    image: "/images/project-placeholder.svg",
    summary: "deskripsi project isi disini",
    scope: [
      "scope 1 isi disini",
      "scope 2 isi disini",
      "scope 3 isi disini",
      "scope 4 isi disini",
    ],
    metrics: "output project isi disini",
  },
  {
    id: "client-macallan",
    index: "02",
    title: "nama project isi disini",
    scriptWord: "tema project isi disini",
    client: "nama klien isi disini",
    category: "Event Documentation",
    displayCategory: "kategori isi disini",
    year: "tahun isi disini",
    location: "lokasi isi disini",
    image: "/images/project-placeholder.svg",
    summary: "deskripsi project isi disini",
    scope: [
      "scope 1 isi disini",
      "scope 2 isi disini",
      "scope 3 isi disini",
      "scope 4 isi disini",
    ],
    metrics: "output project isi disini",
  },
  {
    id: "client-benriach",
    index: "03",
    title: "nama project isi disini",
    scriptWord: "tema project isi disini",
    client: "nama klien isi disini",
    category: "Photography",
    displayCategory: "kategori isi disini",
    year: "tahun isi disini",
    location: "lokasi isi disini",
    image: "/images/project-placeholder.svg",
    summary: "deskripsi project isi disini",
    scope: [
      "scope 1 isi disini",
      "scope 2 isi disini",
      "scope 3 isi disini",
      "scope 4 isi disini",
    ],
    metrics: "output project isi disini",
  },
  {
    id: "client-herradura",
    index: "04",
    title: "nama project isi disini",
    scriptWord: "tema project isi disini",
    client: "nama klien isi disini",
    category: "Event Documentation",
    displayCategory: "kategori isi disini",
    year: "tahun isi disini",
    location: "lokasi isi disini",
    image: "/images/project-placeholder.svg",
    summary: "deskripsi project isi disini",
    scope: [
      "scope 1 isi disini",
      "scope 2 isi disini",
      "scope 3 isi disini",
      "scope 4 isi disini",
    ],
    metrics: "output project isi disini",
  },
  {
    id: "client-jack-daniels-henshin",
    index: "05",
    title: "nama project isi disini",
    scriptWord: "tema project isi disini",
    client: "nama klien isi disini",
    category: "Event Documentation",
    displayCategory: "kategori isi disini",
    year: "tahun isi disini",
    location: "lokasi isi disini",
    image: "/images/project-placeholder.svg",
    summary: "deskripsi project isi disini",
    scope: [
      "scope 1 isi disini",
      "scope 2 isi disini",
      "scope 3 isi disini",
      "scope 4 isi disini",
    ],
    metrics: "output project isi disini",
  },
  {
    id: "client-los-vascos",
    index: "06",
    title: "nama project isi disini",
    scriptWord: "tema project isi disini",
    client: "nama klien isi disini",
    category: "Photography",
    displayCategory: "kategori isi disini",
    year: "tahun isi disini",
    location: "lokasi isi disini",
    image: "/images/project-placeholder.svg",
    summary: "deskripsi project isi disini",
    scope: [
      "scope 1 isi disini",
      "scope 2 isi disini",
      "scope 3 isi disini",
      "scope 4 isi disini",
    ],
    metrics: "output project isi disini",
  },
  {
    id: "client-holy-crab",
    index: "07",
    title: "nama project isi disini",
    scriptWord: "tema project isi disini",
    client: "nama klien isi disini",
    category: "Photography",
    displayCategory: "kategori isi disini",
    year: "tahun isi disini",
    location: "lokasi isi disini",
    image: "/images/project-placeholder.svg",
    summary: "deskripsi project isi disini",
    scope: [
      "scope 1 isi disini",
      "scope 2 isi disini",
      "scope 3 isi disini",
      "scope 4 isi disini",
    ],
    metrics: "output project isi disini",
  },
  {
    id: "client-sabor-latinoamerica",
    index: "08",
    title: "nama project isi disini",
    scriptWord: "tema project isi disini",
    client: "nama klien isi disini",
    category: "Social Media",
    displayCategory: "kategori isi disini",
    year: "tahun isi disini",
    location: "lokasi isi disini",
    image: "/images/project-placeholder.svg",
    summary: "deskripsi project isi disini",
    scope: [
      "scope 1 isi disini",
      "scope 2 isi disini",
      "scope 3 isi disini",
      "scope 4 isi disini",
    ],
    metrics: "output project isi disini",
  },
  {
    id: "client-highland-park-bogor",
    index: "09",
    title: "nama project isi disini",
    scriptWord: "tema project isi disini",
    client: "nama klien isi disini",
    category: "Videography",
    displayCategory: "kategori isi disini",
    year: "tahun isi disini",
    location: "lokasi isi disini",
    image: "/images/project-placeholder.svg",
    summary: "deskripsi project isi disini",
    scope: [
      "scope 1 isi disini",
      "scope 2 isi disini",
      "scope 3 isi disini",
      "scope 4 isi disini",
    ],
    metrics: "output project isi disini",
  },
];
