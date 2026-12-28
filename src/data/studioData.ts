export type ServiceCategory =
  | "All"
  | "Photography"
  | "Videography"
  | "Event Documentation"
  | "Social Media"
  | "VFX & Motion"
  | "Personal";

export interface ServiceDeliverableSample {
  type: "image" | "video";
  src: string;
  poster?: string;
  label: string;
}

export interface ServiceDeliverable {
  title: string;
  samples: ServiceDeliverableSample[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  scriptAccent: string;
  tagline: string;
  description: string;
  deliverables: ServiceDeliverable[];
  image: string;
  aspectNote: string;
}

export interface PortfolioMediaItem {
  type: "video" | "image";
  src: string;
  poster?: string;
  alt?: string;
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
  media?: PortfolioMediaItem[];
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
      {
        title: "Brand & Campaign Stills",
        samples: [
          {
            type: "image",
            src: "/porto/7_Stills/1.jpg",
            label: "Montebelo Brasil · Courtside Campaign",
          },
        ],
      },
      {
        title: "Product & Tabletop Direction",
        samples: [
          {
            type: "image",
            src: "/porto/7_Stills/2.jpg",
            label: "Montebelo Brasil · Lifestyle Product Shot",
          },
        ],
      },
      {
        title: "Editorial & Lookbook Shoots",
        samples: [
          {
            type: "image",
            src: "/porto/7_Stills/3.jpg",
            label: "Montebelo Brasil · Retail Editorial",
          },
        ],
      },
      {
        title: "High-End Retouching & Color",
        samples: [
          {
            type: "image",
            src: "/porto/7_Stills/4.jpg",
            label: "Montebelo Brasil · Poolside Color & Finish",
          },
        ],
      },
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
      {
        title: "Brand & Campaign Films",
        samples: [
          {
            type: "video",
            src: "/porto/8_Motion/1_1.mp4",
            poster: "/porto/8_Motion/1_1_poster.jpg",
            label: "Brand Campaign · Golf Apparel Film",
          },
          {
            type: "video",
            src: "/porto/8_Motion/1_2.mp4",
            poster: "/porto/8_Motion/1_2_poster.jpg",
            label: "Brand Campaign · Performance Sport Film",
          },
        ],
      },
      {
        title: "Commercial Production",
        samples: [
          {
            type: "video",
            src: "/porto/8_Motion/2.mp4",
            poster: "/porto/8_Motion/2_poster.jpg",
            label: "Commercial Production · Studio Lookbook Film",
          },
        ],
      },
      {
        title: "Documentary & Founder Stories",
        samples: [
          {
            type: "video",
            src: "/porto/8_Motion/3.mp4",
            poster: "/porto/8_Motion/3_poster.jpg",
            label: "Documentary Story · Razaq at Puero Jakarta",
          },
          {
            type: "video",
            src: "/porto/8_Motion/3_2.mp4",
            poster: "/porto/8_Motion/3_2_poster.jpg",
            label: "Makers & Minds · Meet the Bartender",
          },
        ],
      },
      {
        title: "Cinema Color Grading & Sound",
        samples: [
          {
            type: "video",
            src: "/porto/8_Motion/4.mp4",
            poster: "/porto/8_Motion/4_poster.jpg",
            label: "Cinema Grade & Sound · Bar Atmosphere Film",
          },
        ],
      },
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
      {
        title: "Full Photo & Film Coverage",
        samples: [
          {
            type: "video",
            src: "/porto/9_Presence/1.mp4",
            poster: "/porto/9_Presence/1_poster.jpg",
            label: "JT Royale",
          },
          {
            type: "image",
            src: "/porto/9_Presence/1.jpg",
            label: "JT Royale",
          },
        ],
      },
      {
        title: "Same-Day Highlight Edits",
        samples: [
          {
            type: "video",
            src: "/porto/9_Presence/2.mp4",
            poster: "/porto/9_Presence/2_poster.jpg",
            label: "SAS",
          },
          {
            type: "image",
            src: "/porto/9_Presence/2.jpg",
            label: "SAS",
          },
        ],
      },
      {
        title: "Aftermovies & Recap Reels",
        samples: [
          {
            type: "video",
            src: "/porto/9_Presence/3_1.mp4",
            poster: "/porto/9_Presence/3_1_poster.jpg",
            label: "The Sounds Project · Ramadhan Last Minute Session",
          },
          {
            type: "video",
            src: "/porto/9_Presence/3_2.mp4",
            poster: "/porto/9_Presence/3_2_poster.jpg",
            label: "The Sounds Project · Ramadhan Last Minute Session",
          },
        ],
      },
      {
        title: "VIP & Press-Ready Galleries",
        samples: [
          {
            type: "image",
            src: "/porto/9_Presence/4_1.jpg",
            label: "Perumahan Laddaland Gala Premiere",
          },
          {
            type: "image",
            src: "/porto/9_Presence/4_2.jpg",
            label: "Perumahan Laddaland Gala Premiere",
          },
        ],
      },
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
      {
        title: "Short-Form Reels & TikTok",
        samples: [
          {
            type: "video",
            src: "/porto/10_Resonance/1_1.mp4",
            poster: "/porto/10_Resonance/1_1_poster.jpg",
            label: "Diantara Sore",
          },
          {
            type: "video",
            src: "/porto/10_Resonance/1_2.mp4",
            poster: "/porto/10_Resonance/1_2_poster.jpg",
            label: "Diantara Sore",
          },
        ],
      },
      {
        title: "Monthly Content Retainers",
        samples: [
          {
            type: "video",
            src: "/porto/10_Resonance/2_1.mp4",
            poster: "/porto/10_Resonance/2_1_poster.jpg",
            label: "Behind The Kitchen · Monthly Retainer Reel",
          },
          {
            type: "video",
            src: "/porto/10_Resonance/2_2.mp4",
            poster: "/porto/10_Resonance/2_2_poster.jpg",
            label: "Culinary Highlights · Monthly Retainer Reel",
          },
        ],
      },
      {
        title: "Art-Directed Visual Grids",
        samples: [
          {
            type: "image",
            src: "/porto/10_Resonance/3_1.jpg",
            label: "Diantara Sore · Pre-Opening Visual Grid",
          },
          {
            type: "image",
            src: "/porto/10_Resonance/3_2.jpg",
            label: "BRÖD Bakehouse & Patisserie · Visual Grid",
          },
          {
            type: "image",
            src: "/porto/10_Resonance/3_3.jpg",
            label: "Bistro Baron · Iftar Campaign Grid",
          },
        ],
      },
      {
        title: "Platform-Native Cutdowns",
        samples: [
          {
            type: "video",
            src: "/porto/10_Resonance/4.mp4",
            poster: "/porto/10_Resonance/4_poster.jpg",
            label: "BRÖD Bakehouse & Patisserie · Bakery Cutdown",
          },
          {
            type: "video",
            src: "/porto/10_Resonance/4_2.mp4",
            poster: "/porto/10_Resonance/4_2_poster.jpg",
            label: "Signature Cocktail · Platform Cutdown",
          },
        ],
      },
    ],
    image: "/images/service-social.jpg",
    aspectNote: "Vertical & Square · Story-First",
  },
];

