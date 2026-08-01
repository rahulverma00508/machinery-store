export type Category =
  | "Excavators"
  | "Loaders"
  | "Cranes"
  | "CNC Machines"
  | "Generators"
  | "Forklifts";

export type Condition = "New" | "Used";

export type Product = {
  slug: string;
  name: string;
  brand: string;
  category: Category;
  condition: Condition;
  year: number;
  hours: number;
  price: number;
  location: string;
  shortDescription: string;
  description: string;
  specs: Record<string, string>;
  image: string;
  inStock: number;
};

export const categories: Category[] = [
  "Excavators",
  "Loaders",
  "Cranes",
  "CNC Machines",
  "Generators",
  "Forklifts",
];

export const products: Product[] = [
  {
    slug: "cat-320-hydraulic-excavator",
    name: "CAT 320 Hydraulic Excavator",
    brand: "Caterpillar",
    category: "Excavators",
    condition: "Used",
    year: 2019,
    hours: 4200,
    price: 148500,
    location: "Houston, TX",
    shortDescription:
      "20-tonne class excavator with grade-assist ready hydraulics.",
    description:
      "A workhorse 20-tonne excavator suited to trenching, bulk earthmoving and utility work. Serviced every 250 hours with full maintenance records available on request. Undercarriage measured at 80% remaining.",
    specs: {
      "Operating weight": "21,300 kg",
      "Net power": "162 hp",
      "Bucket capacity": "1.19 m³",
      "Max dig depth": "6.72 m",
      Engine: "Cat C4.4 ACERT",
      Hydraulics: "Auxiliary lines fitted",
    },
    image: "/images/excavator.svg",
    inStock: 2,
  },
  {
    slug: "komatsu-pc210-excavator",
    name: "Komatsu PC210LC-11 Excavator",
    brand: "Komatsu",
    category: "Excavators",
    condition: "New",
    year: 2024,
    hours: 0,
    price: 232000,
    location: "Chicago, IL",
    shortDescription:
      "Factory-new long-carriage excavator with intelligent machine control.",
    description:
      "Brand-new PC210LC-11 delivered with full manufacturer warranty. Intelligent machine control reduces rework on grading jobs, and the long carriage improves lift stability over the side.",
    specs: {
      "Operating weight": "22,900 kg",
      "Net power": "165 hp",
      "Bucket capacity": "1.20 m³",
      "Max dig depth": "6.62 m",
      Engine: "Komatsu SAA6D107E-3",
      Warranty: "3 years / 5,000 hours",
    },
    image: "/images/excavator.svg",
    inStock: 4,
  },
  {
    slug: "volvo-l90h-wheel-loader",
    name: "Volvo L90H Wheel Loader",
    brand: "Volvo",
    category: "Loaders",
    condition: "Used",
    year: 2020,
    hours: 3100,
    price: 129000,
    location: "Denver, CO",
    shortDescription:
      "Mid-size wheel loader with quick-coupler and 3.0 m³ general purpose bucket.",
    description:
      "Well-maintained L90H from a single owner aggregate yard. Includes quick-coupler, general purpose bucket and pallet forks. Tyres at 70%.",
    specs: {
      "Operating weight": "17,600 kg",
      "Net power": "241 hp",
      "Bucket capacity": "3.0 m³",
      "Breakout force": "162 kN",
      Transmission: "Volvo automatic powershift",
      Attachments: "Bucket + pallet forks",
    },
    image: "/images/loader.svg",
    inStock: 1,
  },
  {
    slug: "jcb-3cx-backhoe-loader",
    name: "JCB 3CX Backhoe Loader",
    brand: "JCB",
    category: "Loaders",
    condition: "Used",
    year: 2018,
    hours: 5600,
    price: 68500,
    location: "Atlanta, GA",
    shortDescription:
      "Versatile backhoe loader ideal for municipal and utility contractors.",
    description:
      "The industry-standard backhoe loader. Four-wheel drive, extending dipper and side-shift backhoe. Recently fitted with new front tyres and serviced.",
    specs: {
      "Operating weight": "8,070 kg",
      "Net power": "109 hp",
      "Max dig depth": "5.46 m",
      "Loader capacity": "1.0 m³",
      Drive: "4WD",
      Extras: "Extending dipper",
    },
    image: "/images/loader.svg",
    inStock: 3,
  },
  {
    slug: "liebherr-ltm-1050-mobile-crane",
    name: "Liebherr LTM 1050-3.1 Mobile Crane",
    brand: "Liebherr",
    category: "Cranes",
    condition: "Used",
    year: 2016,
    hours: 7800,
    price: 415000,
    location: "Newark, NJ",
    shortDescription: "50-tonne all-terrain mobile crane with 38 m telescopic boom.",
    description:
      "Three-axle all-terrain crane with excellent road mobility. Current inspection certificate valid for 11 months. Includes 9.5 m folding jib.",
    specs: {
      "Max lifting capacity": "50 t",
      "Boom length": "38 m",
      "Folding jib": "9.5 m",
      Axles: "3",
      "Max road speed": "80 km/h",
      Certification: "Valid inspection certificate",
    },
    image: "/images/crane.svg",
    inStock: 1,
  },
  {
    slug: "potain-mdt-219-tower-crane",
    name: "Potain MDT 219 Tower Crane",
    brand: "Potain",
    category: "Cranes",
    condition: "New",
    year: 2024,
    hours: 0,
    price: 528000,
    location: "Seattle, WA",
    shortDescription:
      "Flat-top tower crane with 10-tonne max capacity and 65 m jib.",
    description:
      "New flat-top tower crane suited to dense urban sites where overlapping cranes are required. Supplied with mast sections and erection documentation.",
    specs: {
      "Max capacity": "10 t",
      "Jib length": "65 m",
      "Tip load": "2.2 t",
      "Max free-standing height": "60.7 m",
      Type: "Flat-top",
      Warranty: "2 years",
    },
    image: "/images/crane.svg",
    inStock: 1,
  },
  {
    slug: "haas-vf-4-vertical-machining-center",
    name: "Haas VF-4 Vertical Machining Center",
    brand: "Haas",
    category: "CNC Machines",
    condition: "New",
    year: 2024,
    hours: 0,
    price: 94500,
    location: "Cleveland, OH",
    shortDescription:
      "3-axis vertical machining center with 50 in x 20 in table.",
    description:
      "Precision 3-axis VMC for medium-batch production. Includes 30+1 side-mount tool changer, through-spindle coolant and programmable coolant nozzle.",
    specs: {
      Travels: "1270 x 508 x 635 mm",
      "Spindle speed": "8,100 rpm",
      "Tool capacity": "30+1",
      "Rapid traverse": "25.4 m/min",
      Control: "Haas next-gen control",
      Power: "22.4 kW vector drive",
    },
    image: "/images/cnc.svg",
    inStock: 5,
  },
  {
    slug: "dmg-mori-nlx-2500-cnc-lathe",
    name: "DMG MORI NLX 2500 CNC Lathe",
    brand: "DMG MORI",
    category: "CNC Machines",
    condition: "Used",
    year: 2021,
    hours: 6200,
    price: 138000,
    location: "Detroit, MI",
    shortDescription: "High-rigidity turning center with 10-inch chuck.",
    description:
      "Turning center with box-way construction for heavy cutting and long-term accuracy. Ballscrews recently inspected, geometry report available.",
    specs: {
      "Chuck size": "10 in",
      "Max turning diameter": "366 mm",
      "Max turning length": "705 mm",
      "Spindle speed": "4,000 rpm",
      Control: "CELOS with MAPPS",
      Turret: "12-station",
    },
    image: "/images/cnc.svg",
    inStock: 1,
  },
  {
    slug: "cummins-c500-d5-diesel-generator",
    name: "Cummins C500 D5 Diesel Generator",
    brand: "Cummins",
    category: "Generators",
    condition: "New",
    year: 2024,
    hours: 0,
    price: 87200,
    location: "Phoenix, AZ",
    shortDescription: "500 kVA standby diesel generator in acoustic enclosure.",
    description:
      "Standby power set for data centers, hospitals and industrial plants. Supplied in a weatherproof acoustic enclosure with integrated base fuel tank.",
    specs: {
      "Standby rating": "500 kVA",
      "Prime rating": "455 kVA",
      Voltage: "400/230 V, 50 Hz",
      Engine: "Cummins QSX15-G8",
      Enclosure: "Acoustic, 75 dBA @ 1 m",
      "Fuel tank": "990 L base tank",
    },
    image: "/images/generator.svg",
    inStock: 6,
  },
  {
    slug: "atlas-copco-qas-150-generator",
    name: "Atlas Copco QAS 150 Generator",
    brand: "Atlas Copco",
    category: "Generators",
    condition: "Used",
    year: 2019,
    hours: 5400,
    price: 31500,
    location: "Dallas, TX",
    shortDescription: "150 kVA mobile rental-spec generator on road trailer.",
    description:
      "Ex-rental fleet mobile generator, fully serviced and load-bank tested at 100% for two hours. Trailer-mounted with lighting kit.",
    specs: {
      "Standby rating": "150 kVA",
      Voltage: "400/230 V",
      Engine: "Cummins QSB5",
      "Fuel tank": "440 L",
      Mounting: "Road trailer",
      Testing: "Load-bank tested",
    },
    image: "/images/generator.svg",
    inStock: 2,
  },
  {
    slug: "toyota-8fgu25-forklift",
    name: "Toyota 8FGU25 Forklift",
    brand: "Toyota",
    category: "Forklifts",
    condition: "Used",
    year: 2020,
    hours: 3900,
    price: 21800,
    location: "Columbus, OH",
    shortDescription: "2.5-tonne LPG counterbalance forklift with side shift.",
    description:
      "Reliable warehouse forklift with the System of Active Stability. Triple mast, side shift and cushion tyres. Recently serviced with new forks.",
    specs: {
      "Load capacity": "2,500 kg",
      "Lift height": "4.7 m",
      Fuel: "LPG",
      Mast: "Triple stage",
      Attachments: "Side shift",
      Tyres: "Cushion",
    },
    image: "/images/forklift.svg",
    inStock: 4,
  },
  {
    slug: "linde-e30-electric-forklift",
    name: "Linde E30 Electric Forklift",
    brand: "Linde",
    category: "Forklifts",
    condition: "New",
    year: 2024,
    hours: 0,
    price: 46700,
    location: "Portland, OR",
    shortDescription:
      "3-tonne lithium-ion electric forklift for indoor operations.",
    description:
      "Zero-emission electric counterbalance truck with lithium-ion pack and opportunity charging. Ideal for food, pharma and indoor logistics operations.",
    specs: {
      "Load capacity": "3,000 kg",
      "Lift height": "5.0 m",
      Battery: "Lithium-ion, 80 V",
      Charging: "Opportunity charging",
      "Travel speed": "20 km/h",
      Warranty: "2 years",
    },
    image: "/images/forklift.svg",
    inStock: 3,
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export const brands = Array.from(new Set(products.map((p) => p.brand))).sort();

export function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}
