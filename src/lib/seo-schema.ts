import {
  CERTIFICATIONS,
  COMPANY_INFO,
  KEY_CONTACTS,
  MANUFACTURERS,
  MILITARY_SPEC_GROUPS,
  PRODUCT_CATEGORIES,
  TRUSTED_CLIENTS,
  VALUE_ADDED_SERVICES,
} from "@/data/eced";

export const SITE_URL = "https://www.ecedinc.com";

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const OFFER_CATALOG_ID = `${SITE_URL}/#offer-catalog`;
const HOME_WEBPAGE_ID = `${SITE_URL}/#webpage`;
const FAQ_ID = `${SITE_URL}/#faq`;

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function formatUsPhoneE164(rawPhone: string): string {
  const digits = rawPhone.split("x")[0].replace(/\D/g, "");
  return digits.length === 10 ? `+1-${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}` : `+1-570-992-1111`;
}

export function buildHomePageJsonLd() {
  const allMilSpecs = MILITARY_SPEC_GROUPS.flatMap((group) =>
    group.specs.map((spec) => ({
      category: group.category,
      code: spec.code,
      summary: spec.summary,
    }))
  );

  const knowsAbout = [
    ...PRODUCT_CATEGORIES.map((category) => category.name),
    ...allMilSpecs.map((spec) => spec.code),
    "AS9120B Aerospace Quality Management",
    "ISO 9001:2015 Quality Management System",
    "SAE AS5553 Counterfeit Prevention",
    "GIDEP Member",
    "DFAR Compliance",
    "RoHS Compliant Electronic Components",
    "Woman-Owned Small Business (WOSB) Defense Sourcing",
  ];

  const contactPoints = KEY_CONTACTS.filter((entry) => !entry.isMainOffice).map(
    (contact) => ({
      "@type": "ContactPoint",
      name: contact.name,
      contactType: contact.title,
      telephone: contact.phone ? formatUsPhoneE164(contact.phone) : "+1-570-992-1111",
      email: contact.email,
      areaServed: "US",
      availableLanguage: "English",
    })
  );

  const credentials = [
    {
      "@type": "EducationalOccupationalCredential",
      name: "AS9120B",
      credentialCategory: "Aerospace Quality Management System Certification",
      description:
        "Quality management requirements for aviation, space, and defense stockist distributors.",
      url: `${SITE_URL}/AS-Certificate-2026.pdf`,
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "ISO 9001:2015",
      credentialCategory: "Quality Management System Certification",
      description:
        "International quality management standard with strict vendor evaluation and lot traceability.",
      url: `${SITE_URL}/AS-Certificate-2026.pdf`,
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "GIDEP Member",
      credentialCategory: "Government-Industry Data Exchange Program Membership",
      description:
        "Active GIDEP participant supporting SAE AS5553 counterfeit parts prevention and reliability alerts.",
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "RoHS Compliant",
      credentialCategory: "Environmental Material Compliance",
      description:
        "Supplying RoHS-compliant electronic components, finishes, and compliance documentation.",
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "Woman-Owned Small Business",
      credentialCategory: "Small Business Classification",
      description:
        "Woman-owned small business founded in 1993 in Brodheadsville, Pennsylvania serving aerospace, defense, and commercial programs.",
    },
  ];

  const offerCatalog = {
    "@type": "OfferCatalog",
    "@id": OFFER_CATALOG_ID,
    name: "ECED Inc. Aerospace, Military & Commercial Electronic Components Catalog",
    url: `${SITE_URL}/#products`,
    itemListElement: [
      {
        "@type": "OfferCatalog",
        name: "Product Categories",
        numberOfItems: PRODUCT_CATEGORIES.length,
        itemListElement: PRODUCT_CATEGORIES.map((category) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Product",
            name: category.name,
            category: category.group,
            description: category.description,
          },
        })),
      },
      {
        "@type": "OfferCatalog",
        name: "Authorized & Key Manufacturers",
        numberOfItems: MANUFACTURERS.length,
        itemListElement: MANUFACTURERS.map((manufacturer) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Product",
            name: `${manufacturer.name} Electronic Components`,
            description: manufacturer.specialty,
            brand: {
              "@type": "Brand",
              name: manufacturer.name,
            },
          },
        })),
      },
      {
        "@type": "OfferCatalog",
        name: "Military Specifications (MIL-SPEC)",
        numberOfItems: allMilSpecs.length,
        itemListElement: allMilSpecs.map((spec) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Product",
            name: spec.code,
            category: spec.category,
            description: spec.summary,
          },
        })),
      },
      {
        "@type": "OfferCatalog",
        name: "Value-Added Services",
        numberOfItems: VALUE_ADDED_SERVICES.length,
        itemListElement: VALUE_ADDED_SERVICES.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.name,
            serviceType: service.shortLabel,
            description: service.description,
          },
        })),
      },
    ],
  };

  const faqEntries = [
    {
      question:
        "Is East Coast Electronics & Data (ECED Inc.) AS9120B and ISO 9001:2015 certified?",
      answer:
        "Yes. ECED Inc. maintains AS9120B and ISO 9001:2015 quality management system certification for aerospace, military, and commercial electronic component distribution. Buyers can view or download our official certificate directly at https://www.ecedinc.com/AS-Certificate-2026.pdf.",
    },
    {
      question:
        "Is ECED Inc. a Woman-Owned Small Business (WOSB), and where are you located?",
      answer:
        "Yes. East Coast Electronics & Data was founded in 1993 in Brodheadsville, PA (118 Switzgable Drive, Brodheadsville, PA 18322) as a Woman-Owned Small Business. With over 40 years of combined industry experience, ECED supports major aerospace and defense prime contractors including Boeing, ITT Industries, Northrop Grumman, Lockheed Martin, and L3Harris.",
    },
    {
      question:
        "What MIL-SPEC wire, cable, connectors, and electronic components does ECED Inc. distribute?",
      answer:
        "ECED Inc. stocks and distributes 21 product categories across 37 key manufacturers (including 3M, Amphenol, Glenair, ITT Cannon, Raychem (TE), Alpha Wire, Belden, Nexans, and Tyco Electronics) and 33 military specifications—including D38999, M39012, M39029, M24308, M26482, MS3102, and MS3470 connectors; M22759, M27500, BMS13, M81044, M16878, M5086, MIL-C-17/M17, M24643, MIL-C-915, and M25038 wire and cable; M23053 and M22129 sleeving; and M39003, M39006, and M39014 capacitors.",
    },
    {
      question:
        "How does ECED Inc. prevent counterfeit electronic parts and ensure traceability?",
      answer:
        "ECED Inc. is an active GIDEP Member and enforces a strict vendor evaluation and SAE AS5553 counterfeit prevention program (PO Quality Clause ECED10). Shipments include lot/date-code traceability (ECED5), company and manufacturer Certificates of Conformance when applicable (ECED8), DFAR compliance where applicable (ECED13), minimum 10-year quality record retention (ECED7), and accredited third-party test-house counterfeit detection, electrical testing, re-certification, and programming.",
    },
    {
      question:
        "What value-added supply chain services does ECED Inc. offer?",
      answer:
        "ECED Inc. offers six value-added aerospace fulfillment services: Cutting & Marking (cut-to-length wire, cable, and tubing with MIL-spec identification), JIT Delivery (bonded stock releases), Kanban replenishment programs, BOM-matched Kitting, precision wire and cable Respooling, and certified lab Testing.",
    },
    {
      question:
        "How can I submit a Request for Quote (RFQ) or multi-line Excel/CSV BOM?",
      answer:
        "Use the Request a Quote modal anywhere on www.ecedinc.com to submit single parts or bulk-import multi-line bills of materials by uploading an Excel (.xlsx, .xls) or .csv file or pasting directly from a spreadsheet. You can also contact our Brodheadsville, PA sales team directly at 570-992-1111 or joann@ecedinc.com.",
    },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness", "WholesaleStore"],
        "@id": ORGANIZATION_ID,
        name: COMPANY_INFO.name,
        legalName: COMPANY_INFO.legalName,
        alternateName: ["ECED", "ECED Inc.", "East Coast Electronics & Data"],
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}${COMPANY_INFO.logoPath}`,
        },
        image: `${SITE_URL}/images/hero-aerospace.jpg`,
        description: `${COMPANY_INFO.headline} ${COMPANY_INFO.subheadline} ${CERTIFICATIONS.map((c) => c.title).join(", ")}. Trusted by ${TRUSTED_CLIENTS.map((c) => c.name).join(", ")}.`,
        slogan: COMPANY_INFO.tagline,
        foundingDate: String(COMPANY_INFO.foundedYear),
        telephone: "+1-570-992-1111",
        email: COMPANY_INFO.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: COMPANY_INFO.address.street,
          addressLocality: COMPANY_INFO.address.city,
          addressRegion: COMPANY_INFO.address.state,
          postalCode: COMPANY_INFO.address.zip,
          addressCountry: "US",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 40.9223,
          longitude: -75.3949,
        },
        areaServed: [
          { "@type": "Country", name: "United States" },
          { "@type": "Place", name: "Worldwide" },
        ],
        contactPoint: contactPoints,
        hasCredential: credentials,
        knowsAbout,
        brand: MANUFACTURERS.map((manufacturer) => ({
          "@type": "Brand",
          name: manufacturer.name,
          description: manufacturer.specialty,
        })),
        hasOfferCatalog: offerCatalog,
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: "East Coast Electronics & Data (ECED Inc.)",
        alternateName: "ECED Inc.",
        description:
          "AS9120B / ISO 9001:2015 certified Woman-Owned Small Business distributor of military, aerospace, and commercial electronic components, connectors, wire, and cable since 1993.",
        publisher: {
          "@id": ORGANIZATION_ID,
        },
        inLanguage: "en-US",
      },
      {
        "@type": "WebPage",
        "@id": HOME_WEBPAGE_ID,
        url: `${SITE_URL}/`,
        name: "East Coast Electronics & Data (ECED Inc.) | AS9120B Military & Aerospace Electronic Components Distributor",
        description:
          "Woman-Owned Small Business serving aerospace, defense, and commercial programs since 1993 with AS9120B / ISO 9001:2015 certified electronic components, D38999 connectors, M22759/M27500/BMS13 wire & cable, and 37 key manufacturers.",
        isPartOf: {
          "@id": WEBSITE_ID,
        },
        about: {
          "@id": ORGANIZATION_ID,
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/hero-aerospace.jpg`,
        },
        inLanguage: "en-US",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": FAQ_ID,
        mainEntity: faqEntries.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}

export function buildLineCardJsonLd() {
  const lineCardUrl = `${SITE_URL}/line-card`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${lineCardUrl}#webpage`,
        url: lineCardUrl,
        name: "Official 1-Page Line Card | East Coast Electronics & Data (ECED Inc.)",
        description:
          "Printable 1-page aerospace, military, and commercial electronic components line card featuring 21 product categories, 37 manufacturers, 33 MIL-SPEC codes, and 6 value-added services from AS9120B / ISO 9001:2015 certified ECED Inc.",
        isPartOf: {
          "@id": WEBSITE_ID,
        },
        about: {
          "@id": ORGANIZATION_ID,
        },
        mainEntity: {
          "@id": OFFER_CATALOG_ID,
        },
        inLanguage: "en-US",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${lineCardUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Official Line Card",
            item: lineCardUrl,
          },
        ],
      },
    ],
  };
}
