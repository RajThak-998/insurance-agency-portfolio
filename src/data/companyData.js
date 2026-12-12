// Company Data & Operational Details for Autocratic Management Services Private Limited

export const COMPANY_INFO = {
  name: "Autocratic Management Services Private Limited",
  shortName: "Autocratic Management Services",
  brandAcronym: "AMSPL",
  cin: "U74999UP2018PTC110338",
  incorporationDate: "November 15, 2018",
  yearsInOperation: "7+",
  groupExperienceYears: "15+",
  sisterConcern: "ERE Management Services Private Limited (Est. 2010)",
  tagline: "Trusted Insurance Fact Finding, Claims Verification & Risk Management Across India",

  contact: {
    officialEmail: "autocratic.mspl@gmail.com",
    // TODO(client): confirm custom corporate domain email before rendering
    corporateEmail: "contact@autocraticmanagement.com",
    // TODO(client): replace placeholder helplinePhone with real number before rendering
    helplinePhone: "+91 94150 XXXXX",
    // TODO(client): replace placeholder deskPhone with real number before rendering
    deskPhone: "+91 522 XXXXXXX",
    workingHours: "Monday – Saturday: 9:30 AM – 7:00 PM (IST)",
    sundayStatus: "Emergency Response & Catastrophe Team On-Call",

    operationalOffice: {
      title: "Operational Corporate Office",
      addressLine1: "3rd Floor, B, 1/60, Sector-P, Sector K",
      addressLine2: "Aliganj, Lucknow, Uttar Pradesh",
      pincode: "226024",
      landmark: "Near Aliganj Main Market Hub"
    },
    registeredOffice: {
      title: "Registered Office Address",
      addressLine1: "MMIG-15, Sitapur Road Yojana",
      addressLine2: "Aliganj, Lucknow, Uttar Pradesh",
      pincode: "226021"
    }
  }
};

export const INSTITUTIONAL_PILLARS = [
  'Operations across India',
  '15+ years group heritage via ERE Management Services (Est. 2010)',
  'Vetted internal field investigators with zero sub-contracting',
  'Court-defensible dossiers aligned with Indian Evidence Act protocols',
];

export const ABOUT_GALLERY = [
  {
    src: '/images/ams-about-india-command.jpg',
    width: 1200,
    height: 896,
    label: 'National Command Desk',
    alt: 'Indian corporate claims analysts reviewing insurance dossiers in an executive glass boardroom',
  },
  {
    src: '/images/ams-about-field-precision.jpg',
    width: 1200,
    height: 896,
    label: 'On-Ground Verification',
    alt: 'Indian field surveyor inspecting commercial logistics inventory with digital tablet and camera',
  },
  {
    src: '/images/ams-about-legal-archive.jpg',
    width: 896,
    height: 1200,
    label: 'Evidentiary Precision',
    alt: 'Brushed bronze scales of justice and bound statutory legal volumes in a sunlit marble atrium',
  },
];

