export interface Partner {
  id: 'sanjay' | 'nikhil';
  name: string;
  role: string;
  specialty: string;
  phoneDisplay: string;
  phoneRaw: string;
  whatsapp: string;
  badge: string;
}

export interface ElevatorService {
  id: string;
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  tagline: string;
  category: 'Residential' | 'Commercial & Healthcare' | 'Industrial & Auto' | 'Specialty';
  image: string;
  capacityRange: string;
  speedRange: string;
  stopsRange: string;
  driveOptions: string[];
  description: string;
  keyFeatures: string[];
  idealFor: string[];
  pitRequirement: string;
  compliance: string;
}

export interface DriveTechnology {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  speed: string;
  capacity: string;
  maxTravel: string;
  machineRoom: string;
  energyRating: string;
  pitDepth: string;
  overhead: string;
  summary: string;
  advantages: string[];
  bestFor: string[];
  image: string;
}

export interface ProjectCase {
  id: string;
  title: string;
  city: string;
  state: string;
  sector: string;
  liftType: string;
  unitsInstalled: string;
  specs: string;
  outcome: string;
  image: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  designation: string;
  company: string;
  city: string;
  projectType: string;
}

export interface AmcPlan {
  id: string;
  name: string;
  badge: string;
  tagline: string;
  responseSla: string;
  highlighted?: boolean;
  includes: string[];
}

export const COMPANY_INFO = {
  brandName: 'STELLER',
  brandSub: 'ELEVATORS',
  tagline: "Precision Vertical Mobility — Engineered for India's Skylines",
  foundedYear: 2014,
  yearsExperience: '12+',
  installationsCount: '650+',
  uptimeSla: '99.4%',
  safetyRecord: '100%',
  email: 'niksnikhil781992@gmail.com',
  ccEmail: 'Aishnardigital@gmail.com',
  addressLine1: 'C-201, Shree Siddhnath Platinum, Near Tulsi Heights,',
  addressLine2: 'Waghodia Road, Vadodara, Gujarat, India - 390019',
  fullAddress:
    'C-201, Shree Siddhnath Platinum, Near Tulsi Heights, Waghodia Road, Vadodara, Gujarat, India - 390019',
  serviceHours: 'Mon – Sat: 9:00 AM – 7:00 PM (24/7 Emergency Breakdown Rescue)',
  coverageCities: [
    'Vadodara (HQ)',
    'Ahmedabad',
    'Surat',
    'Rajkot',
    'Bharuch & Ankleshwar',
    'Gandhinagar',
    'Mumbai & MMR',
    'Pune',
    'Indore',
    'Jaipur',
  ],
};

export const PARTNERS: Partner[] = [
  {
    id: 'sanjay',
    name: 'Sanjay C. Thakarda',
    role: 'Co-Founder & Managing Partner',
    specialty: 'Site Engineering, Shaft Design & 24/7 Safety Operations',
    phoneDisplay: '+91 76987 82971',
    phoneRaw: '+917698782971',
    whatsapp: '917698782971',
    badge: 'Engineering & Site Survey Lead',
  },
  {
    id: 'nikhil',
    name: 'Nikhil M. Vasava',
    role: 'Co-Founder & Managing Partner',
    specialty: 'New Installations, Commercial Proposals & AMC Contracts',
    phoneDisplay: '+91 97275 48689',
    phoneRaw: '+919727548689',
    whatsapp: '919727548689',
    badge: 'Sales, Quotes & AMC Lead',
  },
];

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
}

