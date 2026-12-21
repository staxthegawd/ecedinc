export {
  PO_QUALITY_CLAUSES,
  QUALITY_OVERVIEW,
  QUALITY_POLICY,
  TERMS_AND_CONDITIONS,
  type QualityClause,
  type TermsSection,
  type TermsSubItem,
} from "./eced-legal";

export interface CompanyInfo {
  name: string;
  legalName: string;
  shortName: string;
  tagline: string;
  headline: string;
  subheadline: string;
  foundedYear: number;
  location: string;
  combinedExperienceYears: string;
  classification: string;
  formspreeUrl: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
    full: string;
  };
  phone: string;
  phoneHref: string;
  email: string;
  emailCc: string;
  emailHref: string;
  website: string;
  websiteUrl: string;
  logoPath: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface TrustedClient {
  id: string;
  name: string;
  logo: string;
  alt: string;
}

export interface CertificationLogo {
  src: string;
  alt: string;
}

export interface Certification {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  logos: readonly CertificationLogo[];
  certificatePdfUrl?: string;
  certificateLabel?: string;
}

export type ProductCategoryGroup =
  | "Wire & Harness"
  | "Interconnect & Hardware"
  | "Active & Passive Components"
  | "Protection & Switching"
  | "Custom & Consumables";

export interface ProductCategory {
  id: string;
  name: string;
  group: ProductCategoryGroup;
  description: string;
}

export interface Manufacturer {
  id: string;
  name: string;
  specialty: string;
}

export interface MilitarySpecItem {
  code: string;
  summary: string;
}

export interface MilitarySpecGroup {
  id: string;
  category: string;
  specs: readonly MilitarySpecItem[];
}

export interface ValueAddedService {
  id: string;
  name: string;
  shortLabel: string;
  description: string;
}

export interface ContactEntry {
  id: string;
  name: string;
  title: string;
  isMainOffice?: boolean;
  addressLines?: readonly string[];
  phone?: string;
  phoneHref?: string;
  email?: string;
}

export const COMPANY_INFO: CompanyInfo = {
  name: "East Coast Electronics & Data",
  legalName: "East Coast Electronics & Data, Inc.",
  shortName: "ECED Inc.",
  tagline: "A Woman Owned Company With Integrity!",
  headline:
    "Distributor of Military and Commercial Electronics, Connectors, IC’s, Wire and Cable.",
  subheadline:
    "We have serviced the aerospace and commercial business since 1993.",
  foundedYear: 1993,
  location: "Brodheadsville, PA",
  combinedExperienceYears: "40+",
  classification: "Woman-Owned Small Business",
  formspreeUrl: "https://formspree.io/f/mvgrbpdz",
  address: {
    street: "118 Switzgable Drive",
    city: "Brodheadsville",
    state: "PA",
    zip: "18322",
    country: "United States",
    full: "118 Switzgable Drive, Brodheadsville, PA 18322, United States",
  },
  phone: "570-992-1111",
  phoneHref: "tel:5709921111",
  email: "joann@ecedinc.com",
  emailCc: "matt@ecedinc.com",
  emailHref: "mailto:joann@ecedinc.com?cc=matt@ecedinc.com",
  website: "www.ecedinc.com",
  websiteUrl: "https://www.ecedinc.com",
  logoPath: "/images/eced-logo.png",
};

export const NAV_LINKS: readonly NavLink[] = [
  { label: "About Us", href: "#company-background" },
  { label: "Certifications", href: "#certifications" },
  { label: "Products", href: "#products" },
  { label: "Quality", href: "#quality-policy" },
  { label: "Contacts", href: "#contacts" },
];