export const SERVICES = [
  {
    id: "motor-claims",
    title: "Motor Claims Fact Finding",
    tagline: "Own Damage (OD), Third Party (TP) & MACT Verification",
    iconName: "Car",
    image: "/images/ams-clean-motor.webp",
    width: 1200,
    height: 800,
    description: "In-depth forensic field scrutiny for private and commercial motor vehicle claims, designed to eliminate fabricated claims and protect insurer loss ratios.",
    deliverables: [
      "Motor Own Damage (OD) accident scene reconstruction",
      "Third Party (TP) liability legitimacy & vehicle mismatch check",
      "Motor Accident Claims Tribunal (MACT) court case evidentiary defense",
      "Garage estimate audits, parts replacement verification & salvage tracking",
      "Driver license & commercial permit verification with RTO records"
    ],
    highlight: "Average Turnaround: 24 - 48 Hours"
  },
  {
    id: "non-motor",
    title: "Non-Motor & Commercial Surveys",
    tagline: "Fire, Burglary, Engineering & Marine Cargo",
    iconName: "Building2",
    image: "/images/ams-clean-commercial.webp",
    width: 1200,
    height: 800,
    description: "Comprehensive physical risk assessment and loss verification for corporate, commercial establishments, warehouses, and manufacturing plants.",
    deliverables: [
      "Commercial fire, water damage, and storm physical site inspection",
      "Inventory & stock register audits vs. claimed stock discrepancies",
      "Factory & plant machinery breakdown assessment",
      "Pre-insurance risk inspection and loss mitigation advisory",
      "Documentary corroboration with books of accounts and GST filings"
    ],
    highlight: "Rigorous Technical & Financial Audits"
  },
  {
    id: "health-livestock",
    title: "Health & Livestock Verification",
    tagline: "Hospital Audits, Mediclaim Scrutiny & Cattle Ear-Tag Checks",
    iconName: "HeartHandshake",
    image: "/images/ams-clean-health.webp",
    width: 1200,
    height: 800,
    description: "High-precision verification for health insurance reimbursements, cashless fraud checks, and rural livestock insurance schemes.",
    deliverables: [
      "Hospital indoor patient (IPD) register physical verification",
      "Treating doctor interview & pathology lab cross-verification",
      "Fake hospitalization & inflated pharmacy billing unmasking",
      "Livestock ear-tag physical audit, veterinary officer verification",
      "Post-mortem report scrutiny and rural farmer community social audits"
    ],
    highlight: "Sub-48h Hospital & Rural Field Triage"
  },
  {
    id: "field-coordination",
    title: "Vendor & Field Team Coordination",
    tagline: "National Command Center & Chain-of-Custody Dossiers",
    iconName: "Network",
    image: "/images/ams-slide-command.webp",
    width: 1376,
    height: 768,
    description: "Coordinated field orchestration connecting centralized operational management in Lucknow with grassroots field teams across India.",
    deliverables: [
      "Centralized triage desk in Aliganj, Lucknow with dedicated claim coordinators",
      "Network of 120+ vetted field investigators covering rural & urban India",
      "Geo-tagged, time-stamped digital photographic & video evidence collection",
      "Strict compliance with Insurer Standard Operating Procedures (SOPs)",
      "Standardized court-admissible Fact Finding dossiers ready for underwriting"
    ],
    highlight: "Operations Across India"
  }
];

export const UP_REGIONS = [
  {
    name: "Central UP (HQ Hub)",
    hub: "Lucknow & Kanpur",
    districts: ["Lucknow", "Kanpur Nagar", "Kanpur Dehat", "Sitapur", "Unnao", "Raebareli", "Hardoi", "Lakhimpur Kheri", "Barabanki"],
    tat: "12 - 24 Hours",
    officers: "30+ Field Executives"
  },
  {
    name: "Western UP",
    hub: "Noida, Meerut & Agra",
    districts: ["Meerut", "Agra", "Gautam Buddha Nagar (Noida)", "Ghaziabad", "Aligarh", "Mathura", "Bareilly", "Moradabad", "Saharanpur", "Muzaffarnagar", "Bulandshahr"],
    tat: "24 - 36 Hours",
    officers: "28+ Field Executives"
  },
  {
    name: "Eastern UP",
    hub: "Varanasi & Gorakhpur",
    districts: ["Varanasi", "Gorakhpur", "Prayagraj", "Ayodhya", "Basti", "Mirzapur", "Azamgarh", "Jaunpur", "Ghazipur", "Deoria", "Ballia"],
    tat: "24 - 48 Hours",
    officers: "26+ Field Executives"
  },
  {
    name: "Bundelkhand & Southern UP",
    hub: "Jhansi & Banda",
    districts: ["Jhansi", "Lalitpur", "Jalaun", "Hamirpur", "Banda", "Mahoba", "Chitrakoot"],
    tat: "24 - 48 Hours",
    officers: "16+ Field Executives"
  }
];

const GEO_NAME_ALIASES = {
  "rae bareli": "raebareli",
  "shrawasti": "shravasti",
};

export function normalizeGeoName(name = "") {
  const cleaned = String(name)
    .toLowerCase()
    .replace(/\([^)]*\)/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return GEO_NAME_ALIASES[cleaned] || cleaned;
}