export const ELEVATOR_SERVICES: ElevatorService[] = [
  {
    id: 'home-lift',
    slug: 'home-lift',
    code: '01',
    title: 'Home Lifts & Villa Elevators',
    shortTitle: 'Home Lift',
    tagline: 'Ultra-quiet panoramic & gearless lifts crafted for bungalows and duplex residences.',
    category: 'Residential',
    image: '/images/home-lift.webp',
    capacityRange: '272 – 408 kg (3–6 Persons)',
    speedRange: '0.3 – 1.0 m/s',
    stopsRange: 'G+1 to G+5',
    driveOptions: ['Single-Phase Gearless MRL', 'Compact Hydraulic'],
    description:
      'Engineered to fit cleanly into new or existing bungalows with minimal civil disruption. Runs on standard single-phase domestic power with whisper-quiet (<48 dB) travel, automatic rescue battery backup, and bespoke glass or champagne-brass cabin interiors.',
    keyFeatures: [
      'Low pit (150–300 mm) & low headroom options for existing homes',
      'Single-phase 230V compatibility with built-in ARD battery rescue',
      'Panoramic toughened glass, teakwood, or brushed champagne-gold trims',
      'Child-safe full-height infrared light curtains & soft-start VVVF drive',
    ],
    idealFor: ['Independent Bungalows', 'Duplex Penthouses', 'Senior-Friendly Retrofits'],
    pitRequirement: '150 mm – 300 mm (Pitless option available)',
    compliance: 'EN 81-41 / BIS IS 14665 Compliant',
  },
  {
    id: 'residential-lift',
    slug: 'residential-lift',
    code: '02',
    title: 'Residential Passenger Elevators',
    shortTitle: 'Residential Lift',
    tagline: 'High-efficiency MRL & MR lifts built for multi-storey apartments and townships.',
    category: 'Residential',
    image: '/images/residential-lift.webp',
    capacityRange: '408 – 1,360 kg (6–20 Persons)',
    speedRange: '1.0 – 2.5 m/s',
    stopsRange: 'G+4 to G+30+',
    driveOptions: ['Gearless PM MRL', 'Traction Machine Room'],
    description:
      'Designed for Indian real estate developers who demand zero-compromise uptime, low society electricity bills, and contemporary lobby aesthetics. Regenerative VVVF drives cut energy consumption by up to 45% while delivering jerk-free floor leveling.',
    keyFeatures: [
      'Gearless Permanent Magnet Synchronous Motor (PMSM) with VVVF drive',
      'Automatic Rescue Device (ARD) standard on every installation',
      'Fireman switch, overload sensor, intercom & CCTV readiness',
      'Duplex/Triplex group collective control for peak morning traffic',
    ],
    idealFor: ['Group Housing Societies', 'High-Rise Apartments', 'Commercial Offices & Hotels'],
    pitRequirement: '1,200 mm – 1,500 mm',
    compliance: 'BIS IS 14665 & NBC 2016 Fire Compliant',
  },
  {
    id: 'hospital-lift',
    slug: 'hospital-lift',
    code: '03',
    title: 'Hospital & Stretcher Elevators',
    shortTitle: 'Hospital & Stretcher Lift',
    tagline: 'Precision-leveled, hygienic stretcher cabins for critical care environments.',
    category: 'Commercial & Healthcare',
    image: '/images/hospital-lift.webp',
    capacityRange: '1,020 – 2,040 kg (15–26 Persons)',
    speedRange: '1.0 – 1.75 m/s',
    stopsRange: 'G+2 to G+15',
    driveOptions: ['Gearless MRL', 'Machine Room Traction'],
    description:
      'Built for zero-jerk stretcher transport where every second and millimeter counts. Extra-wide center-opening or 2-speed telescopic doors allow effortless entry of ICU beds, oxygen trolleys, and medical teams with exact ±2 mm floor leveling.',
    keyFeatures: [
      'Deep stretcher cabin (up to 1100 × 2400 mm clear) with wide 1100–1200 mm doors',
      'Antimicrobial hairline SS304 walls, seamless anti-skid flooring & soft glare-free LED',
      'Priority emergency bypass ("Code Blue") keyswitch & voice floor annunciation',
      'Precision closed-loop VVVF drive with ARD for uninterrupted patient safety',
    ],
    idealFor: ['Multi-Specialty Hospitals', 'Trauma & ICU Centers', 'Diagnostic Clinics'],
    pitRequirement: '1,400 mm – 1,600 mm',
    compliance: 'BIS IS 14665 Part 1 & NABH Facility Norms',
  },
  {
    id: 'goods-lift',
    slug: 'goods-lift',
    code: '04',
    title: 'Industrial & Goods Elevators',
    shortTitle: 'Goods Lift',
    tagline: 'Heavy-duty vertical freight movers engineered for factories, pharma & warehouses.',
    category: 'Industrial & Auto',
    image: '/images/goods-lift.webp',
    capacityRange: '1,000 – 5,000+ kg',
    speedRange: '0.25 – 1.0 m/s',
    stopsRange: 'G+1 to G+10',
    driveOptions: ['Heavy-Duty Traction', 'Twin-Cylinder Hydraulic'],
    description:
      'Rugged industrial workhorses engineered for Gujarat & India’s manufacturing corridors. Reinforced checkered steel flooring, high-impact bump rails, and full-width collapsible or bi-parting doors handle pallet jacks and forklifts effortlessly.',
    keyFeatures: [
      'Reinforced structural steel car frame with anti-skid MS checkered deck',
      'Heavy-duty bi-parting / vertical-lifting / collapsible safety gates',
      'Flame-proof electrical enclosures available for chemical & pharma plants',
      'Load-weighing overload protection and precision hydraulic/traction braking',
    ],
    idealFor: ['Pharma & Chemical Units', 'Logistics Warehouses', 'Textile & Engineering Plants'],
    pitRequirement: '300 mm – 1,600 mm (Drive dependent)',
    compliance: 'IS 14665 & Factory Inspectorate Safety Standards',
  },
  {
    id: 'automobile-lift',
    slug: 'automobile-lift',
    code: '05',
    title: 'Automobile & Car Elevators',
    shortTitle: 'Automobile Lift',
    tagline: 'High-torque hydraulic & traction car lifts maximizing urban parking footprints.',
    category: 'Industrial & Auto',
    image: '/images/automobile-lift.webp',
    capacityRange: '2,500 – 4,500 kg',
    speedRange: '0.2 – 0.5 m/s',
    stopsRange: 'Basement to Rooftop (Up to 6 Levels)',
    driveOptions: ['Synchronized Twin Hydraulic', 'Heavy Traction'],
    description:
      'Eliminate space-wasting concrete ramps in luxury showrooms, urban towers, and basement garages. Dual-entry pass-through configurations, driver-friendly traffic signal indicators, and wheel-positioning guides deliver effortless vehicle vertical transit.',
    keyFeatures: [
      'High-capacity synchronized dual-ram hydraulic stabilization',
      'Drive-through front & rear doors with automated traffic-light guidance',
      'Anti-slip galvanized deck with LED wheel-alignment strips & remote RFID call',
      'Safety parachute valve & mechanical locking pawls for parked load security',
    ],
    idealFor: ['Luxury Auto Showrooms', 'Multi-Level Basement Parking', 'Boutique Commercial Towers'],
    pitRequirement: '500 mm – 1,000 mm',
    compliance: 'EN 81-20 / IS 14665 Heavy Vehicle Specs',
  },
  {
    id: 'mast-lift',
    slug: 'mast-lift',
    code: '06',
    title: 'External Mast & Material Lifts',
    shortTitle: 'Mast Lift',
    tagline: 'Self-supporting exterior hydraulic lifts needing zero concrete civil shaft.',
    category: 'Industrial & Auto',
    image: '/images/goods-lift.webp',
    capacityRange: '500 – 3,000 kg',
    speedRange: '0.15 – 0.35 m/s',
    stopsRange: 'G+1 to G+6',
    driveOptions: ['Electro-Hydraulic Mast & Chain'],
    description:
      'When an existing factory or warehouse has no indoor shaft space, our self-supporting external steel mast lifts bolt onto exterior walls or slabs—delivering rapid installation in days instead of months of RCC civil construction.',
    keyFeatures: [
      'Zero masonry shaft required — freestanding structural steel mast column',
      'Weatherproof IP65 outdoor controls and rust-resistant epoxy coated frame',
      'Interlocked mesh safety enclosures at every loading bay',
      'Fail-safe hydraulic hose-burst valve and emergency manual lowering',
    ],
    idealFor: ['Existing Industrial Sheds', 'Mezzanine Material Handling', 'Godowns & Cold Storage'],
    pitRequirement: '150 mm – 300 mm (Or ramp-fed pitless)',
    compliance: 'IS Industrial Material Lift Safety Standards',
  },
  {
    id: 'dumbwaiter-lift',
    slug: 'dumbwaiter-lift',
    code: '07',
    title: 'Kitchen & Dumbwaiter Lifts',
    shortTitle: 'Kitchen & Dumbwaiter Lift',
    tagline: 'Compact stainless-steel service lifts for hotels, restaurants, banks & clinics.',
    category: 'Specialty',
    image: '/images/home-lift.webp',
    capacityRange: '50 – 300 kg',
    speedRange: '0.3 – 0.5 m/s',
    stopsRange: '2 to 8 Stops',
    driveOptions: ['Compact Traction Drum / Geared'],
    description:
      'Boost hospitality turnaround and hygiene with waist-height or floor-level dumbwaiters. Built in food-grade SS304 brushed steel with heated-cabinet options, removable shelves, and whisper-quiet operation.',
    keyFeatures: [
      'Food-grade SS304 hygienic interior with removable trays',
      'Bi-parting vertical guillotine doors with electro-mechanical interlocks',
      'Self-supporting modular steel structure — fits into tight kitchen corners',
      'Arrival buzzer and illuminated floor indicator at every service counter',
    ],
    idealFor: ['Hotels & Multi-Floor Restaurants', 'Hospitals (CSSD / Pharmacy)', 'Banks & Libraries'],
    pitRequirement: 'Pitless (Waist-Height) or 150 mm',
    compliance: 'Food-Grade SS304 & EN 81-3 Service Lift Norms',
  },
  {
    id: 'platform-lift',
    slug: 'platform-lift',
    code: '08',
    title: 'Platform & Wheelchair Accessibility Lifts',
    shortTitle: 'Platform Lift',
    tagline: 'Barrier-free vertical & inclined mobility for seniors, schools, and public buildings.',
    category: 'Specialty',
    image: '/images/hospital-lift.webp',
    capacityRange: '250 – 500 kg',
    speedRange: '0.15 m/s',
    stopsRange: 'Up to 4.5 m – 12 m Rise',
    driveOptions: ['Screw-Drive / Hydraulic Scissor & Vertical'],
    description:
      'Empower every visitor and family member with barrier-free RPwD Act compliant accessibility. Installs indoors or outdoors against staircases or terraces without major structural alteration.',
    keyFeatures: [
      'Zero-pit installation with gentle integrated auto-folding access ramp',
      'Continuous-pressure tactile controls, safety edge sensors & emergency stop',
      'Anti-slip platform deck with sturdy perimeter safety guardrails',
      'Battery backup lowering for uninterrupted safety during power cuts',
    ],
    idealFor: ['Senior Citizen Homes', 'Clinics & Diagnostic Labs', 'Schools, Banks & Public Spaces'],
    pitRequirement: '0 – 60 mm (Pitless ramp available)',
    compliance: 'RPwD Act Accessibility & EN 81-41 Guidelines',
  },
];