export const COMPANY_BACKGROUND = {
  paragraphs: [
    "East Coast Electronics & Data was founded in 1993 in Brodheadsville, PA as a small woman owned company servicing the commercial & military industry with their electronics parts, wire, cable and data needs. With over 40 years experience we've maintained our focus into the stocking and distribution of military, commercial & aerospace electronic parts, wire and cable in order to become a \"single source\" supplier of choice. Our exceptional customer service, industry knowledge and integrity has enabled us to provide high quality products to customers such as:",
    "East Coast Electronics & Data continues to embrace best business practices on a day to day basis. We continue to build and enrich our relationships with manufacturers in order to provide our customers with high quality products delivered in a timely, cost effective manner.",
  ] as readonly string[],
  signature: {
    name: "JoAnn Cunningham",
    title: "President",
  },
};

export const TRUSTED_CLIENTS: readonly TrustedClient[] = [
  {
    id: "boeing",
    name: "Boeing",
    logo: "/images/BOEING.png",
    alt: "Boeing Logo",
  },
  {
    id: "itt",
    name: "ITT Industries",
    logo: "/images/ITT.png",
    alt: "ITT Industries Logo",
  },
  {
    id: "northrop-grumman",
    name: "Northrop Grumman",
    logo: "/images/NORTHROP.png",
    alt: "Northrop Grumman Logo",
  },
  {
    id: "lockheed-martin",
    name: "Lockheed Martin",
    logo: "/images/Lockheed.png",
    alt: "Lockheed Martin Logo",
  },
  {
    id: "l3harris",
    name: "L3Harris",
    logo: "/images/L3Harris.png",
    alt: "L3Harris Logo",
  },
];

export const CERTIFICATIONS: readonly Certification[] = [
  {
    id: "as9120b-iso9001",
    title: "AS9120B / ISO 9001:2015",
    subtitle: "Aerospace Quality Management System",
    description:
      "Certified quality management for aerospace and defense stockist distribution, full lot traceability, and rigorous supplier controls.",
    logos: [
      { src: "/images/as9120.png", alt: "AS9120B Certification Logo" },
      { src: "/images/9001.png", alt: "ISO 9001:2015 Certification Logo" },
    ],
    certificatePdfUrl: "/AS-Certificate-2023.pdf",
    certificateLabel: "View Certificate (PDF)",
  },
  {
    id: "gidep",
    title: "GIDEP Member",
    subtitle: "Counterfeit Prevention & Alert Network",
    description:
      "Active Government-Industry Data Exchange Program participant supporting SAE AS5553 counterfeit avoidance and component reliability.",
    logos: [{ src: "/images/GIDEP2.png", alt: "GIDEP Member Logo" }],
  },
  {
    id: "rohs",
    title: "RoHS Compliant",
    subtitle: "Environmental & Material Compliance",
    description:
      "Supplying RoHS-compliant electronic assemblies, finishes, and documentation to support modern commercial and defense directives.",
    logos: [{ src: "/images/ROHS.png", alt: "RoHS Compliant Logo" }],
  },
];

