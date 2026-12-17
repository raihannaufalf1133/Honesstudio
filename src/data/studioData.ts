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
  category: Exclude<ServiceCategory, "All">;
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
    id: "atelier-verdan",
    index: "01",
    title: "Atelier Verdan — Botanical Objects",
    scriptWord: "Sculptural",
    client: "Atelier Verdan",
    category: "Photography",
    year: "2026",
    location: "Jakarta Studio",
    image: "/images/service-photography.jpg",
    summary:
      "A moody still-life photography campaign celebrating artisanal glass fragrance vessels through chiaroscuro studio lighting and deep botanical shadows.",
    scope: ["Creative Direction", "Set Styling", "Studio Photography", "Color Retouching"],
    metrics: "42 Editorial Stills · Campaign Launch",
  },
  {
    id: "solis-monolith",
    index: "02",
    title: "Solis Autumn / Winter Campaign",
    scriptWord: "Architectural",
    client: "Maison Solis",
    category: "Photography",
    year: "2026",
    location: "Bali & Bandung",
    image: "/images/portfolio-editorial.jpg",
    summary:
      "An outdoor fashion lookbook juxtaposing tailored pine silhouettes against monolithic limestone arches in sharp golden-hour light.",
    scope: ["Location Scouting", "Campaign Photography", "Lookbook Design", "Print Mastering"],
    metrics: "3.4x Seasonal Engagement Lift",
  },
  {
    id: "karya-cinema",
    index: "03",
    title: "The Craft of Silence — Brand Film",
    scriptWord: "Cinematic",
    client: "Karya Acoustic",
    category: "Videography",
    year: "2026",
    location: "Soundstage 04",
    image: "/images/service-videography.jpg",
    summary:
      "A 90-second anamorphic brand anthem exploring precision acoustics through atmospheric studio haze, macro textures, and bespoke sound design.",
    scope: ["Script & Storyboard", "Cinema Direction", "Sound Design", "DaVinci Grading"],
    metrics: "1.8M Organic Film Views",
  },
  {
    id: "lumina-exhibition",
    index: "04",
    title: "Lumina Pavilion Evening Launch",
    scriptWord: "Atmospheric",
    client: "Lumina Living",
    category: "Event Documentation",
    year: "2025",
    location: "Senayan Pavilion",
    image: "/images/service-event.jpg",
    summary:
      "End-to-end architectural event documentation for a 400-guest design gala—delivering press stills overnight and a cinema aftermovie within 48 hours.",
    scope: ["Multi-Cam Film Crew", "Editorial Event Stills", "Same-Night Press Selects", "Aftermovie"],
    metrics: "Delivered 60 Press Selects Overnight",
  },
  {
    id: "terra-daily-ritual",
    index: "05",
    title: "Terra Roastery — Ritual Series",
    scriptWord: "Tactile",
    client: "Terra Specialty Coffee",
    category: "Social Media",
    year: "2026",
    location: "Honesstudio Tabletop Lab",
    image: "/images/service-social.jpg",
    summary:
      "A quarterly social content engine combining natural-light tabletop photography, ASMR pour-over reels, and cohesive visual grids.",
    scope: ["Content Calendar", "Tabletop Art Direction", "Short-Form Reels", "Grid Curation"],
    metrics: "24 Monthly Assets · +185% Reach",
  },
  {
    id: "hones-studio-reel",
    index: "06",
    title: "Honesstudio Showreel — Behind The Frame",
    scriptWord: "Signature",
    client: "Honesstudio Originals",
    category: "Videography",
    year: "2026",
    location: "Honesstudio Main Stage",
    image: "/images/hero-studio.jpg",
    summary:
      "An inside look at our production philosophy—where meticulous pre-production planning meets fluid on-set artistry and crisp post-production finish.",
    scope: ["Art Direction", "Lighting Design", "Production Management", "Final Master"],
    metrics: "Full-Service Visual Production",
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: "01",
    title: "Creative Planning",
    scriptWord: "Vision",
    subtitle: "Discovery, visual strategy & tailored scoping",
    description:
      "Every meaningful production begins with listening. We align on your brand identity, audience goals, visual tone, and flexible production budget before a single frame is captured.",
    outputs: ["Creative Brief", "Visual Moodboard", "Tone & Palette Direction", "Production Roadmap"],
  },
  {
    step: "02",
    title: "Content Development",
    scriptWord: "Blueprint",
    subtitle: "Concepting, storyboarding & pre-production craft",
    description:
      "We translate strategy into concrete visual blueprints—building shot lists, treatments, set styling plans, casting notes, and schedules so shoot days flow effortlessly.",
    outputs: ["Director Treatment", "Detailed Shot List", "Set & Prop Curation", "Shoot Call Sheet"],
  },
  {
    step: "03",
    title: "Production",
    scriptWord: "Execution",
    subtitle: "On-set direction, lighting & precision capture",
    description:
      "Our agile crew brings concepts to life on stage, on location, or live at your event—balancing technical rigor with an instinct for genuine human moments and atmosphere.",
    outputs: ["Art & Set Direction", "Photography & Cinema Capture", "Live Event Coverage", "On-Set Tether Review"],
  },
  {
    step: "04",
    title: "Post-Production",
    scriptWord: "Refinement",
    subtitle: "Editorial finishing, color grading & delivery",
    description:
      "The story crystallizes in the edit suite. Through tactile pacing, signature filmic color grading, high-end retouching, and tailored aspect ratios, we deliver ready-to-launch visual systems.",
    outputs: ["Editorial Cut & Pacing", "Color Grading & Retouch", "Sound Design & Mix", "Multi-Format Masters"],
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
