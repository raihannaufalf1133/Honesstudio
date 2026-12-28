import type { StaticImageData } from "next/image";

// Brand
import logoCheongsamIndonesia from "@/assets/logo client/brand/Cheongsam_Indonesia_Logo.png";
import logoRealme from "@/assets/logo client/brand/realme.png";
import logoRonaliLiu from "@/assets/logo client/brand/Ronali_Liu.png";
import logoTiffany from "@/assets/logo client/brand/Tiffany_Co.png";

// Spirits & Cigars (folder: brand alkohol)
import logoAberfeldy from "@/assets/logo client/brand alkohol/Aberfeldy.png";
import logoBuffaloTrace from "@/assets/logo client/brand alkohol/Buffalo_Trace.png";
import logoEastIndies from "@/assets/logo client/brand alkohol/East_Indies.png";
import logoFlorDeCana from "@/assets/logo client/brand alkohol/Flor_De_Cana.png";
import logoFordsGin from "@/assets/logo client/brand alkohol/Fords_Gin.png";
import logoFourPillars from "@/assets/logo client/brand alkohol/Four_Pillars.png";
import logoGiffard from "@/assets/logo client/brand alkohol/Giffard.png";
import logoGlendronach from "@/assets/logo client/brand alkohol/Glendronach.png";
import logoHerradura from "@/assets/logo client/brand alkohol/Herradura.png";
import logoJackDaniels from "@/assets/logo client/brand alkohol/Jack_Daniels.png";
import logoJinro from "@/assets/logo client/brand alkohol/Jinro.png";
import logoJtRoyale from "@/assets/logo client/brand alkohol/JT_ROYALE.png";
import logoMacallan from "@/assets/logo client/brand alkohol/Macallan.png";
import logoMonin from "@/assets/logo client/brand alkohol/Monin.png";
import logoNusaCana from "@/assets/logo client/brand alkohol/Nusa_Cana.png";
import logoPatron from "@/assets/logo client/brand alkohol/Patron.png";

// Event
import logoFhi from "@/assets/logo client/event/FHI.png";
import logoIdetimur from "@/assets/logo client/event/Idetimur.png";
import logoIndustryNight from "@/assets/logo client/event/Industry_Night.png";
import logoKristaInterfood from "@/assets/logo client/event/KRISTA_InterFOOD.png";
import logoMusicverse from "@/assets/logo client/event/Musicverse.png";
import logoPestaBebasBerselancar from "@/assets/logo client/event/pesta_bebas_berselancar.png";
import logoPestaPerra from "@/assets/logo client/event/Pesta_Perra.png";
import logoScooterPrix from "@/assets/logo client/event/scooter_prix.png";
import logoTspco from "@/assets/logo client/event/logo_tspco_white.png";
import logoWhiskylive from "@/assets/logo client/event/Whiskylive.png";
import logoWorldOfCoffee from "@/assets/logo client/event/World_of_coffee.png";

// F&B Distributor (folder: importir)
import logoBrownForman from "@/assets/logo client/importir/Brown_Forman.png";
import logoNanoLogistic from "@/assets/logo client/importir/Nano_Logistic.png";
import logoNkg from "@/assets/logo client/importir/NKG.png";
import logoSas from "@/assets/logo client/importir/SAS.png";

// MICE
import logoCommScope from "@/assets/logo client/mice/CommScope.png";
import logoGekrafs from "@/assets/logo client/mice/GEKRAFS.png";
import logoLintasarta from "@/assets/logo client/mice/Lintasarta.png";
import logoMostrans from "@/assets/logo client/mice/Mostrans.png";
import logoPsbAcademy from "@/assets/logo client/mice/PSB_Academy.png";
import logoRsudPasarMinggu from "@/assets/logo client/mice/RSUD_pasar_minggu.png";
import logoTanla from "@/assets/logo client/mice/Tanla.png";
import logoUmbra from "@/assets/logo client/mice/UMBRA_logobig.png";