export const PRODUCT_CATEGORIES: readonly ProductCategory[] = [
  {
    id: "adhesives-tapes",
    name: "Adhesives & Tapes",
    group: "Custom & Consumables",
    description:
      "Aerospace-grade insulating tapes, PTFE films, and structural bonding adhesives.",
  },
  {
    id: "airbus-wire",
    name: "Airbus Wire",
    group: "Wire & Harness",
    description:
      "Qualified airframe hookup and shielded data cables built for Airbus specifications.",
  },
  {
    id: "braid-grounding",
    name: "Braid & Grounding",
    group: "Wire & Harness",
    description:
      "Tinned, silver-plated, and nickel-plated tubular shielding braid and bonding straps.",
  },
  {
    id: "cable-ties",
    name: "Cable Ties",
    group: "Interconnect & Hardware",
    description:
      "High-temp, UV-resistant, and fluoropolymer harnessing ties for flight and ground systems.",
  },
  {
    id: "capacitors",
    name: "Capacitors",
    group: "Active & Passive Components",
    description:
      "MIL-PRF tantalum, ceramic, and established-reliability capacitors for defense electronics.",
  },
  {
    id: "circuit-breakers",
    name: "Circuit Breakers",
    group: "Protection & Switching",
    description:
      "Thermal and magnetic aviation circuit protection engineered for panel and distribution bays.",
  },
  {
    id: "connectors",
    name: "Connectors",
    group: "Interconnect & Hardware",
    description:
      "Circular MIL-DTL-38999, D-Sub, RF coaxial, and rack-and-panel interconnect assemblies.",
  },
  {
    id: "crystals",
    name: "Crystals",
    group: "Active & Passive Components",
    description:
      "Precision quartz crystals and frequency control oscillators for timing-critical avionics.",
  },
  {
    id: "custom-parts",
    name: "Custom Parts",
    group: "Custom & Consumables",
    description:
      "Build-to-print electronic and electromechanical parts sourced directly to customer drawings.",
  },
  {
    id: "diodes",
    name: "Diodes",
    group: "Active & Passive Components",
    description:
      "JAN/JANTX switching, rectifier, Zener, and transient voltage suppression diodes.",
  },
  {
    id: "fuses-holders",
    name: "Fuses & Holders",
    group: "Protection & Switching",
    description:
      "Military and commercial cartridge fuses, fuse blocks, and panel-mount holders.",
  },
  {
    id: "hardware",
    name: "Hardware",
    group: "Interconnect & Hardware",
    description:
      "Standoffs, spacers, washers, clamps, and protective caps for electronic enclosures.",
  },
  {
    id: "lacing-tape",
    name: "Lacing Tape",
    group: "Wire & Harness",
    description:
      "Waxed nylon, Nomex, and Dacron flat harness lacing cords meeting A-A-52080 and A-A-52081.",
  },
  {
    id: "relays",
    name: "Relays",
    group: "Protection & Switching",
    description:
      "Hermetically sealed aerospace power, signal, and time-delay relays for harsh environments.",
  },
  {
    id: "semiconductors",
    name: "Semiconductors",
    group: "Active & Passive Components",
    description:
      "Integrated circuits, power transistors, and discrete silicon devices with full traceability.",
  },
  {
    id: "solder",
    name: "Solder",
    group: "Custom & Consumables",
    description:
      "Military-grade rosin core, solid wire, and RoHS-compliant solder alloys and fluxes.",
  },
  {
    id: "specialized-machined-parts",
    name: "Specialized Machined Parts",
    group: "Custom & Consumables",
    description:
      "Close-tolerance CNC turned and milled mechanical components per customer blueprint.",
  },
  {
    id: "switches",
    name: "Switches",
    group: "Protection & Switching",
    description:
      "Sealed toggle, pushbutton, rocker, and rotary switches for cockpit and tactical panels.",
  },
  {
    id: "terminals",
    name: "Terminals",
    group: "Interconnect & Hardware",
    description:
      "MIL-T-7928 insulated and uninsulated crimp lugs, splices, and precision contacts.",
  },
  {
    id: "tubing-sleeving",
    name: "Tubing & Sleeving",
    group: "Wire & Harness",
    description:
      "Heat-shrinkable polyolefin, PTFE, fiberglass, and EMI protective wire sleeving.",
  },
  {
    id: "wire-and-cable",
    name: "Wire and Cable",
    group: "Wire & Harness",
    description:
      "Mil-spec airframe hookup, multi-conductor shielded, coaxial, and shipboard power cables.",
  },
];

