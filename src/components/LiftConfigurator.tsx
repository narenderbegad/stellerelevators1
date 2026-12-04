import { useState, useMemo } from 'react';
import {
  Check,
  MessageCircle,
  CalendarCheck,
  Ruler,
  Zap,
  ShieldCheck,
  Gauge,
  Layers,
} from 'lucide-react';
import { PARTNERS, buildWhatsAppUrl } from '../data/stellerData';
import type { LeadPreset } from './LeadCaptureModal';

interface LiftConfiguratorProps {
  onRequestQuote: (preset: LeadPreset) => void;
}

type AppKey =
  | 'home'
  | 'residential'
  | 'hospital'
  | 'goods'
  | 'automobile'
  | 'platform';

interface AppConfig {
  key: AppKey;
  label: string;
  image: string;
  defaultDrive: 'MRL Gearless' | 'Machine Room (MR)' | 'Electro-Hydraulic';
  capacities: string[];
  floors: string[];
  shaftSize: string;
  pitDepth: string;
  overhead: string;
  power: string;
  speed: string;
}

const APP_CONFIGS: Record<AppKey, AppConfig> = {
  home: {
    key: 'home',
    label: 'Home / Villa Lift',
    image: '/images/home-lift.webp',
    defaultDrive: 'MRL Gearless',
    capacities: ['272 kg (4 Persons)', '340 kg (5 Persons)', '408 kg (6 Persons)'],
    floors: ['G+1 (2 Stops)', 'G+2 (3 Stops)', 'G+3 (4 Stops)', 'G+4 (5 Stops)'],
    shaftSize: '1,350 × 1,450 mm',
    pitDepth: '200 – 300 mm (Low-Pit)',
    overhead: '2,850 – 3,200 mm',
    power: 'Single Phase 230V / 3-Phase Optional',
    speed: '0.4 – 1.0 m/s',
  },
  residential: {
    key: 'residential',
    label: 'Residential Tower Lift',
    image: '/images/residential-lift.webp',
    defaultDrive: 'MRL Gearless',
    capacities: [
      '408 kg (6 Persons)',
      '544 kg (8 Persons)',
      '680 kg (10 Persons)',
      '884 kg (13 Persons)',
      '1,020 kg (15 Persons)',
    ],
    floors: [
      'G+4 to G+7 (5–8 Stops)',
      'G+8 to G+14 (9–15 Stops)',
      'G+15 to G+25 (16–26 Stops)',
    ],
    shaftSize: '1,750 × 1,900 mm (8–10P Std)',
    pitDepth: '1,350 – 1,500 mm',
    overhead: '4,200 mm',
    power: 'Three Phase 415V + VVVF + ARD',
    speed: '1.0 – 2.0 m/s',
  },
  hospital: {
    key: 'hospital',
    label: 'Hospital & Stretcher',
    image: '/images/hospital-lift.webp',
    defaultDrive: 'MRL Gearless',
    capacities: [
      '1,020 kg (15 Persons / Stretcher)',
      '1,360 kg (20 Persons / ICU Bed)',
      '1,768 kg (26 Persons / OT Bed)',
    ],
    floors: ['G+2 to G+5', 'G+6 to G+10', 'G+11 to G+15'],
    shaftSize: '1,800 × 2,700 mm (Stretcher Clear)',
    pitDepth: '1,500 mm',
    overhead: '4,400 mm',
    power: 'Three Phase 415V + Closed-Loop ARD',
    speed: '1.0 – 1.75 m/s',
  },
  goods: {
    key: 'goods',
    label: 'Goods / Freight Lift',
    image: '/images/goods-lift.webp',
    defaultDrive: 'Machine Room (MR)',
    capacities: ['1,000 kg (1 Ton)', '2,000 kg (2 Ton)', '3,000 kg (3 Ton)', '5,000 kg (5 Ton)'],
    floors: ['G+1 (2 Stops)', 'G+2 to G+4', 'G+5 to G+8'],
    shaftSize: '2,200 × 2,400 mm (Custom Available)',
    pitDepth: '1,200 – 1,600 mm',
    overhead: '4,200 – 4,800 mm',
    power: 'Three Phase 415V Heavy Duty',
    speed: '0.25 – 0.75 m/s',
  },
  automobile: {
    key: 'automobile',
    label: 'Automobile Car Lift',
    image: '/images/automobile-lift.webp',
    defaultDrive: 'Electro-Hydraulic',
    capacities: ['3,000 kg (Sedan / Compact SUV)', '4,000 kg (Full-Size SUV)', '4,500 kg (EV / Luxury)'],
    floors: ['Basement to Ground (2 Stops)', 'B2 to G+2 (Up to 5 Stops)'],
    shaftSize: '3,200 × 5,800 mm (Drive-In)',
    pitDepth: '600 – 1,000 mm',
    overhead: '3,200 – 3,600 mm',
    power: 'Three Phase Twin-Ram Hydraulic',
    speed: '0.2 – 0.4 m/s',
  },
  platform: {
    key: 'platform',
    label: 'Platform / Wheelchair',
    image: '/images/engineering-mrl.webp',
    defaultDrive: 'Electro-Hydraulic',
    capacities: ['250 kg (1 Wheelchair + Attendant)', '400 kg (Heavy Mobility)'],
    floors: ['Up to 3 m Rise (2 Stops)', 'Up to 6 m Rise (3 Stops)'],
    shaftSize: '1,250 × 1,500 mm (Modular Frame)',
    pitDepth: '0 – 60 mm (Pitless Ramp)',
    overhead: '2,400 mm (Open/Top)',
    power: 'Single Phase 230V + Battery Lowering',
    speed: '0.15 m/s',
  },
};