export const DRIVE_TECHNOLOGIES: DriveTechnology[] = [
  {
    id: 'mrl',
    name: 'Gearless MRL (Machine Room-Less)',
    shortName: 'MRL Gearless',
    tagline: 'The benchmark for modern residential, commercial & hospital towers.',
    speed: '1.0 – 2.5 m/s',
    capacity: '408 – 2,500 kg',
    maxTravel: 'Up to 90 meters (G+30)',
    machineRoom: 'Not Required (Compact Hoistway Mount)',
    energyRating: 'Up to 50% Lower Power vs Geared / 70% vs Hydraulic',
    pitDepth: '1,200 – 1,500 mm',
    overhead: '4,000 – 4,500 mm',
    summary:
      'Mounts an ultra-compact Permanent Magnet Synchronous (PMSM) gearless motor directly inside the hoistway—saving costly rooftop machine room construction while delivering whisper-quiet, oil-free, energy-regenerative rides.',
    advantages: [
      'Saves 100% rooftop machine room civil cost & FSI space',
      'Closed-loop VVVF drive eliminates starting jerks & lowers society power bills',
      'Zero gear oil leaks and dramatically fewer wear parts',
      'Standard Automatic Rescue Device (ARD) brings cabin safely to nearest floor on power failure',
    ],
    bestFor: ['G+4 to G+30 Apartments', 'Corporate Offices', 'Hospitals', 'Modern Villas'],
    image: '/images/engineering-mrl.webp',
  },
  {
    id: 'mr',
    name: 'Machine Room (MR) Traction',
    shortName: 'Machine Room (MR)',
    tagline: 'High-speed, high-load reliability engineered for tall towers & continuous duty.',
    speed: '1.0 – 6.0 m/s',
    capacity: '680 – 5,000 kg',
    maxTravel: 'Up to 200+ meters',
    machineRoom: 'Dedicated Overhead Room',
    energyRating: 'High Duty-Cycle Efficiency (Regenerative Option)',
    pitDepth: '1,500 – 2,200 mm',
    overhead: '4,500 – 5,200 mm',
    summary:
      'The heavy-duty choice for high-rise commercial towers, high-traffic hotels, and large industrial freight elevators. Dedicated overhead housing provides rapid service access and unmatched cooling for 24/7 continuous operation.',
    advantages: [
      'Supports extreme travel heights (200+ m) and heavy freight up to 5,000 kg',
      'Overhead machine room simplifies heavy component servicing & ventilation',
      'Superior thermal durability under 24/7 peak commercial traffic',
      'Available in both Geared and High-Speed Gearless traction configurations',
    ],
    bestFor: ['High-Rise Commercial Towers', 'Heavy Industrial Freight', 'Hotels & Malls'],
    image: '/images/residential-lift.webp',
  },
  {
    id: 'hydraulic',
    name: 'Electro-Hydraulic Drive',
    shortName: 'Hydraulic',
    tagline: 'Minimal pit & zero overhead burden for bungalows, retrofits & car lifts.',
    speed: '0.15 – 1.0 m/s',
    capacity: '272 – 5,000+ kg',
    maxTravel: 'Up to 18 meters (G+5)',
    machineRoom: 'Small Side Cabinet (Within 6m)',
    energyRating: 'Power consumed only on ascent; gravity descent',
    pitDepth: '150 – 500 mm (Low-Pit)',
    overhead: '2,600 – 3,200 mm',
    summary:
      'Powered by silent submerged hydraulic power packs and precision cylinders, ideal where overhead terrace height is restricted, shafts are retrofitted into existing homes, or heavy vehicles/goods require maximum lifting torque.',
    advantages: [
      'Needs minimal pit (150–300 mm for home lifts) and standard room ceiling height',
      'No load transferred to roof slab — weight rests entirely on pit floor',
      'Smooth, cushioned soft-valve leveling & manual emergency lowering valve',
      'Unmatched lifting force for Automobile Lifts and External Mast Lifts',
    ],
    bestFor: ['Existing Bungalow Retrofits', 'Automobile Car Lifts', 'G+1 to G+4 Showrooms'],
    image: '/images/automobile-lift.webp',
  },
];