export const MANUFACTURERS: readonly Manufacturer[] = [
  { id: "3m", name: "3M", specialty: "Tapes, Adhesives & Interconnect" },
  {
    id: "aero-connectors",
    name: "Aero Connectors",
    specialty: "Mil-Spec Circular Connectors",
  },
  {
    id: "alco-switch",
    name: "Alco Switch",
    specialty: "Electromechanical Switches",
  },
  { id: "alpha-wire", name: "Alpha Wire", specialty: "Wire, Cable & Tubing" },
  {
    id: "amphenol",
    name: "Amphenol",
    specialty: "Aerospace & Defense Connectors",
  },
  { id: "belden", name: "Belden", specialty: "Signal & Commercial Cable" },
  { id: "bow-solder", name: "Bow Solder", specialty: "Solder Alloys & Flux" },
  {
    id: "bussmann",
    name: "Bussmann",
    specialty: "Circuit Protection & Fuses",
  },
  {
    id: "caplugs",
    name: "Caplugs",
    specialty: "Protective Caps & Masking",
  },
  {
    id: "general-cable",
    name: "General Cable",
    specialty: "Industrial & Mil-Spec Cable",
  },
  {
    id: "glenair",
    name: "Glenair",
    specialty: "Backshells, Connectors & Braid",
  },
  {
    id: "hellerman-tyton",
    name: "Hellerman Tyton",
    specialty: "Cable Management & Ties",
  },
  {
    id: "hewlett-packard",
    name: "Hewlett-Packard",
    specialty: "Optoelectronics & Components",
  },
  {
    id: "hi-shear",
    name: "Hi-Shear",
    specialty: "Aerospace Fasteners & Hardware",
  },
  {
    id: "international-wire",
    name: "International Wire",
    specialty: "Bare & Plated Conductors",
  },
  {
    id: "itt-cannon",
    name: "ITT Cannon",
    specialty: "Harsh-Environment Connectors",
  },
  {
    id: "joslyn-sunbank",
    name: "Joslyn Sunbank",
    specialty: "Connector Backshells & Conduits",
  },
  {
    id: "judd-wire",
    name: "Judd Wire",
    specialty: "Irradiated Aerospace Wire",
  },
  { id: "lem-usa", name: "L.E.M USA", specialty: "Current & Voltage Sensors" },
  {
    id: "leach",
    name: "Leach",
    specialty: "Aerospace Relays & Contactors",
  },
  {
    id: "littlefuse",
    name: "Littlefuse",
    specialty: "Fuses & Surge Protection",
  },
  {
    id: "national-wire-cable",
    name: "National Wire & Cable",
    specialty: "Custom & Mil-Spec Cables",
  },
  {
    id: "new-england-electric",
    name: "New England Electric",
    specialty: "Litz, Braided & Specialty Wire",
  },
  { id: "nexans", name: "Nexans", specialty: "Aerospace & Airbus Wire" },
  {
    id: "panduit",
    name: "Panduit",
    specialty: "Wiring Harness & Identification",
  },
  {
    id: "parker-hannifin",
    name: "Parker Hannifin",
    specialty: "EMI Shielding & Sealing",
  },
  {
    id: "raychem-te",
    name: "Raychem (TE)",
    specialty: "Heat-Shrink, Wire & Harnessing",
  },
  {
    id: "seastrom",
    name: "Seastrom",
    specialty: "Precision Electronic Hardware",
  },
  {
    id: "solitron-devices",
    name: "Solitron Devices",
    specialty: "Military Power Semiconductors",
  },
  {
    id: "sumitomo",
    name: "Sumitomo",
    specialty: "Heat-Shrink Tubing & Wire",
  },
  {
    id: "switchcraft",
    name: "Switchcraft",
    specialty: "Connectors, Jacks & Switches",
  },
  {
    id: "tensolite",
    name: "Tensolite",
    specialty: "High-Temp PTFE & Coaxial Cable",
  },
  {
    id: "thermax-cdt",
    name: "Thermax/CDT",
    specialty: "Aerospace & Fluoropolymer Wire",
  },
  {
    id: "tyco-electronics",
    name: "Tyco Electronics",
    specialty: "Interconnect, Relays & Terminals",
  },
  {
    id: "valphey-fisher",
    name: "Valphey Fisher",
    specialty: "Precision Crystals & Oscillators",
  },
  {
    id: "western-filament",
    name: "Western Filament",
    specialty: "Lacing Tapes & Braided Sleeving",
  },
  { id: "zeus", name: "Zeus", specialty: "PTFE & Fluoropolymer Tubing" },
];