// Food & Beverage (folder: outlet)
import logoBasque from "@/assets/logo client/outlet/Basque.png";
import logoBistroBaron from "@/assets/logo client/outlet/Bistro_Baron.png";
import logoBroadway from "@/assets/logo client/outlet/Broadway.png";
import logoCasalena from "@/assets/logo client/outlet/Casalena.png";
import logoContra from "@/assets/logo client/outlet/Contra.png";
import logoDashedBrown from "@/assets/logo client/outlet/Dashed_Brown.png";
import logoFlowey from "@/assets/logo client/outlet/Flowey.png";
import logoMrJames from "@/assets/logo client/outlet/Mr_James.png";
import logoParisBistro from "@/assets/logo client/outlet/Paris_Bistro.png";
import logoPuero from "@/assets/logo client/outlet/Puero.png";
import logoConciergeBar from "@/assets/logo client/outlet/The_Concierge_Bar.png";

// School
import logoLeCordonBleu from "@/assets/logo client/school/Le_Cordon_Bleu.png";

export type ClientLogoCategory =
  | "All"
  | "Brand"
  | "Education"
  | "Event"
  | "F&B Distributor"
  | "Food & Beverage"
  | "MICE"
  | "Spirits & Cigars";

export interface ClientBrandLogo {
  id: string;
  name: string;
  category: Exclude<ClientLogoCategory, "All">;
  image: StaticImageData;
  invertDark?: boolean;
}

export const CLIENT_LOGO_CATEGORIES: ClientLogoCategory[] = [
  "All",
  "Brand",
  "Education",
  "Event",
  "F&B Distributor",
  "Food & Beverage",
  "MICE",
  "Spirits & Cigars",
];