const DISTRICT_HUB_LOOKUP = (() => {
  const map = new Map();
  UP_REGIONS.forEach((region) => {
    region.districts.forEach((rawDistrict) => {
      map.set(normalizeGeoName(rawDistrict), region);
    });
  });
  return map;
})();

export function getDistrictCoverageDetails(districtName) {
  const key = normalizeGeoName(districtName);
  const region = DISTRICT_HUB_LOOKUP.get(key);
  const isHeadquarters = key === "lucknow";

  if (region) {
    return {
      district: districtName,
      isConfirmedOperational: true,
      isHeadquarters,
      statusLabel: isHeadquarters ? "Operational Headquarters & Hub" : "Confirmed Regional Hub Coverage",
      regionName: region.name,
      hub: region.hub,
      tat: region.tat,
      officers: region.officers,
      note: isHeadquarters
        ? `Central command coordinated from ${COMPANY_INFO.contact.operationalOffice.addressLine2} (${COMPANY_INFO.contact.operationalOffice.pincode}).`
        : `Dispatched and monitored through the ${region.name} hub (${region.hub}).`,
    };
  }

  return {
    district: districtName,
    isConfirmedOperational: false,
    isHeadquarters: false,
    statusLabel: "Coverage Confirmation on Request",
    regionName: null,
    hub: null,
    tat: null,
    officers: null,
    note: "Verified regional hub assignment is not pre-listed for this district. Coordinate directly with our Lucknow desk to confirm mandate availability and deployment timelines.",
  };
}

export function getStateCoverageDetails(stateName, isHindiRegion) {
  const key = normalizeGeoName(stateName);
  if (key === "uttar pradesh") {
    return {
      state: stateName,
      isOperationalConfirmed: true,
      isHindiRegion: true,
      classification: "Operational Headquarters & Regional Hub Network",
      statusLabel: "Confirmed Operational Presence",
      headquarters: `${COMPANY_INFO.contact.operationalOffice.addressLine2} (${COMPANY_INFO.contact.operationalOffice.pincode})`,
      hubsCount: UP_REGIONS.length,
      summary: "Primary operational command center in Aliganj, Lucknow coordinating four regional verification hubs across Central, Western, Eastern, and Bundelkhand divisions.",
      note: "Explore the dedicated Uttar Pradesh district map below to inspect district-level regional hubs and turnaround times.",
    };
  }

  if (isHindiRegion) {
    return {
      state: stateName,
      isOperationalConfirmed: false,
      isHindiRegion: true,
      classification: "Hindi-Speaking Linguistic Region",
      statusLabel: "Regional Coordination Available on Inquiry",
      headquarters: null,
      hubsCount: null,
      summary: "Major Hindi-speaking state or union territory aligned with our core documentation and field communication capabilities.",
      note: "Highlighting reflects major Hindi usage across India and does not imply an autonomous local branch office. Inter-state mandates are reviewed directly via our central desk.",
    };
  }

  return {
    state: stateName,
    isOperationalConfirmed: false,
    isHindiRegion: false,
    classification: "Indian State / Union Territory",
    statusLabel: "Central Desk Inquiry",
    headquarters: null,
    hubsCount: null,
    summary: "State or union territory outside the core Hindi linguistic belt.",
    note: "Please reach out to our Lucknow corporate operations desk to confirm case feasibility and regional coordination.",
  };
}

export const UP_DISTRICTS = [
  "Agra", "Aligarh", "Ambedkar Nagar", "Amethi", "Amroha", "Auraiya", "Ayodhya", "Azamgarh", "Baghpat", "Bahraich",
  "Ballia", "Balrampur", "Banda", "Barabanki", "Bareilly", "Basti", "Bhadohi", "Bijnor", "Budaun", "Bulandshahr",
  "Chandauli", "Chitrakoot", "Deoria", "Etah", "Etawah", "Farrukhabad", "Fatehpur", "Firozabad", "Gautam Buddha Nagar",
  "Ghaziabad", "Ghazipur", "Gonda", "Gorakhpur", "Hamirpur", "Hapur", "Hardoi", "Hathras", "Jalaun", "Jaunpur",
  "Jhansi", "Kannauj", "Kanpur Dehat", "Kanpur Nagar", "Kasganj", "Kaushambi", "Kushinagar", "Lakhimpur Kheri",
  "Lalitpur", "Lucknow", "Maharajganj", "Mahoba", "Mainpuri", "Mathura", "Mau", "Meerut", "Mirzapur", "Moradabad",
  "Muzaffarnagar", "Pilibhit", "Pratapgarh", "Prayagraj", "Raebareli", "Rampur", "Saharanpur", "Sambhal", "Sant Kabir Nagar",
  "Shahjahanpur", "Shamli", "Shravasti", "Siddharthnagar", "Sitapur", "Sonbhadra", "Sultanpur", "Unnao", "Varanasi"
];