export const SHOWCASE_PROJECTS: ProjectCase[] = [
  {
    id: 'proj-1',
    title: 'Siddharth Imperial Sky Residences',
    city: 'Vadodara',
    state: 'Gujarat',
    sector: 'Luxury Residential Tower',
    liftType: '6 × 13-Passenger Gearless MRL Elevators',
    unitsInstalled: '6 Units • G+18',
    specs: '1.75 m/s VVVF • SS304 Hairline & Champagne Mirror • Duplex Group Control',
    outcome: 'Delivered 18 days ahead of RERA possession schedule with 99.6% first-year uptime.',
    image: '/images/residential-lift.webp',
  },
  {
    id: 'proj-2',
    title: 'Arogya Super-Specialty Medical Centre',
    city: 'Ahmedabad',
    state: 'Gujarat',
    sector: 'Healthcare & ICU',
    liftType: '3 × 26-Passenger Stretcher + 1 × Dumbwaiter',
    unitsInstalled: '4 Units • G+9',
    specs: '1.5 m/s Closed-Loop MRL • Code-Blue Priority • Antimicrobial SS304 Cabin',
    outcome: 'Zero-jerk ±2 mm floor leveling certified for ICU bed and OT patient transfers.',
    image: '/images/hospital-lift.webp',
  },
  {
    id: 'proj-3',
    title: 'Apex Precision Auto Gallery & Plant',
    city: 'Surat / Bharuch Corridor',
    state: 'Gujarat',
    sector: 'Automotive & Industrial',
    liftType: '2 × 3,500 kg Car Lifts + 2 × 4,000 kg Goods Lifts',
    unitsInstalled: '4 Units • Heavy Duty',
    specs: 'Twin-Ram Synchronized Hydraulic + Flame-Proof Freight Controls',
    outcome: 'Eliminated basement ramp footprint, adding 14 extra showroom display bays.',
    image: '/images/automobile-lift.webp',
  },
  {
    id: 'proj-4',
    title: 'Private Glass Villa Atrium Residence',
    city: 'Vadodara (Alkapuri)',
    state: 'Gujarat',
    sector: 'Bespoke Home Lift',
    liftType: '1 × Panoramic 5-Person Single-Phase Home Lift',
    unitsInstalled: '1 Unit • G+3 Retrofit',
    specs: '200 mm Low Pit • Toughened Laminated Glass • Champagne Brass Frame',
    outcome: 'Retrofitted cleanly inside existing staircase well in 11 working days.',
    image: '/images/home-lift.webp',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'We switched from a national OEM after repeated AMC delays. Sanjay and Nikhil personally supervised our 4 residential MRL installations on Waghodia Road—zero handover snags and immediate engineer turnaround whenever needed.',
    author: 'Rajesh Patel',
    designation: 'Managing Director',
    company: 'Shreeji Urban Infratech',
    city: 'Vadodara',
    projectType: 'G+14 Residential Project',
  },
  {
    id: 't2',
    quote:
      'Our hospital stretcher lift needed pinpoint floor leveling and reliable ARD backup. Steller delivered BIS-compliant cabins with clean antimicrobial finishes and handles our quarterly safety audits proactively.',
    author: 'Dr. Meera Deshmukh',
    designation: 'Medical Superintendent',
    company: 'Sankalp Multispecialty Hospital',
    city: 'Bharuch',
    projectType: '20-Passenger Stretcher Lifts',
  },
  {
    id: 't3',
    quote:
      'As an architect, shaft tolerance and pit depth clarity make or break a bungalow plan. Steller gave us exact CAD shaft drawings within 24 hours and installed a silent panoramic glass home lift in a tight staircase cutout.',
    author: 'Ar. Karan Mehta',
    designation: 'Principal Architect',
    company: 'Studio Form & Axis',
    city: 'Ahmedabad',
    projectType: 'Panoramic Villa Home Lift',
  },
];

