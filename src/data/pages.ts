export interface TeamMember {
  name: string;
  role: string;
  linkedin?: string;
  photo: string;
  initials: string;
  focus: string;
}

export const ABOUT_DATA = {
  heroTitle: "About Vayuvya Defence",
  heroLead:
    "Pioneering indigenous aerospace and propulsion technologies for India’s defence ecosystem.",
  whoWeAreHeading: "Who we are.",
  whoWeAreCopy: [
    "Vayuvya Defence is a private defence technology company focused on the indigenous development of cutting-edge aerospace and propulsion solutions.",
    "Our company was founded with the vision of making India self-reliant in critical defence technologies. We specialize in designing and manufacturing high-performance micro jet engines, satellite propulsion systems, and autonomous aerial platforms.",
  ],
  mission: {
    label: "Our mission",
    text: "To provide reliable, innovative, and high-performance aerospace and propulsion solutions that support India’s defence and space ecosystems.",
  },
  vision: {
    label: "Our vision",
    text: "To be India’s leading innovator in aerospace and propulsion technologies for defence.",
  },
  coreValues: [
    {
      title: "Innovation with Purpose",
      description:
        "Developing cutting-edge technology that serves our nation’s strategic objectives.",
    },
    {
      title: "Excellence in Engineering",
      description:
        "Maintaining the highest standards in design, manufacturing, and testing.",
    },
    {
      title: "Strategic National Commitment",
      description:
        "Supporting India’s vision of self-reliance in critical defence technologies.",
    },
    {
      title: "Integrity and Collaboration",
      description:
        "Building trusted partnerships with stakeholders across the aerospace ecosystem.",
    },
  ],
  strategicAlignment: {
    lead: "Our work aligns with key national defence objectives and institutions such as DRDO, ISRO, and GTRE.",
    marks: [
      { code: "DRDO", label: "DRDO partnership" },
      { code: "ISRO", label: "ISRO collaboration" },
      { code: "GTRE", label: "GTRE alignment" },
    ],
  },
  teamIntro:
    "Engineers, builders, and visionaries driving indigenous aerospace innovation.",
  leadership: [
    {
      name: "Dhanush D B",
      role: "Co-Founder & Leadership",
      linkedin: "https://www.linkedin.com/in/dhanush-d-b-434485152/",
      photo: "/images/team/dhanush.webp",
      initials: "DB",
      focus: "Propulsion architecture, strategic operations, and indigenous defence programs.",
    },
    {
      name: "Raghavendra",
      role: "Co-Founder & Leadership",
      linkedin: "https://www.linkedin.com/in/raghavendra-g-link/",
      photo: "/images/team/raghavendra.webp",
      initials: "RG",
      focus: "Aerothermal systems, manufacturing scale-up, and flight test engineering.",
    },
    {
      name: "Prashanth Raghu",
      role: "Co-Founder & Leadership",
      linkedin: "https://www.linkedin.com/in/prashanthraghu/",
      photo: "/images/team/prashanth.webp",
      initials: "PR",
      focus:
        "Contributed early-stage first-principle mathematical modelling (2013–2023) for small-scale propulsion architectures and leads Vayuvya Defence’s long-term propulsion strategy.",
    },
  ] satisfies TeamMember[],
  advisors: [
    {
      name: "Santosh Kumar Sinha",
      role: "Key Investor & Advisor",
      photo: "/images/team/santosh.webp",
      initials: "SS",
      focus: "Turbomachinery systems integration, propulsion test rig validation, and strategic backing.",
    },
    {
      name: "Deepak Prasad",
      role: "Key Investor & Advisor",
      photo: "/images/team/deepak.webp",
      initials: "DP",
      focus: "Embedded avionics, FADEC engine control, UAV systems engineering, and investment advisory.",
    },
    {
      name: "Pruthviraj",
      role: "Strategic Advisor",
      linkedin: "https://www.linkedin.com/in/dr-pruthviraj-u/",
      photo: "/images/team/pruthviraj.webp",
      initials: "PR",
      focus: "Defence ecosystem strategy, institutional partnerships, and scale-up.",
    },
    {
      name: "Ramesh Kumar",
      role: "Technical Advisor",
      photo: "/images/team/ramesh.webp",
      initials: "RK",
      focus: "Gas turbine design review, materials endurance, and validation protocols.",
    },
    {
      name: "Dr. Allamaprabhu",
      role: "Aerospace Advisor",
      linkedin: "https://www.linkedin.com/in/allamaprabhu-yaravintelimath/",
      photo: "/images/team/allamaprabhu.webp",
      initials: "DA",
      focus: "High-speed aerodynamics, propulsion integration, and research collaboration.",
    },
    {
      name: "Nirmalya Dasgupta",
      role: "Aviation Advisor",
      linkedin: "https://www.linkedin.com/in/group-captain-nirmalya-dasgupta-477a621b9/",
      photo: "/images/team/nirmalya.webp",
      initials: "ND",
      focus: "Flight airworthiness, operational mission profiles, and aerospace standards.",
    },
  ] satisfies TeamMember[],
};