const CABIN_FINISHES = [
  {
    id: 'champagne-glass',
    name: 'Champagne Gold & Panoramic Glass',
    swatch: 'linear-gradient(135deg, #C5A663 0%, #DFC589 50%, #1B6589 100%)',
    cabinBg: 'from-[#102638] via-[#1B425B] to-[#0B1622]',
    accentBorder: 'border-[#C5A663]',
    badge: 'Villa & Luxury Lobby Favorite',
  },
  {
    id: 'brushed-ss',
    name: 'Architectural Hairline SS304',
    swatch: 'linear-gradient(135deg, #cbd5e1 0%, #94a3b8 55%, #e2e8f0 100%)',
    cabinBg: 'from-slate-700 via-slate-600 to-slate-800',
    accentBorder: 'border-slate-300',
    badge: 'Commercial & Residential Std',
  },
  {
    id: 'rose-mirror',
    name: 'Mirror Etched Brass & Dark Granite',
    swatch: 'linear-gradient(135deg, #1e293b 0%, #C5A663 60%, #475569 100%)',
    cabinBg: 'from-zinc-900 via-stone-800 to-zinc-950',
    accentBorder: 'border-amber-400/70',
    badge: 'Premium Penthouse Spec',
  },
  {
    id: 'clinical-ss',
    name: 'Antimicrobial Matte Steel + Bumper',
    swatch: 'linear-gradient(135deg, #e0f2fe 0%, #93c5fd 50%, #cbd5e1 100%)',
    cabinBg: 'from-sky-900 via-slate-700 to-slate-900',
    accentBorder: 'border-sky-300',
    badge: 'Hospital & Pharma Certified',
  },
];