export const KEY_METRICS = [
  { value: "7+", label: "Years of Incorporation", sub: "Since November 2018" },
  { value: "15+", label: "Years Group Heritage", sub: "ERE Group Roots (2010)" },
  { value: "24-48h", label: "Rapid Field Response", sub: "Fastest Ground TAT" },
  { value: "100%", label: "Court Defensible", sub: "Strict Chain-of-Custody" }
];

export const FACT_FINDING_PROCESS = [
  {
    step: "01",
    iconName: "Clock",
    title: "Case Intake & Priority Triage",
    desc: "Receipt of Fact Finding mandate from insurer portal or email. Immediate cross-check against historical fraud databases and local district assignment within 2-4 hours.",
    time: "0 - 4 Hours"
  },
  {
    step: "02",
    iconName: "ShieldAlert",
    title: "Boots-on-the-Ground Field Audit",
    desc: "Deployment of local district field investigators for scene recreation, vehicle/hospital/property inspection, high-resolution geo-tagged photo capture, and physical party contact.",
    time: "24 Hours"
  },
  {
    step: "03",
    iconName: "FileCheck2",
    title: "Forensic & Institutional Corroboration",
    desc: "Verification with official records: police stations (FIR/NCR/FR check), RTO permits, medical hospital indoor registries, municipal records, and key telemetry tests.",
    time: "36 Hours"
  },
  {
    step: "04",
    iconName: "ShieldCheck",
    title: "Multi-Tier Quality & Legal Review",
    desc: "Scrutiny by senior claims analysts in Lucknow HQ. Verifying consistency, establishing undeniable evidentiary chain-of-custody, and formulating definitive recommendations.",
    time: "48 Hours"
  },
  {
    step: "05",
    iconName: "FileCheck2",
    title: "Defensible Dossier Submission",
    desc: "Delivery of standardized, audit-ready Fact Finding dossier formatted strictly according to corporate insurer guidelines, directly uploaded to client portal or emailed securely.",
    time: "Final Deliverable"
  }
];

export const SAMPLE_CASE_STUDIES = [
  {
    category: "Motor OD Claim",
    title: "Staged Highway Collision Detected",
    district: "Sitapur – Lucknow Highway",
    thumbImage: "/images/ams-clean-motor.webp",
    thumbWidth: 1200,
    thumbHeight: 800,
    featureImage: "/images/ams-slide-motor.webp",
    featureWidth: 1376,
    featureHeight: 768,
    situation: "High-value luxury SUV reported sudden rollover after stray cattle encounter, claiming ₹14.8 Lakh total loss.",
    findings: "Physical road scrutiny showed no skid marks; roadside shop CCTV revealed previous tow-truck unloading. Duplicate key forensic audit indicated engine shut down miles away.",
    result: "Repudiation supported with full video evidence; 100% claim liability saved for insurer."
  },
  {
    category: "Health & Hospital Audit",
    title: "Ghost Hospitalization & Inflated ICU Billing",
    district: "Gorakhpur",
    thumbImage: "/images/ams-clean-health.webp",
    thumbWidth: 1200,
    thumbHeight: 800,
    featureImage: "/images/ams-slide-hospital.webp",
    featureWidth: 1376,
    featureHeight: 768,
    situation: "Multiple reimbursement claims totaling ₹6.2 Lakh from a private nursing home for identical dengue treatments.",
    findings: "Surprise hospital audit revealed only 6 operational beds while records showed 18 admissions. Nursing shift logs and doctor prescription registers had identical handwriting and dates.",
    result: "Nursing home delisted by insurer panel and entire fraudulent claim portfolio withdrawn."
  }
];