export interface NewsArticle {
  slug: string;
  date: string;
  shortDate: string;
  monthGroup: string;
  publication: string;
  title: string;
  summary: string;
  clipImage: string;
  externalUrl?: string;
  isCover?: boolean;
  body: string[];
}

export const NEWS_DATA = {
  counters: [
    { label: "Stories", value: "08" },
    { label: "Publications", value: "04" },
    { label: "In the press since", value: "Dec 2025" },
  ],
  publications: [
    "All publications",
    "Indian Defence Research Wing",
    "Indian Defence News",
    "Zee Bharat",
    "News Danka",
  ],
  articles: [
    {
      slug: "idrw-vayu-500n-3d",
      date: "29 March 2026",
      shortDate: "29 Mar 2026",
      monthGroup: "March 2026",
      publication: "Indian Defence Research Wing",
      title:
        "Vayuvya Defence Unveils 3D-Printed Vayu-500N Micro Jet Engine – Major Milestone in Indigenous UAV Propulsion",
      summary:
        "Unveiling of the additive-manufactured 500 N class micro turbojet marking a major step in domestic UAV propulsion self-reliance.",
      clipImage: "/images/news/idrw-vayu-500n-3d.webp",
      externalUrl:
        "https://idrw.org/vayuvya-defence-unveils-3d-printed-vayu-500n-micro-jet-engine-major-milestone-in-indigenous-uav-propulsion/",
      isCover: true,
      body: [
        "Vayuvya Defence unveiled the 3D-printed Vayu-500N micro jet engine, demonstrating rapid additive manufacturing capabilities for high-temperature aerospace propulsion assemblies.",
        "Engineered entirely in India without foreign dependencies, the Vayu-500N architecture shortens lead times from design iteration to hot-fire test stand validation while delivering high thrust-to-weight density for next-generation tactical UAVs.",
      ],
    },
    {
      slug: "idn-spacerolls",
      date: "10 March 2026",
      shortDate: "10 Mar 2026",
      monthGroup: "March 2026",
      publication: "Indian Defence News",
      title:
        "India’s Aerospace Ambition Takes Flight: Spacerolls and Vayuvya Forge Jet Engine Alliance",
      summary:
        "Strategic manufacturing and propulsion development alliance combining precision aerospace fabrication with indigenous micro-turbojet architecture.",
      clipImage: "/images/news/idn-spacerolls.webp",
      externalUrl:
        "https://www.indiandefensenews.in/2026/03/indias-aerospace-ambition-takes-flight.html",
      body: [
        "SpaceRolls and Vayuvya Defence announced a strategic alliance to accelerate the development and production scaling of indigenous micro jet engines for Indian unmanned aerial systems.",
      ],
    },
    {
      slug: "newsdanka-spacerolls",
      date: "10 March 2026",
      shortDate: "10 Mar 2026",
      monthGroup: "March 2026",
      publication: "News Danka",
      title:
        "Strategic Partnership between SpaceRolls and Vayu Defence for Indigenous Jet Engine Development",
      summary:
        "Joint engineering roadmap focused on precision components, qualification testing, and domestic supply-chain resilience.",
      clipImage: "/images/news/newsdanka-spacerolls.webp",
      body: [
        "The SpaceRolls–Vayuvya partnership establishes shared engineering and supply-chain infrastructure aimed at fulfilling emerging Indian defence UAV propulsion requirements.",
      ],
    },
    {
      slug: "idrw-vayu-500-ready",
      date: "28 February 2026",
      shortDate: "28 Feb 2026",
      monthGroup: "February 2026",
      publication: "Indian Defence Research Wing",
      title:
        "Vayuvya Defense Announces Vayu-500 Engine Series Ready for UAV Integration from Mid-April",
      summary:
        "Following endurance test runs, Vayuvya confirmed integration readiness for domestic airframe OEMs beginning mid-April.",
      clipImage: "/images/news/idrw-vayu-500-ready.webp",
      externalUrl:
        "https://idrw.org/vayuvya-defense-announces-vayu-500-engine-series-ready-for-uav-integration-from-mid-april/",
      body: [
        "Vayuvya Defence confirmed that the Vayu-500 engine series completed key ground validation milestones and is ready for UAV airframe integration starting mid-April.",
      ],
    },
    {
      slug: "zee-vayu-500",
      date: "28 February 2026",
      shortDate: "28 Feb 2026",
      monthGroup: "February 2026",
      publication: "Zee Bharat",
      title:
        "Foreign engines are set to be retired! India’s Vayu-500 is ready, powered by a 58,000 RPM engine",
      summary:
        "National television feature highlighting how indigenous micro-turbojet propulsion reduces reliance on imported UAV engines.",
      clipImage: "/images/news/zee-vayu-500.webp",
      body: [
        "Zee Bharat profiled Vayuvya Defence’s indigenous propulsion breakthrough, spotlighting the domestic engineering team replacing imported micro-turbine powerplants.",
      ],
    },
    {
      slug: "idn-vayu-500-cleared",
      date: "27 February 2026",
      shortDate: "27 Feb 2026",
      monthGroup: "February 2026",
      publication: "Indian Defence News",
      title:
        "Vayuvya Defence’s Vayu-500 Engines Cleared for UAV Integration, Deliveries from Mid-April",
      summary:
        "Clearance for integration trials with unmanned platforms marks commercial readiness for the Vayu series.",
      clipImage: "/images/news/idn-vayu-500-cleared.webp",
      externalUrl:
        "https://www.indiandefensenews.in/2026/02/vayuvya-defences-vayu-500-engines.html",
      body: [
        "Cleared for UAV platform integration, Vayuvya Defence prepared initial production deliveries of its micro turbojet line for domestic tactical UAV integrators.",
      ],
    },
    {
      slug: "zee-trj-m1",
      date: "19 December 2025",
      shortDate: "19 Dec 2025",
      monthGroup: "December 2025",
      publication: "Zee Bharat",
      title:
        "A new breakthrough in the engine world: startup introduces compact TRJ-M1, assembles in 2 minutes",
      summary:
        "Coverage of the modular TRJ-M1 micro turbojet engineered for rapid field assembly and maintenance.",
      clipImage: "/images/news/zee-trj-m1.webp",
      body: [
        "Featuring a 17-part modular architecture, the compact TRJ-M1 demonstrated rapid assembly and teardown for field-serviceable propulsion.",
      ],
    },
    {
      slug: "idrw-trj-m1",
      date: "14 December 2025",
      shortDate: "14 Dec 2025",
      monthGroup: "December 2025",
      publication: "Indian Defence Research Wing",
      title:
        "Vayuvya Defence Unveils TRJ-M1: India’s Indigenous Micro Turbojet Engine",
      summary:
        "Debut coverage of India’s private-sector micro turbojet propulsion program following GTRE technical validation.",
      clipImage: "/images/news/idrw-trj-m1.webp",
      externalUrl:
        "https://idrw.org/vayuvya-defence-unveils-trj-m1-indias-indigenous-micro-turbojet-engine/",
      body: [
        "Vayuvya Defence unveiled the TRJ-M1 indigenous micro turbojet, marking a milestone for private-sector defence propulsion in India.",
      ],
    },
  ] satisfies NewsArticle[],
  milestones: [
    "Elevate 2026 winner (Government of Karnataka grant programme)",
    "DPIIT Recognised Defence Startup",
    "Product launch at Bengaluru Tech Summit 2025",
    "Historic validation of India’s first private jet engine (GTRE expert panel)",
    "Presentation to the Director General of DRDO",
    "First engine assembly",
    "DRDO collaboration in progress for M.A.L.E UAV",
    "Tight GTRE collaboration for engine requirements of Indian Defence",
    "Indigenous jet engine debut at South Park Commons",
    "South Park Commons Demo Night finalists 2025",
    "Elevate 2025 finalist",
    "InSpace-validated design of satellites",
    "340 °C on off-the-shelf aluminium",
    "R&D and pre-seed funding by Gonagoor Technologies",
    "Startup India and Startup Karnataka",
  ],
};