export const AMC_PLANS: AmcPlan[] = [
  {
    id: 'silver',
    name: 'Preventive Silver AMC',
    badge: 'Essential Compliance',
    tagline: 'Scheduled preventive inspections & lubrication for low-traffic residential & villa lifts.',
    responseSla: 'Same-Day Technical Dispatch',
    includes: [
      '12 scheduled preventive maintenance visits per year',
      '24/7 emergency passenger entrapment rescue helpline',
      'Safety gear, brake, ARD battery & door interlock calibration',
      'Detailed digital inspection checklist after every service',
    ],
  },
  {
    id: 'gold',
    name: 'Comprehensive Gold AMC',
    badge: 'Most Popular for Societies & Hospitals',
    tagline: 'Complete zero-surprise protection including spare parts replacement & priority SLA.',
    responseSla: '4-Hour Priority Breakdown SLA',
    highlighted: true,
    includes: [
      'Monthly preventive checks + priority emergency breakdown visits',
      'Full coverage for contactors, relays, sensors, ropes, guide shoes & ARD batteries',
      'Multi-brand coverage — we service KONE, Otis, Schindler, Johnson & local makes',
      'Annual BIS / Lift Inspector compliance readiness documentation',
    ],
  },
  {
    id: 'modernization',
    name: 'Lift Modernization & Upgrade',
    badge: 'For Lifts 10+ Years Old',
    tagline: 'Upgrade noisy, power-hungry legacy lifts without breaking your building shaft.',
    responseSla: 'Phased Zero-Disruption Execution',
    includes: [
      'Replace old contactor panels with smart closed-loop VVVF microprocessor drives',
      'Upgrade cabin interiors (SS304, LED ceilings, digital COP/LOP, touchless buttons)',
      'Install Automatic Rescue Device (ARD) & full-height infrared door curtains',
      'Cut elevator electricity consumption by up to 40–50% immediately',
    ],
  },
];

