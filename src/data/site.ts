export interface NavItem {
  label: string;
  href: string;
  cursorLabel?: string;
}

export const SITE_META = {
  title: "Vayuvya — Engineered for the sky",
  description:
    "Vayuvya — aerospace, propulsion and defence. Engineered for the sky, built for beyond.",
  canonical: "https://www.vayuvya.com/",
  companyName: "Vayuvya Raksha Systems Pvt. Ltd.",
  brandName: "Vayuvya Defence",
  location: "Bangalore, India",
  email: "info@vayuvya.com",
  careersEmail: "propulsion@vayuvya.com",
  phone: "+91 70195 61885",
  gstin: "29AALCV3236F1Z4",
  cin: "U30300KA2025PTC206743",
};

export const NAV_LINKS: NavItem[] = [
  { label: "Home", href: "/", cursorLabel: "Home" },
  { label: "About us", href: "/about/", cursorLabel: "About" },
  { label: "Products", href: "/products/", cursorLabel: "Products" },
  { label: "Newsroom", href: "/news/", cursorLabel: "News" },
  { label: "Gallery", href: "/gallery/", cursorLabel: "Gallery" },
  { label: "Career", href: "/careers/", cursorLabel: "Careers" },
  { label: "Enquiry", href: "/enquiry/", cursorLabel: "Quote" },
];

export const ENGINE_PARTS = [
  {
    index: "01",
    key: "starter",
    name: "Starter",
    description: "Electric starter motor spins the rotor shaft up to ignition speed.",
    cursorLabel: "01 · Starter",
  },
  {
    index: "02",
    key: "intake",
    name: "Intake Cowl",
    description: "Guides ambient air smoothly into the bellmouth compressor eye.",
    cursorLabel: "02 · Intake",
  },
  {
    index: "03",
    key: "compressor",
    name: "Compressor",
    description: "High-speed centrifugal impeller compresses incoming air to 3.8 : 1.",
    cursorLabel: "03 · Compressor",
  },
  {
    index: "04",
    key: "diffuser",
    name: "Diffuser",
    description: "Stator vanes slow supersonic airflow and convert velocity to pressure.",
    cursorLabel: "04 · Diffuser",
  },
  {
    index: "05",
    key: "casing",
    name: "Outer Casing",
    description: "Precision machined shrouds, mount band & harness contain internal pressure.",
    cursorLabel: "05 · Casing",
  },
  {
    index: "06",
    key: "combustor",
    name: "Combustor",
    description: "Atomized fuel, igniter & compressed air sustain continuous combustion.",
    cursorLabel: "06 · Combustor",
  },
  {
    index: "07",
    key: "turbine",
    name: "Turbine & NGV",
    description: "Nozzle guide vanes & axial rotor extract energy to drive the compressor.",
    cursorLabel: "07 · Turbine",
  },
  {
    index: "08",
    key: "nozzle",
    name: "Nozzle & Tailcone",
    description: "Converging exhaust duct accelerates hot gas into forward thrust.",
    cursorLabel: "08 · Nozzle",
  },
] as const;

export const HOME_KPIS = [
  {
    target: 88,
    unit: "%",
    label: "Indigenous technology",
    sub: "Minimal dependencies",
  },
  {
    target: 117000,
    unit: "rpm",
    label: "Maximum speed",
    sub: "250 N micro turbojet",
  },
  {
    target: 22.5,
    unit: "kgf",
    label: "MEASURED THRUST",
    sub: "Actual ground test performance",
  },
];

export const PROOF_ITEMS = [
  "Elevate 2026 winner",
  "Validated by the GTRE expert panel",
  "DRDO collaboration · M.A.L.E UAV",
  "Presented to the Director General of DRDO",
  "InSpace-validated satellite design",
  "Elevate 2025 finalist",
  "South Park Commons Demo Night finalist 2025",
  "Backed by Gonagoor Technologies",
];

export const FOOTER_COLUMNS = {
  quickLinks: [
    { label: "About us", href: "/about/" },
    { label: "Team", href: "/about/#team" },
    { label: "Products", href: "/products/" },
    { label: "Enquiry", href: "/enquiry/" },
    { label: "Newsroom", href: "/news/" },
    { label: "Gallery", href: "/gallery/" },
    { label: "Careers", href: "/careers/" },
    { label: "Contact us", href: "/contact/" },
  ],
  technology: [
    { label: "Micro jet engines", href: "/products/#propulsion" },
    { label: "Aerospace platforms", href: "/products/#aerospace" },
  ],
};