export const NAV_LINKS = [
  { id: "home", label: "Home", href: "#" },
  { id: "about", label: "About", href: "#about" },
  {
    id: "services",
    label: "Services",
    href: "#services",
    children: [
      { id: "motor-claims", label: "Motor Claims Fact Finding", href: "#/vertical/motor-claims" },
      { id: "non-motor", label: "Non-Motor & Commercial Surveys", href: "#/vertical/non-motor" },
      { id: "health-livestock", label: "Health & Livestock Verification", href: "#/vertical/health-livestock" },
      { id: "field-coordination", label: "Vendor & Field Team Coordination", href: "#/vertical/field-coordination" },
    ],
  },
  { id: "coverage", label: "Coverage", href: "#coverage" },
  { id: "track-record", label: "Track Record", href: "#track-record" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const FOOTER_SERVICES = [
  { label: "Motor Claims Fact Finding", href: "#services" },
  { label: "Non-Motor & Commercial Surveys", href: "#services" },
  { label: "Health & Livestock Verification", href: "#services" },
  { label: "Vendor & Field Coordination", href: "#services" },
];

export const FOOTER_LINKS = [
  { label: "Home", href: "#" },
  { label: "Fact Finding Verticals", href: "#services" },
  { label: "Coverage & Districts", href: "#coverage" },
  { label: "Proven Track Record", href: "#track-record" },
  { label: "Operations Desk", href: "#contact" },
];

export const HERO_SLIDES = [
  {
    id: "motor-forensics",
    image: "/images/ams-slide-motor.webp",
    width: 1376,
    height: 768,
    kicker: "Insurance Fact Finding & Forensic Reconstruction",
    title: "Comprehensive Claims Forensics & Risk Mitigation",
    subtitle:
      "Protecting insurer loss ratios with dedicated on-ground field verification and evidentiary reconstruction.",
  },
  {
    id: "hospital-audit",
    image: "/images/ams-slide-hospital.webp",
    width: 1376,
    height: 768,
    kicker: "Health Insurance & Mediclaim Fraud Scrutiny",
    title: "Hospital IPD Scrutiny & Phantom Billing Audits",
    subtitle:
      "Inpatient register audits, bedside patient verification, and treating doctor cross-examination.",
  },
  {
    id: "commercial-property",
    image: "/images/ams-slide-commercial.webp",
    width: 1376,
    height: 768,
    kicker: "Commercial Property & Arson Fact Finding",
    title: "Commercial Asset, Fire & Stock Loss Surveys",
    subtitle:
      "High-quantum warehouse stock reconciliation, industrial loss analysis, and physical inventory audits.",
  },
  {
    id: "command-hub",
    image: "/images/ams-slide-command.webp",
    width: 1376,
    height: 768,
    kicker: "Operational Command & Field Network",
    title: "Ground-Truth Claims Intelligence & Scaled Reach",
    subtitle:
      "Centralized operations command coordinating vetted on-ground investigators with zero sub-contracting.",
  },
];

export const HERO_METRICS = [
  {
    id: "investigators",
    iconName: "Users",
    number: "120+",
    label: "Vetted Investigators",
    sub: "Dedicated On-Ground Network",
  },
  {
    id: "tat",
    iconName: "Clock",
    number: "24–48h",
    label: "Rapid Turnaround",
    sub: "Sub-24h Priority Scene Response",
  },
  {
    id: "heritage",
    iconName: "ShieldCheck",
    number: "15+",
    label: "Years Experience",
    sub: "Group Leadership Roots (ERE 2010)",
  },
];

export const PARTNER_INSURERS = [
  { id: 'icici-lombard', name: 'ICICI Lombard General Insurance' },
  { id: 'acko', name: 'Acko General Insurance' },
  { id: 'magma-hdi', name: 'Magma HDI General Insurance' },
  { id: 'reliance-general', name: 'Reliance General Insurance' },
  { id: 'tata-aig', name: 'TATA AIG General Insurance' },
  { id: 'universal-sompo', name: 'Universal Sompo General Insurance' },
];
// TODO(client): confirm exact legal display names before launch.
