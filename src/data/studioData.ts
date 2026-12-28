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
    tagline: "Sharp imagery built around your product, people, and space.",
    description:
      "From product still-life and brand campaigns to lookbooks and venue shoots, we focus on clean lighting, composition, and detail so every frame represents your brand clearly.",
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
    tagline: "Commercial films and visual stories shot with clear direction.",
    description:
      "We direct, film, and edit brand films, commercials, and campaign videos. Every shoot is planned around pacing, lighting, and sound so the final cut holds attention from start to finish.",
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
    tagline: "Photo and film coverage for live events, launches, and nights out.",
    description:
      "We cover product launches, brand activations, exhibitions, and corporate events with coordinated photo and video crews, delivering clean press selects and recap edits on tight timelines.",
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
    tagline: "Consistent photo and video content made for modern feeds.",
    description:
      "Built for brands that post regularly and want every grid and reel to look intentional. We plan, shoot, and cut short-form videos, stills, and campaign series ready for each platform.",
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
    subtitle: "Concept, Direction & Planning",
    shape: "square",
    description:
      "Good shoots start before the cameras come out. We work with your team on concepts, scripts, storyboards, location scouting, casting, and shoot schedules so everyone knows the plan on set.",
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
    subtitle: "On-Set Filming & Live Coverage",
    shape: "circle",
    description:
      "Whether in a studio, at a venue, or during a live event, our crew handles camera work, lighting, and sound with focus and speed to capture the moments that matter.",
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
    subtitle: "Editing, Color & Final Delivery",
    shape: "triangle",
    description:
      "In the edit suite, raw footage comes together through clean cuts, color grading, sound mixing, and finishing. Everything is exported in the exact formats your team needs to publish.",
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
      "Honesstudio took our product launch brief and handled everything from campaign stills to event coverage without missing a beat. The final visuals felt completely aligned with our brand.",
    scriptHighlight: "Right on brief",
    author: "Nadia Kusuma",
    role: "Brand Director",
    brand: "Atelier Verdan",
    projectType: "Campaign Photography & Brand Film",
  },
  {
    id: "t2",
    quote:
      "Their crew was easy to work with from planning through event night. We had clean, edited gallery selects ready for press and social media the very next morning.",
    scriptHighlight: "Fast and reliable",
    author: "Dimas Pratama",
    role: "Head of Marketing",
    brand: "Lumina Living",
    projectType: "Event Documentation & Aftermovie",
  },
  {
    id: "t3",
    quote:
      "Since working with Honesstudio, our social channels finally look cohesive. They understand our pace and deliver fresh reels and photography we can publish right away.",
    scriptHighlight: "Consistent quality",
    author: "Clara Wijaya",
    role: "Co-Founder",
    brand: "Terra Specialty Coffee",
    projectType: "Monthly Social Media Production",
  },
];

export const STUDIO_METRICS = [
  { value: 140, suffix: "+", label: "Visual Productions", note: "Completed across Indonesia & SEA" },
  { value: 48, suffix: "+", label: "Brand Partners", note: "Hospitality, F&B, events & lifestyle" },
  { value: 4, suffix: "", label: "Core Disciplines", note: "Photo, video, events & social" },
  { value: 100, suffix: "%", label: "Custom Briefs", note: "Pre-production to final edit" },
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