export function LiftConfigurator({ onRequestQuote }: LiftConfiguratorProps) {
  const [appKey, setAppKey] = useState<AppKey>('home');
  const [capacity, setCapacity] = useState(APP_CONFIGS.home.capacities[1]);
  const [floors, setFloors] = useState(APP_CONFIGS.home.floors[2]);
  const [drive, setDrive] = useState<string>(APP_CONFIGS.home.defaultDrive);
  const [finishId, setFinishId] = useState<string>('champagne-glass');

  const activeConfig = APP_CONFIGS[appKey];
  const activeFinish = useMemo(
    () => CABIN_FINISHES.find((f) => f.id === finishId) || CABIN_FINISHES[0],
    [finishId]
  );

  const handleSelectApp = (key: AppKey) => {
    const cfg = APP_CONFIGS[key];
    setAppKey(key);
    setCapacity(cfg.capacities[0]);
    setFloors(cfg.floors[0]);
    setDrive(cfg.defaultDrive);
    if (key === 'hospital') setFinishId('clinical-ss');
    else if (key === 'home') setFinishId('champagne-glass');
    else setFinishId('brushed-ss');
  };

  const specBrief = [
    `Hello Nikhil / Steller Elevators Team,`,
    `I configured an elevator specification on stellerelevators.in:`,
    `• Application: ${activeConfig.label}`,
    `• Capacity: ${capacity}`,
    `• Floors / Stops: ${floors}`,
    `• Drive System: ${drive}`,
    `• Cabin Finish: ${activeFinish.name}`,
    `Please share CAD shaft details & quotation.`,
  ].join('\n');

  return (
    <section
      id="configurator"
      className="relative overflow-hidden bg-slate-950 py-20 text-white bg-steller-dark-grid"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C5A663]/40 bg-[#C5A663]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#DFC589]">
              Interactive Lift Configurator & Shaft Advisor
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-white">
              Build Your Elevator Specification in 30 Seconds
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-300">
              Inspired by Tier-1 OEM specification desks — select your building type, capacity, and cabin aesthetic to preview BIS IS 14665 shaft dimensions and dispatch specs directly to our partners.
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-300">
            <ShieldCheck className="h-5 w-5 text-[#C5A663] shrink-0" />
            <span>Instant CAD & Site Survey Eligible</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left 7 Columns: Interactive Selector Controls */}
          <div className="lg:col-span-7 space-y-6 rounded-2xl border border-slate-800 bg-slate-900/80 p-6 sm:p-7 backdrop-blur-sm">
            {/* Step 1: Application */}
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#DFC589] mb-3">
                1. Select Elevator Category
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {(Object.keys(APP_CONFIGS) as AppKey[]).map((key) => {
                  const cfg = APP_CONFIGS[key];
                  const selected = key === appKey;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleSelectApp(key)}
                      className={`rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition cursor-pointer ${
                        selected
                          ? 'border-[#C5A663] bg-[#1B6589] text-white shadow-md'
                          : 'border-slate-700 bg-slate-800/70 text-slate-300 hover:border-slate-500 hover:text-white'
                      }`}
                    >
                      {cfg.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Capacity & Floors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-[#DFC589] mb-2">
                  2. Rated Load / Capacity
                </label>
                <div className="space-y-2">
                  {activeConfig.capacities.map((cap) => (
                    <button
                      key={cap}
                      type="button"
                      onClick={() => setCapacity(cap)}
                      className={`w-full flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-medium transition cursor-pointer ${
                        capacity === cap
                          ? 'border-[#C5A663] bg-[#1B6589]/30 text-white'
                          : 'border-slate-700/80 bg-slate-800/50 text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      <span>{cap}</span>
                      {capacity === cap && <Check className="h-4 w-4 text-[#DFC589]" />}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-[#DFC589] mb-2">
                  3. Travel Height / Stops
                </label>
                <div className="space-y-2">
                  {activeConfig.floors.map((fl) => (
                    <button
                      key={fl}
                      type="button"
                      onClick={() => setFloors(fl)}
                      className={`w-full flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-medium transition cursor-pointer ${
                        floors === fl
                          ? 'border-[#C5A663] bg-[#1B6589]/30 text-white'
                          : 'border-slate-700/80 bg-slate-800/50 text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      <span>{fl}</span>
                      {floors === fl && <Check className="h-4 w-4 text-[#DFC589]" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 4: Drive Technology */}
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#DFC589] mb-2.5">
                4. Preferred Drive Technology
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {['MRL Gearless', 'Machine Room (MR)', 'Electro-Hydraulic'].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDrive(d)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition cursor-pointer ${
                      drive === d
                        ? 'border-[#C5A663] bg-[#1B6589] text-white'
                        : 'border-slate-700 bg-slate-800/60 text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    <div>{d}</div>
                    {d === activeConfig.defaultDrive && (
                      <div className="mt-0.5 text-[10px] text-[#DFC589]">
                        ★ Recommended
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 5: Cabin Interior Aesthetic */}
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#DFC589] mb-2.5">
                5. Cabin Architectural Finish
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CABIN_FINISHES.map((finish) => {
                  const selected = finish.id === finishId;
                  return (
                    <button
                      key={finish.id}
                      type="button"
                      onClick={() => setFinishId(finish.id)}
                      className={`flex items-center gap-3 rounded-xl border p-3 text-left transition cursor-pointer ${
                        selected
                          ? 'border-[#C5A663] bg-slate-800 text-white'
                          : 'border-slate-700/80 bg-slate-800/40 text-slate-300 hover:border-slate-500'
                      }`}
                    >
                      <span
                        className="h-8 w-8 rounded-lg shrink-0 border border-white/20"
                        style={{ background: finish.swatch }}
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-bold truncate">{finish.name}</div>
                        <div className="text-[10px] text-slate-400">{finish.badge}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Live Specification Blueprint & Conversion Actions */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#C5A663]/30 bg-gradient-to-b from-slate-900 to-[#0B1622] p-6 sm:p-7 shadow-2xl">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <img
                    src="/images/steller-logo.webp"
                    alt="Steller Elevators"
                    width={28}
                    height={24}
                    className="h-5 w-6 object-contain"
                  />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#DFC589]">
                    Live Engineering Blueprint
                  </span>
                </div>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300 border border-emerald-500/30">
                  ARD Included
                </span>
              </div>

              {/* Visual Cabin & Photo Composite Card */}
              <div
                className={`mt-4 relative overflow-hidden rounded-xl border ${activeFinish.accentBorder} bg-gradient-to-br ${activeFinish.cabinBg} p-4`}
              >
                <div className="flex items-center gap-4">
                  <img
                    src={activeConfig.image}
                    alt={activeConfig.label}
                    width={160}
                    height={120}
                    className="h-24 w-32 rounded-lg object-cover border border-white/15 shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-[11px] uppercase tracking-wider text-[#DFC589] font-semibold">
                      {activeFinish.badge}
                    </div>
                    <h3 className="font-display text-lg font-extrabold text-white leading-tight mt-0.5">
                      {activeConfig.label}
                    </h3>
                    <div className="mt-1 text-xs text-slate-200">{capacity}</div>
                    <div className="text-xs text-slate-300">
                      {floors} • {drive}
                    </div>
                  </div>
                </div>
              </div>

              {/* Technical Spec Readout Grid */}
              <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <Ruler className="h-3.5 w-3.5 text-[#C5A663]" />
                    Typical Shaft Clear
                  </div>
                  <div className="mt-1 font-mono-tech font-semibold text-white">
                    {activeConfig.shaftSize}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <Layers className="h-3.5 w-3.5 text-[#C5A663]" />
                    Pit / Overhead
                  </div>
                  <div className="mt-1 font-mono-tech font-semibold text-white">
                    {activeConfig.pitDepth}
                  </div>
                  <div className="text-[10px] text-slate-400">
                    OH: {activeConfig.overhead}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <Gauge className="h-3.5 w-3.5 text-[#C5A663]" />
                    Rated Speed
                  </div>
                  <div className="mt-1 font-mono-tech font-semibold text-white">
                    {activeConfig.speed}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <Zap className="h-3.5 w-3.5 text-[#C5A663]" />
                    Power Spec
                  </div>
                  <div className="mt-1 font-semibold text-white leading-snug">
                    {activeConfig.power}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-2.5 border-t border-slate-800 pt-5">
              <button
                type="button"
                onClick={() =>
                  onRequestQuote({
                    intent: 'New Elevator Installation',
                    elevatorType: activeConfig.label,
                    floors,
                    notes: `Configured Spec: ${capacity}, Drive: ${drive}, Finish: ${activeFinish.name}.`,
                  })
                }
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#C5A663] px-5 py-3.5 text-sm font-extrabold text-slate-950 hover:bg-[#DFC589] transition cursor-pointer"
              >
                <CalendarCheck className="h-4 w-4" />
                Get Price Quote & Free Site Survey
              </button>

              <a
                href={buildWhatsAppUrl(PARTNERS[1].whatsapp, specBrief)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-600/20 px-5 py-3 text-sm font-bold text-emerald-300 hover:bg-emerald-600/30 transition"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp This Spec to Nikhil Vasava
              </a>
              <p className="text-center text-[11px] text-slate-400">
                Includes complimentary architect shaft CAD layout within 24 hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