export const PORTFOLIO_WORKS: PortfolioWork[] = [
  {
    id: "monin-x-paragon-2026",
    index: "01",
    title: "Monin x Paragon Bar Takeover ft. Juseong Park",
    scriptWord: "Takeover",
    client: "Monin x Paragon · Soko Seoul",
    category: "Event Documentation",
    year: "2026",
    location: "Modernhaus, Jakarta",
    image: "/porto/1__MoninxParagon/cover.jpg",
    media: [
      {
        type: "video",
        src: "/porto/1__MoninxParagon/moninxparagon_vid.mp4",
        poster: "/porto/1__MoninxParagon/IMG_3616.jpg",
        alt: "Monin x Paragon Bar Takeover Recap Video",
      },
      {
        type: "image",
        src: "/porto/1__MoninxParagon/IMG_3616.jpg",
        alt: "Juseong Park pouring a signature cocktail behind the bar",
      },
      {
        type: "image",
        src: "/porto/1__MoninxParagon/IMG_3628.jpg",
        alt: "Monin x Paragon Bar Takeover highlight 02",
      },
      {
        type: "image",
        src: "/porto/1__MoninxParagon/IMG_3638.jpg",
        alt: "Paragon Timur Berry bottle and signature cocktails",
      },
      {
        type: "image",
        src: "/porto/1__MoninxParagon/IMG_3655.jpg",
        alt: "Monin x Paragon Bar Takeover highlight 04",
      },
      {
        type: "image",
        src: "/porto/1__MoninxParagon/IMG_3669.jpg",
        alt: "Monin x Paragon Bar Takeover highlight 05",
      },
      {
        type: "image",
        src: "/porto/1__MoninxParagon/IMG_3751.jpg",
        alt: "Soko Seoul featuring Juseong Park sold-out menu board",
      },
      {
        type: "image",
        src: "/porto/1__MoninxParagon/IMG_3770.jpg",
        alt: "Team toast at Monin x Paragon Bar Takeover",
      },
      {
        type: "image",
        src: "/porto/1__MoninxParagon/IMG_3780.jpg",
        alt: "Monin x Paragon Bar Takeover highlight 08",
      },
      {
        type: "image",
        src: "/porto/1__MoninxParagon/IMG_3785.jpg",
        alt: "Monin x Paragon Bar Takeover highlight 09",
      },
    ],
    summary:
      "Photo and video coverage for the Monin x Paragon Bar Takeover featuring Global Monin Cup Champion Juseong Park of Soko Seoul, capturing live pours, signature cocktails, and sold-out night energy.",
    scope: [
      "Event Documentation",
      "Short-Form Recap Video",
      "Editorial Stills",
      "Cocktail Photography",
    ],
    metrics: "1 Recap Video · 9 Editorial Stills",
  },
  {
    id: "le-cordon-bleu-130-2025",
    index: "02",
    title: "Le Cordon Bleu 130th Anniversary Alumni Gathering",
    scriptWord: "Legacy",
    client: "Le Cordon Bleu",
    category: "Event Documentation",
    year: "2025",
    location: "Kempinski, Jakarta",
    image:
      "/porto/2_Le_Cordon_Bleu__Alumni_Gathering_130_years_anniversary/cover.jpg",
    media: [
      {
        type: "video",
        src: "/porto/2_Le_Cordon_Bleu__Alumni_Gathering_130_years_anniversary/Le_Cordon_Bleu_Gathering.mp4",
        poster:
          "/porto/2_Le_Cordon_Bleu__Alumni_Gathering_130_years_anniversary/IMG_5459.jpg",
        alt: "Le Cordon Bleu 130th Anniversary Alumni Gathering Recap Video",
      },
      {
        type: "image",
        src: "/porto/2_Le_Cordon_Bleu__Alumni_Gathering_130_years_anniversary/IMG_4993.jpg",
        alt: "Le Cordon Bleu 130 Year Anniversary Legacy of Excellence stage",
      },
      {
        type: "image",
        src: "/porto/2_Le_Cordon_Bleu__Alumni_Gathering_130_years_anniversary/IMG_4999.jpg",
        alt: "Le Cordon Bleu alumni gathering highlight 03",
      },
      {
        type: "image",
        src: "/porto/2_Le_Cordon_Bleu__Alumni_Gathering_130_years_anniversary/IMG_5129.jpg",
        alt: "Curated pastry and tasting table at Le Cordon Bleu 130th Anniversary",
      },
      {
        type: "image",
        src: "/porto/2_Le_Cordon_Bleu__Alumni_Gathering_130_years_anniversary/IMG_5132.jpg",
        alt: "Le Cordon Bleu alumni gathering highlight 05",
      },
      {
        type: "image",
        src: "/porto/2_Le_Cordon_Bleu__Alumni_Gathering_130_years_anniversary/IMG_5183.jpg",
        alt: "Le Cordon Bleu alumni gathering highlight 06",
      },
      {
        type: "image",
        src: "/porto/2_Le_Cordon_Bleu__Alumni_Gathering_130_years_anniversary/IMG_5195.jpg",
        alt: "Le Cordon Bleu alumni gathering highlight 07",
      },
      {
        type: "image",
        src: "/porto/2_Le_Cordon_Bleu__Alumni_Gathering_130_years_anniversary/IMG_5199.jpg",
        alt: "Le Cordon Bleu alumni gathering highlight 08",
      },
      {
        type: "image",
        src: "/porto/2_Le_Cordon_Bleu__Alumni_Gathering_130_years_anniversary/IMG_5459.jpg",
        alt: "Le Cordon Bleu chefs and alumni raising a toast together",
      },
      {
        type: "image",
        src: "/porto/2_Le_Cordon_Bleu__Alumni_Gathering_130_years_anniversary/IMG_5710.jpg",
        alt: "Le Cordon Bleu alumni gathering highlight 10",
      },
      {
        type: "image",
        src: "/porto/2_Le_Cordon_Bleu__Alumni_Gathering_130_years_anniversary/IMG_5996.jpg",
        alt: "Evening celebration at Le Cordon Bleu alumni gathering",
      },
      {
        type: "image",
        src: "/porto/2_Le_Cordon_Bleu__Alumni_Gathering_130_years_anniversary/IMG_6201.jpg",
        alt: "Le Cordon Bleu alumni gathering highlight 12",
      },
    ],
    summary:
      "Full event photo and video coverage for Le Cordon Bleu's 130th Anniversary Alumni Gathering in Jakarta, capturing live culinary showcases, plated tastings, and the evening alumni celebration.",
    scope: [
      "Event Documentation",
      "Event Recap Video",
      "Culinary Stills",
      "Alumni Portraits",
    ],
    metrics: "1 Recap Video · 11 Editorial Stills",
  },
  {
    id: "nkg-world-of-coffee-2025",
    index: "03",
    title: "NKG at World of Coffee Indonesia",
    scriptWord: "Culture",
    client: "Neumann Kaffee Gruppe (NKG)",
    category: "Event Documentation",
    year: "2025",
    location: "JICC, Jakarta",
    image: "/porto/3_NKG_at_World_Of_Coffee/cover.jpg",
    media: [
      {
        type: "video",
        src: "/porto/3_NKG_at_World_Of_Coffee/World_Of_Coffee_Recap_NKG.mp4",
        poster: "/porto/3_NKG_at_World_Of_Coffee/hns_6.jpg",
        alt: "Neumann Kaffee Gruppe at World of Coffee Indonesia Recap Video",
      },
      {
        type: "image",
        src: "/porto/3_NKG_at_World_Of_Coffee/hns_1.jpg",
        alt: "Public coffee cupping session at the NKG table",
      },
      {
        type: "image",
        src: "/porto/3_NKG_at_World_Of_Coffee/hns_2.jpg",
        alt: "NKG at World of Coffee Jakarta highlight 02",
      },
      {
        type: "image",
        src: "/porto/3_NKG_at_World_Of_Coffee/hns_3.jpg",
        alt: "NKG at World of Coffee Jakarta highlight 03",
      },
      {
        type: "image",
        src: "/porto/3_NKG_at_World_Of_Coffee/hns_4.jpg",
        alt: "NKG at World of Coffee Jakarta highlight 04",
      },
      {
        type: "image",
        src: "/porto/3_NKG_at_World_Of_Coffee/hns_5.jpg",
        alt: "Industry conversations inside the NKG exhibition lounge",
      },
      {
        type: "image",
        src: "/porto/3_NKG_at_World_Of_Coffee/hns_6.jpg",
        alt: "NKG at World of Coffee Jakarta highlight 06",
      },
      {
        type: "image",
        src: "/porto/3_NKG_at_World_Of_Coffee/hns_7.jpg",
        alt: "NKG at World of Coffee Jakarta highlight 07",
      },
      {
        type: "image",
        src: "/porto/3_NKG_at_World_Of_Coffee/hns_8.jpg",
        alt: "NKG at World of Coffee Jakarta highlight 08",
      },
      {
        type: "image",
        src: "/porto/3_NKG_at_World_Of_Coffee/hns_9.jpg",
        alt: "NKG at World of Coffee Jakarta highlight 09",
      },
      {
        type: "image",
        src: "/porto/3_NKG_at_World_Of_Coffee/hns_10.jpg",
        alt: "NKG team preparing green coffee samples on the show floor",
      },
      {
        type: "image",
        src: "/porto/3_NKG_at_World_Of_Coffee/hns_11.jpg",
        alt: "NKG at World of Coffee Jakarta highlight 11",
      },
      {
        type: "image",
        src: "/porto/3_NKG_at_World_Of_Coffee/hns_12.jpg",
        alt: "NKG at World of Coffee Jakarta highlight 12",
      },
      {
        type: "image",
        src: "/porto/3_NKG_at_World_Of_Coffee/hns_13.jpg",
        alt: "NKG at World of Coffee Jakarta highlight 13",
      },
      {
        type: "image",
        src: "/porto/3_NKG_at_World_Of_Coffee/hns_14.jpg",
        alt: "NKG at World of Coffee Jakarta highlight 14",
      },
      {
        type: "image",
        src: "/porto/3_NKG_at_World_Of_Coffee/hns_15.jpg",
        alt: "NKG at World of Coffee Jakarta highlight 15",
      },
      {
        type: "image",
        src: "/porto/3_NKG_at_World_Of_Coffee/hns_16.jpg",
        alt: "World Brewers Cup stage at World of Coffee Jakarta",
      },
      {
        type: "image",
        src: "/porto/3_NKG_at_World_Of_Coffee/hns_17.jpg",
        alt: "World Coffee Championships Jakarta 2025 awards presentation",
      },
    ],
    summary:
      "Multi-day exhibition film and photography for Neumann Kaffee Gruppe at World of Coffee Jakarta, covering public cupping tables, booth conversations, and moments from the World Brewers Cup stage.",
    scope: [
      "Exhibition Coverage",
      "Aftermovie Recap",
      "Editorial Stills",
      "Brand Activation",
    ],
    metrics: "1 Recap Video · 17 Editorial Stills",
  },
  {
    id: "whiskylive-jakarta-2026",
    index: "04",
    title: "Whisky Live Jakarta 2026",
    scriptWord: "Heritage",
    client: "Whisky Live Jakarta",
    category: "Event Documentation",
    year: "2026",
    location: "Park Hyatt, Jakarta",
    image: "/porto/4_Whiskylive_Jakarta/cover.jpg",
    media: [
      {
        type: "video",
        src: "/porto/4_Whiskylive_Jakarta/Whiskylive_2026.mp4",
        poster: "/porto/4_Whiskylive_Jakarta/jwl_1.jpg",
        alt: "Whisky Live Jakarta 2026 Aftermovie",
      },
      {
        type: "image",
        src: "/porto/4_Whiskylive_Jakarta/jwl_1.jpg",
        alt: "Opening toast on stage at Whisky Live Jakarta 2026",
      },
      {
        type: "image",
        src: "/porto/4_Whiskylive_Jakarta/jwl_2.jpg",
        alt: "Whisky Live Jakarta 2026 highlight 02",
      },
      {
        type: "image",
        src: "/porto/4_Whiskylive_Jakarta/jwl_3.jpg",
        alt: "Whisky Live Jakarta 2026 highlight 03",
      },
      {
        type: "image",
        src: "/porto/4_Whiskylive_Jakarta/jwl_4.jpg",
        alt: "Whisky Live Jakarta 2026 highlight 04",
      },
      {
        type: "image",
        src: "/porto/4_Whiskylive_Jakarta/jwl_5.jpg",
        alt: "Whisky Live Jakarta 2026 highlight 05",
      },
      {
        type: "image",
        src: "/porto/4_Whiskylive_Jakarta/jwl_6.jpg",
        alt: "Masterclass tasting pours during Whisky Live Jakarta 2026",
      },
      {
        type: "image",
        src: "/porto/4_Whiskylive_Jakarta/jwl_7.jpg",
        alt: "Whisky Live Jakarta 2026 highlight 07",
      },
      {
        type: "image",
        src: "/porto/4_Whiskylive_Jakarta/jwl_8.jpg",
        alt: "Whisky Live Jakarta 2026 highlight 08",
      },
      {
        type: "image",
        src: "/porto/4_Whiskylive_Jakarta/jwl_9.jpg",
        alt: "Whisky Live Jakarta 2026 highlight 09",
      },
      {
        type: "image",
        src: "/porto/4_Whiskylive_Jakarta/jwl_10.jpg",
        alt: "Whisky Live Jakarta 2026 highlight 10",
      },
      {
        type: "image",
        src: "/porto/4_Whiskylive_Jakarta/jwl_11.jpg",
        alt: "Whisky Live Jakarta 2026 highlight 11",
      },
      {
        type: "image",
        src: "/porto/4_Whiskylive_Jakarta/jwl_12.jpg",
        alt: "Whisky Live Jakarta 2026 highlight 12",
      },
      {
        type: "image",
        src: "/porto/4_Whiskylive_Jakarta/jwl_13.jpg",
        alt: "Whisky Live Jakarta 2026 highlight 13",
      },
      {
        type: "image",
        src: "/porto/4_Whiskylive_Jakarta/jwl_14.jpg",
        alt: "Whisky Live Jakarta 2026 highlight 14",
      },
      {
        type: "image",
        src: "/porto/4_Whiskylive_Jakarta/jwl_15.jpg",
        alt: "Distillery showcase booth at Whisky Live Jakarta 2026",
      },
      {
        type: "image",
        src: "/porto/4_Whiskylive_Jakarta/jwl_16.jpg",
        alt: "Whisky Live Jakarta 2026 highlight 16",
      },
      {
        type: "image",
        src: "/porto/4_Whiskylive_Jakarta/jwl_17.jpg",
        alt: "Whisky Live Jakarta 2026 highlight 17",
      },
    ],
    summary:
      "Photo and film documentation for Whisky Live Jakarta 2026, capturing the opening toast, guided tasting masterclasses, distillery showcases, and guest highlights across the festival floor.",
    scope: [
      "Festival Coverage",
      "Event Aftermovie",
      "Masterclass Stills",
      "VIP & Press Selects",
    ],
    metrics: "1 Recap Video · 17 Editorial Stills",
  },
  {
    id: "casalena-jakarta-reels",
    index: "05",
    title: "Casalena",
    scriptWord: "Craft",
    client: "Casalena Jakarta",
    category: "Social Media",
    year: "2026",
    location: "Jakarta",
    image: "/porto/5_Casalena/cover.jpg",
    media: [
      {
        type: "video",
        src: "/porto/5_Casalena/Casalena_compile.mp4",
        poster: "/porto/5_Casalena/Casalena_compile_poster.jpg",
        alt: "Casalena Jakarta dining and grill compilation reel",
      },
      {
        type: "video",
        src: "/porto/5_Casalena/casalena_food.mp4",
        poster: "/porto/5_Casalena/casalena_food_poster.jpg",
        alt: "Casalena signature dishes and tableside service reel",
      },
      {
        type: "video",
        src: "/porto/5_Casalena/Casalena_beef_de_vacio.mp4",
        poster: "/porto/5_Casalena/Casalena_beef_de_vacio_poster.jpg",
        alt: "Casalena Beef de Vacio butcher prep and wood-fire grill reel",
      },
      {
        type: "video",
        src: "/porto/5_Casalena/Casalena_wine.mp4",
        poster: "/porto/5_Casalena/Casalena_wine_poster.jpg",
        alt: "Casalena Chablis wine pour and pairing reel",
      },
    ],
    summary:
      "A series of short-form hospitality reels for Casalena Jakarta, highlighting wood-fired cuts, signature Beef de Vacio preparation, table service, and curated wine pairings.",
    scope: [
      "Short-Form Reels",
      "Culinary Videography",
      "Tabletop Direction",
      "Color & Sound",
    ],
    metrics: "4 Culinary Reels",
  },
  {
    id: "bistro-baron-campaign",
    index: "06",
    title: "Bistro Baron",
    scriptWord: "The Table",
    client: "Bistro Baron",
    category: "Social Media",
    year: "2026",
    location: "Plaza Indonesia, Jakarta",
    image: "/porto/6_Bistro_Baron/cover.jpg",
    media: [
      {
        type: "video",
        src: "/porto/6_Bistro_Baron/Bistro_Baron_lunar.mp4",
        poster: "/porto/6_Bistro_Baron/NEW_MENU.jpg",
        alt: "Bistro Baron Lunar New Year campaign reel",
      },
      {
        type: "image",
        src: "/porto/6_Bistro_Baron/IMG_4925.jpg",
        alt: "Bistro Baron Lunar New Year dessert and cocktail spread",
      },
      {
        type: "image",
        src: "/porto/6_Bistro_Baron/Boeuf_a_la_Rossini_Classique.jpg",
        alt: "Boeuf a la Rossini Classique plated at Bistro Baron",
      },
      {
        type: "image",
        src: "/porto/6_Bistro_Baron/CAKE.jpg",
        alt: "Signature tiramisu topped with gold leaf",
      },
      {
        type: "image",
        src: "/porto/6_Bistro_Baron/NEW_MENU.jpg",
        alt: "Bistro Baron signature chocolate dessert cup",
      },
      {
        type: "image",
        src: "/porto/6_Bistro_Baron/IMG_2733.jpg",
        alt: "Bistro Baron chef presenting tableside flambe dessert",
      },
      {
        type: "image",
        src: "/porto/6_Bistro_Baron/IMG_2811.jpg",
        alt: "Bistro Baron culinary highlight 06",
      },
      {
        type: "image",
        src: "/porto/6_Bistro_Baron/IMG_4960.jpg",
        alt: "Bistro Baron culinary highlight 07",
      },
      {
        type: "image",
        src: "/porto/6_Bistro_Baron/IMG_5055.jpg",
        alt: "Bistro Baron culinary highlight 08",
      },
      {
        type: "image",
        src: "/porto/6_Bistro_Baron/IMG_5295.jpg",
        alt: "Bistro Baron culinary highlight 09",
      },
      {
        type: "image",
        src: "/porto/6_Bistro_Baron/IMG_5467.jpg",
        alt: "Bistro Baron culinary highlight 10",
      },
      {
        type: "image",
        src: "/porto/6_Bistro_Baron/IMG_5491.jpg",
        alt: "Bistro Baron culinary highlight 11",
      },
      {
        type: "image",
        src: "/porto/6_Bistro_Baron/IMG_5742.jpg",
        alt: "Bistro Baron culinary highlight 12",
      },
      {
        type: "image",
        src: "/porto/6_Bistro_Baron/IMG_9269.jpg",
        alt: "Bistro Baron culinary highlight 13",
      },
    ],
    summary:
      "Seasonal campaign video and editorial food photography for Bistro Baron, featuring their Lunar New Year specials, classic French plates like Boeuf a la Rossini, desserts, and tableside service.",
    scope: [
      "Food Photography",
      "Seasonal Campaign Reel",
      "Menu & Dessert Stills",
      "Art Direction",
    ],
    metrics: "1 Campaign Reel · 13 Editorial Stills",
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
  { value: 300, suffix: "+", label: "Visual Productions", note: "Completed across Indonesia & SEA" },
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
  {
    id: "client-vfx-motion",
    index: "10",
    title: "nama project isi disini",
    scriptWord: "tema project isi disini",
    client: "nama klien isi disini",
    category: "VFX & Motion",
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
    id: "client-personal",
    index: "11",
    title: "nama project isi disini",
    scriptWord: "tema project isi disini",
    client: "nama klien isi disini",
    category: "Personal",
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