export type GalleryCategory =
  | "All photographs"
  | "Engine & workshop"
  | "Exhibitions"
  | "Stage & talks"
  | "Team & campus";

export interface GalleryPhoto {
  id: number;
  src: string;
  caption: string;
  category: Exclude<GalleryCategory, "All photographs">;
  tag: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All photographs",
  "Engine & workshop",
  "Exhibitions",
  "Stage & talks",
  "Team & campus",
];

const GALLERY_RAW: Array<{
  file: string;
  caption: string;
  category: Exclude<GalleryCategory, "All photographs">;
  tag: string;
}> = [
  { file: "01.webp", caption: "The Vayuvya team outside the Multi Ruby building", category: "Team & campus", tag: "BENGALURU · HQ" },
  { file: "06.webp", caption: "The team with guests at an event", category: "Team & campus", tag: "DEFENCE FORUM" },
  { file: "07.webp", caption: "A panel discussion on stage", category: "Stage & talks", tag: "KEYNOTE PANEL" },
  { file: "08.webp", caption: "An engineer with a bladed rotor assembly in the workshop", category: "Engine & workshop", tag: "ROTOR ASSEMBLY" },
  { file: "09.webp", caption: "A bladed rotor assembly held up in the workshop", category: "Engine & workshop", tag: "IMPELLER STAGE" },
  { file: "10.webp", caption: "Machined aluminium engine parts on the workbench", category: "Engine & workshop", tag: "CNC MACHINING" },
  { file: "11.webp", caption: "The team with guests outside a campus building", category: "Team & campus", tag: "CAMPUS VISIT" },
  { file: "12.webp", caption: "Visitors around the engine at an exhibition stall", category: "Exhibitions", tag: "EXPO FLOOR" },
  { file: "13.webp", caption: "Visitors inspecting hardware at an exhibition", category: "Exhibitions", tag: "HARDWARE DEMO" },
  { file: "14.webp", caption: "An engineer showing hardware at an exhibition", category: "Exhibitions", tag: "VAYU DISPLAY" },
  { file: "15.webp", caption: "An engine demonstration at an exhibition", category: "Exhibitions", tag: "PROPULSION BOOTH" },
  { file: "16.webp", caption: "A presentation to an audience in a studio space", category: "Stage & talks", tag: "DEMO NIGHT" },
  { file: "17.webp", caption: "Presenting the engine to an audience", category: "Stage & talks", tag: "LIVE BRIEFING" },
  { file: "18.webp", caption: "Product launch at Bengaluru Tech Summit 2025", category: "Stage & talks", tag: "BTS 2025" },
  { file: "19.webp", caption: "The Vayuvya stall at an exhibition", category: "Exhibitions", tag: "PAVILION" },
  { file: "20.webp", caption: "Visitors at the Vayuvya exhibition stall", category: "Exhibitions", tag: "INDUSTRY MEET" },
  { file: "21.webp", caption: "The team with the Vayuvya display at an exhibition", category: "Exhibitions", tag: "EXHIBITION TEAM" },
  { file: "22.webp", caption: "The Vayuvya team outside the Multi Ruby building", category: "Team & campus", tag: "TEAM PORTRAIT" },
  { file: "23.webp", caption: "Team members with guests", category: "Team & campus", tag: "PARTNER VISIT" },
  { file: "24.webp", caption: "Team members beside an event banner", category: "Exhibitions", tag: "SUMMIT STAGE" },
  { file: "25.webp", caption: "Team members with a guest", category: "Team & campus", tag: "DELEGATION" },
  { file: "26.webp", caption: "A panel on space startups in India", category: "Stage & talks", tag: "SPACE TECH" },
  { file: "27.webp", caption: "The team at an event", category: "Team & campus", tag: "AEROSPACE MEET" },
  { file: "28.webp", caption: "The team at an exhibition hall", category: "Exhibitions", tag: "DEFENCE EXPO" },
  { file: "29.webp", caption: "A group photo with students", category: "Team & campus", tag: "STEM OUTREACH" },
  { file: "30.webp", caption: "A group photo with students outdoors", category: "Team & campus", tag: "UNIVERSITY" },
  { file: "31.webp", caption: "Team members with an engine at an event", category: "Engine & workshop", tag: "FIELD RIG" },
  { file: "32.webp", caption: "A team member at Startup Mahakumbh", category: "Exhibitions", tag: "MAHAKUMBH" },
  { file: "33.webp", caption: "Students with a drone", category: "Team & campus", tag: "UAV TESTBED" },
  { file: "34.webp", caption: "A group seated on campus steps", category: "Team & campus", tag: "CAMPUS STEPS" },
  { file: "35.webp", caption: "The team at an exhibition", category: "Exhibitions", tag: "SHOWCASE" },
  { file: "36.webp", caption: "A group on stage at a conference", category: "Stage & talks", tag: "CONFERENCE" },
  { file: "37.webp", caption: "The Vayuvya 500N micro jet engine on display", category: "Engine & workshop", tag: "VAYU 500N" },
  { file: "38.webp", caption: "The team receiving an award", category: "Stage & talks", tag: "ELEVATE WINNER" },
  { file: "39.webp", caption: "The team at an outdoor stall", category: "Exhibitions", tag: "OUTDOOR DEMO" },
  { file: "40.webp", caption: "Visitors at an outdoor stall", category: "Exhibitions", tag: "PUBLIC EXPO" },
  { file: "41.webp", caption: "A group photo with guests", category: "Team & campus", tag: "STAKEHOLDERS" },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = GALLERY_RAW.map((item, idx) => ({
  id: idx + 1,
  src: `/images/gallery/${item.file}`,
  caption: item.caption,
  category: item.category,
  tag: item.tag,
}));

export const CAREERS_DATA = {
  heroTitle: "Join the defence tech revolution.",
  heroLead:
    "At Vayuvya Defence, we’re not just building engines — we’re building the future of Indian aerospace technology.",
  workWithUs: [
    "Join us in creating cutting-edge propulsion systems that serve our nation and push the boundaries of what’s possible.",
    "Be part of a team that’s making India self-reliant in critical defence technologies.",
  ],
  engineeringRoles: [
    {
      title: "Propulsion Design Engineer",
      location: "Bengaluru · Full-time",
      focus: "Turbomachinery cycle design, compressor/turbine aerodynamics, and engine architecture.",
    },
    {
      title: "Combustor & Turbine Aerothermal Analyst",
      location: "Bengaluru · Full-time",
      focus: "Annular combustion stability, thermal barrier modelling, and high-temperature gas path analysis.",
    },
    {
      title: "Embedded Control System Developer",
      location: "Bengaluru · Full-time",
      focus: "Real-time FADEC firmware, closed-loop RPM/EGT telemetry, and starter-generator control.",
    },
    {
      title: "CFD/FEA Simulation Specialist",
      location: "Bengaluru · Full-time",
      focus: "Conjugate heat transfer, high-speed rotating structural FEA, and wind-tunnel correlation.",
    },
  ],
  supportRoles: [
    {
      title: "Technical Documentation Engineer",
      location: "Bengaluru · Full-time",
      focus: "Flight qualification dossiers, maintenance manuals, and test-cell instrumentation logs.",
    },
    {
      title: "Supply Chain & Manufacturing Manager",
      location: "Bengaluru · Full-time",
      focus: "5-axis CNC aerospace sourcing, DMLS additive vendors, and QA traceability.",
    },
    {
      title: "Program Management Interns",
      location: "Bengaluru · Internship",
      focus: "Milestone coordination across propulsion testing, procurement, and institutional demos.",
    },
  ],
  internships: [
    {
      title: "Propulsion Engineering",
      description: "Hands-on experience with jet engine design and testing.",
    },
    {
      title: "Advanced Manufacturing",
      description: "Modern production techniques for aerospace components.",
    },
    {
      title: "Systems Integration",
      description: "Complete product development lifecycle.",
    },
  ],
  benefits: [
    "Work on indigenous defence technology",
    "Contribute to national innovation goals",
    "Start-up culture with big impact",
    "Fast-paced, collaborative, hands-on R&D",
  ],
};

export const CONTACT_DATA = {
  heroTitle: "Let’s build together.",
  heroLead:
    "Whether you’re an OEM, defence stakeholder, investor, or technologist — we’d love to connect.",
  hours: [
    "Monday – Friday: 9:00 AM – 6:00 PM IST",
    "Saturday: 9:00 AM – 1:00 PM IST",
    "Sunday: Closed",
  ],
  partnerships: [
    {
      title: "OEM Partners",
      description: "Integration of our engines into your platforms.",
    },
    {
      title: "Research Institutions",
      description: "Collaborative R&D and technology development.",
    },
    {
      title: "Investors",
      description: "Join us in building the future of defence tech.",
    },
  ],
};