export const INDIA_BENCHMARK_PILLARS = [
  {
    inspiredBy: 'Global Engineering Standards (KONE & TKE Benchmark)',
    title: 'Gearless PMSM & Smart VVVF Precision',
    detail:
      'Regenerative closed-loop variable frequency drives, ±2 mm floor leveling, and whisper-quiet travel matching Tier-1 national OEM specifications.',
  },
  {
    inspiredBy: 'Service Reliability (Otis & Johnson Lifts Benchmark)',
    title: 'Partner-Led 4-Hour Service Accountability',
    detail:
      'Unlike call-center queues where tickets bounce for days, every AMC and installation is backed directly by Co-Founders Sanjay Thakarda & Nikhil Vasava.',
  },
  {
    inspiredBy: 'Architectural Versatility (Schindler Benchmark)',
    title: '8 Specialized Vertical Mobility Categories',
    detail:
      'From 200 mm pitless glass villa lifts to 5,000 kg industrial freight and twin-ram hydraulic car lifts — engineered and customized for Indian building conditions.',
  },
];

export const TURNKEY_PROCESS = [
  {
    step: '01',
    duration: 'Day 1',
    title: 'Free Site & Shaft Audit',
    detail:
      'Our engineer inspects your existing staircase well or RCC shaft, verifies electrical load, and checks pit/headroom feasibility.',
  },
  {
    step: '02',
    duration: 'Within 24 Hrs',
    title: 'CAD Layout & Fixed Quote',
    detail:
      'Receive exact structural shaft drawings for your architect plus a transparent itemized proposal with zero hidden charges.',
  },
  {
    step: '03',
    duration: '11 – 35 Days',
    title: 'Precision Fitment & Wiring',
    detail:
      'Factory-tested guide rails, PMSM gearless or hydraulic drives, and bespoke SS304/glass cabins installed cleanly by certified crews.',
  },
  {
    step: '04',
    duration: 'Lifetime Care',
    title: 'BIS Safety Sign-Off & AMC',
    detail:
      'Full load testing, ARD rescue simulation, Lift Act documentation support, and 24/7 preventive maintenance backed by both Partners.',
  },
];

