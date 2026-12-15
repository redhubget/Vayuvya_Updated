export interface SpecRow {
  label: string;
  value: string;
}

export interface TestingVideo {
  youtubeId: string;
  youtubeUrl: string;
  title: string;
  caption: string;
  clipStart?: number;
  clipEnd?: number;
}

export interface EngineProduct {
  slug: "100n" | "250n" | "400n";
  index: string;
  name: string;
  modelCode: string;
  href: string;
  datasheetUrl: string;
  datasheetFilename: string;
  quickSummary: string;
  lead: string;
  description: string[];
  thrustN: number;
  rpm: number;
  weightKg: number;
  lengthMm: number;
  diameterMm: number;
  accentScale: { length: number; radius: number };
  quickSpecs: SpecRow[];
  specs: SpecRow[];
  highlights: string[];
  modelUrl?: string;
  testingVideo?: TestingVideo;
}

export const ENGINE_PRODUCTS: EngineProduct[] = [
  /* Uncomment 100N Micro Turbojet when ready to show on the website:
  {
    slug: "100n",
    index: "01",
    name: "100N Micro Turbojet",
    modelCode: "VAYU 100",
    href: "/products/100n/",
    datasheetUrl: "/datasheets/Vayu100-Datasheet.pdf",
    datasheetFilename: "Vayu100-Datasheet.pdf",
    quickSummary: "100 N · 1.08 kg · 154,000 rpm",
    lead: "The most compact engine in the Vayu series: 100 N of thrust from a 97 mm micro turbojet.",
    description: [
      "The Vayu 100 is a compact micro turbojet developed by Vayuvya Defence. It delivers a maximum thrust of 100 N at a maximum rated speed of 154,000 rpm, in an engine 241 mm long and 97 mm across that weighs 1.08 kg.",
    ],
    thrustN: 100,
    rpm: 154000,
    weightKg: 1.08,
    lengthMm: 241,
    diameterMm: 97,
    accentScale: { length: 0.82, radius: 0.84 },
    quickSpecs: [
      { label: "Max thrust", value: "100 N" },
      { label: "Max RPM", value: "154,000 RPM" },
      { label: "Dry weight", value: "1.08 kg" },
      { label: "Engine length", value: "241 mm" },
    ],
    specs: [
      { label: "Engine type", value: "Micro Turbojet" },
      { label: "Idle speed", value: "44,000 RPM" },
      { label: "Max RPM", value: "154,000 RPM" },
      { label: "Thrust at idle", value: "2 N" },
      { label: "Max thrust", value: "100 N" },
      { label: "Exhaust gas temperature", value: "480–720 °C" },
      { label: "Pressure ratio", value: "2.9 : 1" },
      { label: "Air mass flow", value: "0.23 kg/s" },
      { label: "Exhaust gas velocity", value: "1,565 km/h" },
      { label: "Exhaust gas power output", value: "21.7 kW" },
      { label: "Fuel consumption (idle / full)", value: "80 / 390 ml/min" },
      { label: "SFC @ max RPM", value: "0.187 kg/(N·hr)" },
      { label: "Engine length", value: "241 mm" },
      { label: "Max diameter", value: "97 mm" },
      { label: "Dry weight", value: "1,080 g (1.08 kg)" },
      { label: "Battery recommendation", value: "2S LiPo / 3S 2100mAh LiFePO4" },
    ],
    highlights: [
      "Sub-100 mm outer diameter tailored for compact tactical UAVs and target drones",
      "High power-to-weight ratio delivering 100 N thrust at 1.08 kg dry mass",
      "Rapid spool response with integrated digital FADEC engine control",
    ],
  },
  */
  {
    slug: "250n",
    index: "02",
    name: "250N Micro Turbojet",
    modelCode: "VAYU 250",
    href: "/products/250n/",
    datasheetUrl: "/datasheets/Vayu250-Datasheet.pdf",
    datasheetFilename: "Vayu250-Datasheet.pdf",
    quickSummary: "250 N · 2.155 kg · 117,000 rpm",
    lead: "Compact, high-performance propulsion system designed for UAVs, tactical platforms, and aerospace research applications.",
    description: [
      "The 250N Micro Turbojet is engineered for applications requiring maximum power density within a compact and lightweight architecture. Designed using a physics-driven approach, the engine ensures performance stability, manufacturability, and adaptability across multiple aerospace platforms.",
      "The Vayu 250 delivers a maximum thrust of 250 N at 117,000 rpm, with an air mass flow of 0.47 kg/s. It starts at altitudes up to 4,500 m and runs up to 10,000 m.",
    ],
    thrustN: 250,
    rpm: 117000,
    weightKg: 2.155,
    lengthMm: 323,
    diameterMm: 121,
    accentScale: { length: 1.0, radius: 1.0 },
    quickSpecs: [
      { label: "Max thrust", value: "250 N" },
      { label: "Max RPM", value: "117,000 RPM" },
      { label: "Dry weight", value: "2.155 kg" },
      { label: "Engine length", value: "323 mm" },
    ],
    specs: [
      { label: "Engine type", value: "Micro Turbojet" },
      { label: "Idle speed", value: "35,000 RPM" },
      { label: "Max RPM", value: "117,000 RPM" },
      { label: "Thrust at idle", value: "11.8 N" },
      { label: "Max thrust", value: "250 N" },
      { label: "Exhaust gas temperature", value: "480–750 °C" },
      { label: "Pressure ratio", value: "3.8 : 1" },
      { label: "Air mass flow", value: "0.47 kg/s" },
      { label: "Exhaust gas velocity", value: "1,860 km/h" },
      { label: "Exhaust gas power output", value: "75 kW" },
      { label: "Fuel consumption (idle / full)", value: "138 / 820 ml/min" },
      { label: "SFC @ max RPM", value: "0.158 kg/(N·hr)" },
      { label: "Engine length", value: "323 mm" },
      { label: "Max diameter", value: "121 mm" },
      { label: "Dry weight", value: "2,155 g (2.155 kg)" },
      { label: "Battery recommendation", value: "LiPo 3S" },
      { label: "Max starting height", value: "4,500 m @STP" },
      { label: "Max operating altitude", value: "10,000 m / 32,800 ft" },
      { label: "Max axial acceleration", value: "25G" },
      { label: "Fuel", value: "Jet-A1, Jet TS-1, Premium Diesel Aral Ultimate + 3–5% oil (MIL-L-23 699)" },
    ],
    highlights: [
      "Altitude relight & start envelope verified up to 4,500 m; operational ceiling 10,000 m",
      "Multi-fuel architecture supporting Jet-A1, Jet TS-1, and premium diesel",
      "17-part modular assembly engineered for rapid maintenance and field turnaround",
    ],
    modelUrl: "/models/vayu250.glb",
    testingVideo: {
      youtubeId: "IKIiZawsqno",
      youtubeUrl: "https://youtu.be/IKIiZawsqno",
      title: "VAYU 250N Bench & Hot-Fire Test Run",
      caption: "Previewing an 8-second loop from the live engine test stand. Click to watch the full run on YouTube.",
      clipStart: 0,
      clipEnd: 8,
    },
  },
  /* Uncomment 400N Micro Turbojet when ready to show on the website:
  {
    slug: "400n",
    index: "03",
    name: "400N Micro Turbojet",
    modelCode: "VAYU 400",
    href: "/products/400n/",
    datasheetUrl: "/datasheets/Vayu400-Datasheet.pdf",
    datasheetFilename: "Vayu400-Datasheet.pdf",
    quickSummary: "415 N · 4.01 kg · 98,000 rpm",
    lead: "The most powerful engine in the Vayu series: 415 N of thrust in the 400 N class.",
    description: [
      "The Vayu 400 is a micro turbojet in the 400 N class. It delivers a maximum thrust of 415 N at a maximum rated speed of 98,000 rpm, with an air mass flow of 0.67 kg/s, in an engine 390 mm long and 148.4 mm across.",
    ],
    thrustN: 415,
    rpm: 98000,
    weightKg: 4.01,
    lengthMm: 390,
    diameterMm: 148.4,
    accentScale: { length: 1.2, radius: 1.18 },
    quickSpecs: [
      { label: "Max thrust", value: "415 N" },
      { label: "Max RPM", value: "98,000 RPM" },
      { label: "Dry weight", value: "4.01 kg" },
      { label: "Engine length", value: "390 mm" },
    ],
    specs: [
      { label: "Engine type", value: "Micro Turbojet" },
      { label: "Idle speed", value: "30,000 RPM" },
      { label: "Max RPM", value: "98,000 RPM" },
      { label: "Thrust at idle", value: "14 N" },
      { label: "Max thrust", value: "415 N" },
      { label: "Exhaust gas temperature", value: "480–750 °C" },
      { label: "Pressure ratio", value: "3.8 : 1" },
      { label: "Air mass flow", value: "0.67 kg/s" },
      { label: "Exhaust gas velocity", value: "2,122 km/h" },
      { label: "Exhaust gas power output", value: "116.4 kW" },
      { label: "Fuel consumption (idle / full)", value: "200 / 1,392 ml/min" },
      { label: "SFC @ max RPM", value: "0.157 kg/(N·hr)" },
      { label: "Engine length", value: "390 mm" },
      { label: "Max diameter", value: "148.4 mm" },
      { label: "Dry weight", value: "4,010 g (4.01 kg)" },
      { label: "Battery recommendation", value: "LiPo 3S" },
      { label: "Max starting height", value: "2,600 m @STP" },
      { label: "Max operating altitude", value: "10,000 m / 32,800 ft" },
      { label: "Max axial acceleration", value: "25G" },
      { label: "Fuel", value: "Jet-A1, Jet TS-1, Premium Diesel Aral Ultimate + 3–5% oil (MIL-L-23 699)" },
    ],
    highlights: [
      "415 N peak thrust in a 148.4 mm diameter envelope for heavy UAV & missile testbeds",
      "Lowest specific fuel consumption in the Vayu series at 0.157 kg/(N·hr)",
      "Thermal-hardened combustion liner and single-stage axial turbine architecture",
    ],
  },
  */
];

export const SKYCUBE_DATA = {
  title: "Skycube",
  subtitle: "A CubeSat for Earth and Beyond – Empowering Students through Space Access",
  description:
    "Skycube is a 1U–3U CubeSat platform developed through strategic academic partnerships. It serves as a hands-on educational tool and a fully operational satellite platform, enabling real-world missions in Earth observation, scientific experimentation, and amateur communication.",
  closing:
    "Skycube is more than a satellite; it’s a gateway for academic institutions to actively participate in space missions, develop curriculum-aligned space research, and inspire the next generation of aerospace engineers.",
  features: [
    {
      title: "STEM-Driven Design",
      description: "Built in collaboration with universities to train students in satellite engineering.",
    },
    {
      title: "Earth Observation Payloads",
      description: "Includes sensors and cameras for imaging, weather tracking, and remote sensing applications.",
    },
    {
      title: "Open Payload Architecture",
      description: "Allows plug-and-play integration of third-party experiments or research instruments.",
    },
    {
      title: "Global Communication Capability",
      description: "Supports amateur radio bands and telemetry downlink for ground stations.",
    },
  ],
};