export const MILITARY_SPEC_GROUPS: readonly MilitarySpecGroup[] = [
  {
    id: "wire-cable",
    category: "Wire/Cable",
    specs: [
      {
        code: "M22759",
        summary: "SAE AS22759 fluoropolymer-insulated aerospace hookup wire",
      },
      {
        code: "M27500",
        summary: "NEMA WC 27500 shielded & jacketed multi-conductor airframe cable",
      },
      {
        code: "M81822",
        summary: "Solderless wire-wrap solid conductor hookup wire",
      },
      {
        code: "BMS13",
        summary: "Boeing Material Specification commercial & defense aircraft wire",
      },
      {
        code: "M81044",
        summary: "Cross-linked polyalkene / PVDF lightweight airframe wire",
      },
      {
        code: "M16878",
        summary: "High-temperature PTFE, FEP, and PVC electronic hookup wire",
      },
      {
        code: "M5086",
        summary: "PVC / nylon-jacketed aircraft electrical hookup wire",
      },
      {
        code: "MIL-C-17/M17",
        summary: "RF coaxial flexible and semi-rigid transmission line cables",
      },
      {
        code: "M24643",
        summary: "Low-smoke zero-halogen naval shipboard power & signal cable",
      },
      {
        code: "MIL-C-915",
        summary: "Naval shipboard power, control, and instrumentation cable",
      },
      {
        code: "QQW343",
        summary: "Uninsulated copper, tinned, and silver-plated busbar & hookup wire",
      },
      {
        code: "QQB575",
        summary: "A-A-59569 tubular and flat tinned/silver-plated copper EMI braid",
      },
      {
        code: "M25038",
        summary: "High-temperature fire-zone resistant aircraft electrical wire",
      },
    ],
  },
  {
    id: "sleeving",
    category: "Sleeving",
    specs: [
      {
        code: "M23053",
        summary: "SAE AMS-DTL-23053 heat-shrinkable electrical insulation tubing",
      },
      {
        code: "M22129",
        summary: "Extruded polytetrafluoroethylene (PTFE) high-temp insulating tubing",
      },
      {
        code: "MIL-I-631",
        summary: "Flexible synthetic resin (PVC) electrical insulating tubing",
      },
      {
        code: "MIL-I-7444",
        summary: "Low-temperature flexible vinyl aerospace harness tubing",
      },
      {
        code: "M3190",
        summary: "Coated braided fiberglass flexible electrical insulating sleeving",
      },
    ],
  },
  {
    id: "tape-lacing-cord",
    category: "Tape, Lacing Cord, etc.",
    specs: [
      {
        code: "M43435",
        summary: "Flat braided aerospace harness lacing tape and tying cord",
      },
      {
        code: "MIL-I-23594",
        summary: "Pressure-sensitive PTFE high-temperature electrical insulation tape",
      },
      {
        code: "A-A-52080",
        summary: "High-tenacity nylon flat braided lacing tape (waxed & silicone)",
      },
      {
        code: "A-A-52081",
        summary: "Polyester (Dacron) flat braided harness lacing tape",
      },
      {
        code: "MIL-C-572",
        summary: "Braided synthetic harness tying and lacing cord",
      },
    ],
  },
  {
    id: "connectors",
    category: "Connectors",
    specs: [
      {
        code: "D38999",
        summary: "MIL-DTL-38999 Series I–IV high-density circular aerospace connectors",
      },
      {
        code: "M39012",
        summary: "MIL-PRF-39012 RF coaxial BNC, TNC, N, and SMA connectors",
      },
      {
        code: "M39029",
        summary: "SAE AS39029 precision crimp removable pin & socket contacts",
      },
      {
        code: "M24308",
        summary: "MIL-DTL-24308 miniature rack-and-panel D-Subminiature connectors",
      },
      {
        code: "M26482",
        summary: "MIL-DTL-26482 bayonet-coupling miniature circular connectors",
      },
      {
        code: "MS3102",
        summary: "MIL-DTL-5015 box-mount threaded circular receptacle connectors",
      },
      {
        code: "MS3470",
        summary: "MIL-DTL-26482 Series II narrow-flange receptacle connectors",
      },
    ],
  },
  {
    id: "capacitors",
    category: "Capacitors",
    specs: [
      {
        code: "M39003",
        summary: "MIL-PRF-39003 established-reliability solid electrolyte tantalum capacitors",
      },
      {
        code: "M39006",
        summary: "MIL-PRF-39006 wet-slug non-solid electrolyte tantalum capacitors",
      },
      {
        code: "M39014",
        summary: "MIL-PRF-39014 established-reliability fixed ceramic dielectric capacitors",
      },
    ],
  },
];