export const BUYER_FAQS = [
  {
    question:
      'Can a home lift be installed inside an existing bungalow without a deep pit or machine room?',
    answer:
      'Yes. Steller Home Lifts offer low-pit (150–300 mm) and pitless ramp options with a self-supporting glass or steel structure that fits neatly beside an existing staircase and runs on standard single-phase 230V domestic power.',
  },
  {
    question:
      'What happens if there is a sudden power cut while someone is inside the elevator?',
    answer:
      'Every Steller passenger and home elevator includes a built-in Automatic Rescue Device (ARD) with dedicated battery backup. On power failure, the cabin smoothly travels to the nearest floor and opens the doors automatically.',
  },
  {
    question:
      'Do you provide AMC maintenance and spare parts for KONE, Otis, Schindler, or Johnson lifts?',
    answer:
      'Yes. Our Multi-Brand AMC division services and modernizes elevators of any brand across Vadodara, Ahmedabad, Surat, Bharuch, and Gujarat with genuine OEM-grade spares and a 4-hour emergency breakdown SLA.',
  },
  {
    question:
      'How long does elevator delivery and site installation take?',
    answer:
      'After shaft readiness and drawing approval, home villa lift retrofits typically complete on-site fitment in 11–18 working days, while multi-storey residential and hospital MRL installations take 3–6 weeks.',
  },
  {
    question:
      'Do you provide CAD shaft drawings for architects before civil construction starts?',
    answer:
      'Yes. Share your floor count and desired passenger or stretcher capacity, and our engineering desk delivers complimentary BIS IS 14665 compliant shaft, pit, and overhead reaction drawings within 24 hours.',
  },
  {
    question:
      'Which cities and regions does Steller Elevators serve?',
    answer:
      'Headquartered on Waghodia Road, Vadodara, we have rapid service teams across Vadodara, Ahmedabad, Gandhinagar, Surat, Bharuch, Ankleshwar, and Rajkot, alongside turnkey project execution across Maharashtra and India.',
  },
];

export function downloadPartnerVCard(partner: Partner): void {
  const vcard = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${partner.name} - Steller Elevators`,
    `ORG:Steller Elevators`,
    `TITLE:${partner.role}`,
    `TEL;TYPE=WORK,VOICE:${partner.phoneRaw}`,
    `EMAIL;TYPE=WORK:${COMPANY_INFO.email}`,
    `ADR;TYPE=WORK:;;C-201 Shree Siddhnath Platinum, Waghodia Road;Vadodara;Gujarat;390019;India`,
    `URL:https://stellerelevators.in`,
    'END:VCARD',
  ].join('\n');

  const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${partner.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-steller-elevators.vcf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