export const CLIENT_BRAND_LOGOS: ClientBrandLogo[] = [
  // Brand
  { id: "brand-cheongsam-indonesia", name: "Cheongsam Indonesia", category: "Brand", image: logoCheongsamIndonesia, invertDark: true },
  { id: "brand-realme", name: "realme", category: "Brand", image: logoRealme },
  { id: "brand-ronali-liu", name: "Ronali Liu", category: "Brand", image: logoRonaliLiu, invertDark: true },
  { id: "brand-tiffany", name: "Tiffany & Co.", category: "Brand", image: logoTiffany },

  // Spirits & Cigars
  { id: "alkohol-aberfeldy", name: "Aberfeldy", category: "Spirits & Cigars", image: logoAberfeldy },
  { id: "alkohol-buffalo-trace", name: "Buffalo Trace", category: "Spirits & Cigars", image: logoBuffaloTrace },
  { id: "alkohol-east-indies", name: "East Indies", category: "Spirits & Cigars", image: logoEastIndies },
  { id: "alkohol-flor-de-cana", name: "Flor de Caña", category: "Spirits & Cigars", image: logoFlorDeCana },
  { id: "alkohol-fords-gin", name: "Fords Gin", category: "Spirits & Cigars", image: logoFordsGin },
  { id: "alkohol-four-pillars", name: "Four Pillars", category: "Spirits & Cigars", image: logoFourPillars },
  { id: "alkohol-giffard", name: "Giffard", category: "Spirits & Cigars", image: logoGiffard },
  { id: "alkohol-glendronach", name: "GlenDronach", category: "Spirits & Cigars", image: logoGlendronach },
  { id: "alkohol-herradura", name: "Herradura", category: "Spirits & Cigars", image: logoHerradura },
  { id: "alkohol-jack-daniels", name: "Jack Daniel's", category: "Spirits & Cigars", image: logoJackDaniels },
  { id: "alkohol-jinro", name: "Jinro", category: "Spirits & Cigars", image: logoJinro },
  { id: "alkohol-jt-royale", name: "JT Royale", category: "Spirits & Cigars", image: logoJtRoyale },
  { id: "alkohol-macallan", name: "The Macallan", category: "Spirits & Cigars", image: logoMacallan },
  { id: "alkohol-monin", name: "Monin", category: "Spirits & Cigars", image: logoMonin },
  { id: "alkohol-nusa-cana", name: "Nusa Caña", category: "Spirits & Cigars", image: logoNusaCana },
  { id: "alkohol-patron", name: "Patrón", category: "Spirits & Cigars", image: logoPatron },

  // Event
  { id: "event-fhi", name: "FHI", category: "Event", image: logoFhi },
  { id: "event-idetimur", name: "Idetimur", category: "Event", image: logoIdetimur },
  { id: "event-industry-night", name: "Industry Night", category: "Event", image: logoIndustryNight },
  { id: "event-krista-interfood", name: "KRISTA InterFOOD", category: "Event", image: logoKristaInterfood },
  { id: "event-musicverse", name: "Musicverse", category: "Event", image: logoMusicverse },
  { id: "event-pesta-bebas-berselancar", name: "Pesta Bebas Berselancar", category: "Event", image: logoPestaBebasBerselancar },
  { id: "event-pesta-perra", name: "Pesta Perra", category: "Event", image: logoPestaPerra },
  { id: "event-scooter-prix", name: "Scooter Prix", category: "Event", image: logoScooterPrix },
  { id: "event-the-sounds-project-co", name: "The Sounds Project & Co.", category: "Event", image: logoTspco },
  { id: "event-whiskylive", name: "Whisky Live", category: "Event", image: logoWhiskylive },
  { id: "event-world-of-coffee", name: "World of Coffee", category: "Event", image: logoWorldOfCoffee },

  // F&B Distributor
  { id: "importir-brown-forman", name: "Brown-Forman", category: "F&B Distributor", image: logoBrownForman },
  { id: "importir-nano-logistic", name: "Nano Logistic", category: "F&B Distributor", image: logoNanoLogistic },
  { id: "importir-nkg", name: "NKG", category: "F&B Distributor", image: logoNkg },
  { id: "importir-sas", name: "SAS", category: "F&B Distributor", image: logoSas },

  // MICE
  { id: "mice-commscope", name: "CommScope", category: "MICE", image: logoCommScope, invertDark: true },
  { id: "mice-gekrafs", name: "GEKRAFS", category: "MICE", image: logoGekrafs },
  { id: "mice-lintasarta", name: "Lintasarta", category: "MICE", image: logoLintasarta },
  { id: "mice-mostrans", name: "Mostrans", category: "MICE", image: logoMostrans },
  { id: "mice-psb-academy", name: "PSB Academy", category: "MICE", image: logoPsbAcademy },
  { id: "mice-rsud-pasar-minggu", name: "RSUD Pasar Minggu", category: "MICE", image: logoRsudPasarMinggu },
  { id: "mice-tanla", name: "Tanla", category: "MICE", image: logoTanla },
  { id: "mice-umbra", name: "UMBRA", category: "MICE", image: logoUmbra, invertDark: true },

  // Food & Beverage
  { id: "outlet-basque", name: "Basque", category: "Food & Beverage", image: logoBasque },
  { id: "outlet-bistro-baron", name: "Bistro Baron", category: "Food & Beverage", image: logoBistroBaron },
  { id: "outlet-broadway", name: "Broadway", category: "Food & Beverage", image: logoBroadway },
  { id: "outlet-casalena", name: "Casalena", category: "Food & Beverage", image: logoCasalena },
  { id: "outlet-contra", name: "Contra", category: "Food & Beverage", image: logoContra },
  { id: "outlet-dashed-brown", name: "Dashed & Brown", category: "Food & Beverage", image: logoDashedBrown },
  { id: "outlet-flowey", name: "Flowey", category: "Food & Beverage", image: logoFlowey },
  { id: "outlet-mr-james", name: "Mr. James", category: "Food & Beverage", image: logoMrJames },
  { id: "outlet-paris-bistro", name: "Paris Bistro", category: "Food & Beverage", image: logoParisBistro },
  { id: "outlet-puero", name: "Puero", category: "Food & Beverage", image: logoPuero },
  { id: "outlet-the-concierge-bar", name: "The Concierge Bar", category: "Food & Beverage", image: logoConciergeBar },

  // Education
  { id: "school-le-cordon-bleu", name: "Le Cordon Bleu", category: "Education", image: logoLeCordonBleu },
];