export const VALUE_ADDED_SERVICES: readonly ValueAddedService[] = [
  {
    id: "cutting-marking",
    name: "Cutting & Marking",
    shortLabel: "Precision Wire Prep",
    description:
      "Cut-to-length wire, cable, and tubing with MIL-spec hot-stamp or laser identification marking ready for harness assembly.",
  },
  {
    id: "jit-delivery",
    name: "JIT Delivery",
    shortLabel: "Just-In-Time Fulfillment",
    description:
      "Scheduled bonded stock releases aligned to your production line cadence to minimize carrying cost and lead-time risk.",
  },
  {
    id: "kanban",
    name: "Kanban",
    shortLabel: "Pull-System Replenishment",
    description:
      "Two-bin and automated consumption replenishment programs that keep critical fasteners, connectors, and wire continuously stocked.",
  },
  {
    id: "kitting",
    name: "Kitting",
    shortLabel: "BOM-Matched Kits",
    description:
      "Pre-bagged, labeled multi-part work-order kits consolidated into a single traceable receipt for rapid floor issue.",
  },
  {
    id: "respooling",
    name: "Respooling",
    shortLabel: "Custom Put-Ups",
    description:
      "Precision wire and cable respooling to exact footage reels, parallel put-ups, or small-lot production quantities.",
  },
  {
    id: "testing",
    name: "Testing",
    shortLabel: "Certified Lab Verification",
    description:
      "Accredited third-party test-house counterfeit detection, electrical testing, re-certification, and device programming.",
  },
];

export const KEY_CONTACTS: readonly ContactEntry[] = [
  {
    id: "main-office",
    name: "Main Office",
    title: "Brodheadsville, PA",
    isMainOffice: true,
    addressLines: [
      "118 Switzgable Drive",
      "Brodheadsville, PA 18322",
      "United States",
    ],
    phone: "570-992-1111",
    phoneHref: "tel:5709921111",
    email: "joann@ecedinc.com",
  },
  {
    id: "joann-cunningham",
    name: "JoAnn Cunningham",
    title: "President & Sales",
    phone: "570-992-1111",
    phoneHref: "tel:5709921111",
    email: "joann@ecedinc.com",
  },
  {
    id: "dolores-depalma",
    name: "Dolores DePalma",
    title: "Sales Manager",
    phone: "570-992-1111",
    phoneHref: "tel:5709921111",
    email: "doloresp@ecedinc.com",
  },
  {
    id: "norm-cunningham",
    name: "Norm Cunningham",
    title: "Vice President",
    phone: "570-992-1111",
    phoneHref: "tel:5709921111",
    email: "norm@ecedinc.com",
  },
  {
    id: "helene-garneau",
    name: "Helene Garneau",
    title: "Vice President of Operations & Sales",
    phone: "570-992-1111",
    phoneHref: "tel:5709921111",
    email: "helene@ecedinc.com",
  },
  {
    id: "matt-cunningham",
    name: "Matt Cunningham",
    title: "Sales Support",
    phone: "570-992-1111",
    phoneHref: "tel:5709921111",
    email: "matt@ecedinc.com",
  },
];
