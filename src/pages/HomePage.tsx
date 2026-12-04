import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  PhoneCall,
  MessageCircle,
  Quote,
  SlidersHorizontal,
  ShieldCheck,
  Zap,
  Clock,
  ChevronDown,
  UserPlus,
} from 'lucide-react';
import {
  BUYER_FAQS,
  ELEVATOR_SERVICES,
  PARTNERS,
  SHOWCASE_PROJECTS,
  TESTIMONIALS,
  TURNKEY_PROCESS,
  buildWhatsAppUrl,
  downloadPartnerVCard,
} from '../data/stellerData';
import type { LeadPreset } from '../components/LeadCaptureModal';
import { LiftConfigurator } from '../components/LiftConfigurator';
import { Reveal } from '../components/Reveal';

interface HomePageProps {
  onOpenLeadModal: (preset?: LeadPreset) => void;
}

interface ShaftStop {
  floorCode: string;
  label: string;
  title: string;
  specLine: string;
  image: string;
  elevatorType: string;
  carTopPercent: number;
}

const SHAFT_STOPS: ShaftStop[] = [
  {
    floorCode: 'PH',
    label: 'Sky Atrium',
    title: 'Panoramic Glass & Brass Dual Elevators',
    specLine: 'Gearless PMSM • 2.50 m/s • ±1.5 mm Leveling',
    image: '/images/hero-elevator.webp',
    elevatorType: 'Residential Lift',
    carTopPercent: 10,
  },
  {
    floorCode: '08',
    label: 'ICU & Care',
    title: 'Antimicrobial Hospital & Stretcher Lifts',
    specLine: 'Up to 26 Persons • Zero-Jerk VVVF • Code-Blue',
    image: '/images/hospital-lift.webp',
    elevatorType: 'Hospital & Stretcher Lift',
    carTopPercent: 36,
  },
  {
    floorCode: '02',
    label: 'Villa Home',
    title: 'Single-Phase Panoramic Home Lifts',
    specLine: '200 mm Low Pit • <48 dB Acoustic Cabin',
    image: '/images/home-lift.webp',
    elevatorType: 'Home Lift',
    carTopPercent: 62,
  },
  {
    floorCode: 'B1',
    label: 'Auto & Cargo',
    title: 'Twin-Ram Hydraulic Car & Goods Lifts',
    specLine: 'Up to 5,000 kg • Drive-Through Parking Bay',
    image: '/images/automobile-lift.webp',
    elevatorType: 'Automobile Lift',
    carTopPercent: 86,
  },
];

export function HomePage({ onOpenLeadModal }: HomePageProps) {
  const [stopIdx, setStopIdx] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [liftsCount, setLiftsCount] = useState(650);
  const [yearsCount, setYearsCount] = useState(12);

  // Subtle count-up animation for Hero KPIs on mount
  useEffect(() => {
    const start = performance.now();
    const duration = 900;
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setLiftsCount(Math.round(520 + 130 * eased));
      setYearsCount(Math.round(6 + 6 * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Preload all interactive switcher images silently so floor/series switches are instant (0ms lag)
  useEffect(() => {
    const urls = new Set<string>([
      ...SHAFT_STOPS.map((s) => s.image),
      ...ELEVATOR_SERVICES.map((s) => s.image),
    ]);
    urls.forEach((src) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
    });
  }, []);

  // Gentle auto-tour of the elevator shaft until user manually selects a floor
  useEffect(() => {
    if (!autoCycle) return;
    const timer = window.setInterval(() => {
      setStopIdx((prev) => (prev + 1) % SHAFT_STOPS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [autoCycle]);

  const handleSelectFloor = (idx: number) => {
    setAutoCycle(false);
    setStopIdx(idx);
  };

  const activeStop = SHAFT_STOPS[stopIdx];
  const activeService = ELEVATOR_SERVICES[activeServiceIdx];
  const activeProject = SHOWCASE_PROJECTS[activeProjectIdx];

  return (
    <div className="bg-[#050A12] text-white">
      {/* 1. MONOLITHIC ARCHITECTURAL HERO WITH LIVING VERTICAL SHAFT SIMULATOR */}
      <section className="relative overflow-hidden bg-[#050A12]">
        <div className="pointer-events-none absolute inset-0 mx-auto max-w-7xl">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/8 to-transparent" />
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#C5A663]/15 to-transparent hidden lg:block" />
          <div className="absolute right-8 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/8 to-transparent" />
        </div>
        <div
          className="animate-glow-breathe pointer-events-none absolute -top-32 right-0 h-[600px] w-[600px] rounded-full opacity-25 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(27,101,137,0.85) 0%, rgba(197,166,99,0.28) 45%, transparent 72%)',
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left 6 Columns: Editorial Power Typography */}
            <div className="lg:col-span-6 space-y-8">
              <div className="inline-flex items-center gap-3">
                <img
                  src="/images/steller-logo.webp"
                  alt="Steller Elevators Emblem"
                  width={26}
                  height={22}
                  decoding="async"
                  className="h-5 w-6 object-contain"
                />
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#DFC589]">
                  India’s Precision Vertical Mobility
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.2rem] font-extrabold leading-[1.01] tracking-tight text-white">
                Vertical
                <br />
                Mobility,{' '}
                <span className="bg-gradient-to-r from-[#DFC589] via-[#fff2c6] to-[#C5A663] bg-clip-text text-transparent">
                  Elevated.
                </span>
              </h1>

              <p className="max-w-lg text-base sm:text-lg leading-relaxed text-slate-300">
                Engineered in Vadodara for India’s defining residences, hospitals, and commercial skylines — combining Gearless PMSM acoustics with direct Co-Founder accountability.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#configurator"
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#C5A663] to-[#DFC589] px-7 py-4 text-sm font-extrabold text-slate-950 shadow-[0_0_32px_rgba(197,166,99,0.3)] hover:shadow-[0_0_44px_rgba(223,197,137,0.5)] hover:-translate-y-0.5 transition"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  Configure Your Lift
                </a>
                <button
                  type="button"
                  onClick={() =>
                    onOpenLeadModal({
                      intent: 'New Elevator Installation',
                      elevatorType: activeStop.elevatorType,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 py-4 text-sm font-bold text-white hover:border-[#C5A663]/60 hover:bg-white/10 transition cursor-pointer"
                >
                  Book Free Site Survey
                  <ArrowUpRight className="h-4 w-4 text-[#DFC589]" />
                </button>
              </div>

              {/* Clean Animated Architectural Metrics */}
              <div className="flex flex-wrap items-center gap-x-9 gap-y-4 pt-6 border-t border-white/10">
                <div>
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                    {liftsCount}+
                  </div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-widest text-slate-400 mt-1">
                    Active Installations
                  </div>
                </div>
                <div>
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#DFC589] tabular-nums">
                    {yearsCount}+ Yrs
                  </div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-widest text-slate-400 mt-1">
                    Since 2014
                  </div>
                </div>
                <div>
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-emerald-400">
                    4-Hr SLA
                  </div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-widest text-slate-400 mt-1">
                    24/7 AMC Rescue
                  </div>
                </div>
              </div>
            </div>

            {/* Right 6 Columns: Kinetic Vertical Shaft & Cabin Viewport */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 rounded-[2rem] border border-white/12 bg-gradient-to-b from-[#0A1624] to-[#050A12] p-3 shadow-[0_30px_90px_rgba(0,0,0,0.75)]">
                {/* Tactile Elevator Floor Rail with Laser Pulse */}
                <div className="order-2 sm:order-1 sm:col-span-3 relative flex flex-col justify-between rounded-2xl bg-[#040810] p-2.5 border border-white/5 overflow-hidden">
                  <div className="hidden sm:block pointer-events-none absolute left-4 top-6 bottom-6 w-px bg-white/15" />
                  <div className="hidden sm:block pointer-events-none absolute left-[15px] top-6 h-16 w-[3px] rounded-full bg-gradient-to-b from-transparent via-sky-400/75 to-transparent animate-shaft-scan" />
                  <div
                    className="hidden sm:block pointer-events-none absolute left-[11px] h-7 w-2.5 rounded-full bg-gradient-to-b from-[#DFC589] to-[#C5A663] shadow-[0_0_16px_rgba(223,197,137,0.9)] transition-all duration-700 ease-out"
                    style={{ top: `calc(${activeStop.carTopPercent}% - 12px)` }}
                  />

                  <div className="relative z-10 grid grid-cols-4 sm:flex sm:flex-col justify-between h-full gap-1.5 sm:pl-4">
                    {SHAFT_STOPS.map((stop, idx) => {
                      const active = idx === stopIdx;
                      return (
                        <button
                          key={stop.floorCode}
                          type="button"
                          onClick={() => handleSelectFloor(idx)}
                          className={`rounded-xl px-2.5 py-2.5 text-center sm:text-left transition cursor-pointer ${
                            active
                              ? 'bg-[#1B6589]/85 text-white ring-1 ring-[#C5A663]/60'
                              : 'text-slate-400 hover:bg-white/5 hover:text-white'
                          }`}
                        >
                          <div className="flex items-center justify-center sm:justify-between gap-1">
                            <span
                              className={`font-mono-tech text-xs font-bold ${
                                active ? 'text-[#DFC589]' : 'text-slate-300'
                              }`}
                            >
                              {stop.floorCode}
                            </span>
                            {active && (
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            )}
                          </div>
                          <div className="text-[10px] truncate mt-0.5">{stop.label}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Unobstructed Cabin Showcase with Smooth Crossfade */}
                <div className="order-1 sm:order-2 sm:col-span-9 relative aspect-[4/3] sm:aspect-[16/12] overflow-hidden rounded-2xl bg-[#040810]">
                  <img
                    key={activeStop.image}
                    src={activeStop.image}
                    alt={activeStop.title}
                    width={1200}
                    height={900}
                    fetchPriority={stopIdx === 0 ? 'high' : 'auto'}
                    decoding="async"
                    className="h-full w-full object-cover animate-cabin-fade"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040810] via-[#040810]/20 to-transparent" />

                  <div className="absolute bottom-5 left-5 right-5">
                    <div className="font-mono-tech text-[11px] text-[#DFC589]">
                      {activeStop.floorCode} • {activeStop.specLine}
                    </div>
                    <h2 className="mt-1 font-display text-lg sm:text-2xl font-bold text-white leading-snug">
                      {activeStop.title}
                    </h2>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BESPOKE INTERACTIVE ARCHITECTURAL SOLUTION STUDIO */}
      <section className="border-t border-white/10 bg-[#070E18] py-24">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-[0.25em] text-[#DFC589]">
                08 ENGINEERED SERIES
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold text-white">
                Select Your Vertical System
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#DFC589] hover:text-white transition shrink-0"
            >
              Explore Full Specification Matrix
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left 5 Cols: Sleek Interactive Typographic Index */}
            <div className="lg:col-span-5 flex flex-col justify-between divide-y divide-white/10 border-y border-white/10">
              {ELEVATOR_SERVICES.map((svc, idx) => {
                const isActive = idx === activeServiceIdx;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onMouseEnter={() => setActiveServiceIdx(idx)}
                    onClick={() => setActiveServiceIdx(idx)}
                    className={`group flex items-center justify-between gap-4 py-4 px-3 text-left transition cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-[#1B6589]/30 to-transparent'
                        : 'hover:bg-white/[0.03]'
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span
                        className={`font-mono-tech text-xs font-bold transition ${
                          isActive ? 'text-[#DFC589]' : 'text-slate-500 group-hover:text-slate-300'
                        }`}
                      >
                        {svc.code}
                      </span>
                      <div className="min-w-0">
                        <div
                          className={`font-display text-base sm:text-lg font-bold truncate transition ${
                            isActive ? 'text-white' : 'text-slate-300 group-hover:text-white'
                          }`}
                        >
                          {svc.shortTitle}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">
                          {svc.capacityRange}
                        </div>
                      </div>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        isActive
                          ? 'text-[#DFC589] translate-x-1'
                          : 'text-slate-600 group-hover:text-slate-300'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right 7 Cols: Monumental Framed Preview + Live Engineering Telemetry */}
            <div className="lg:col-span-7 flex flex-col justify-between overflow-hidden rounded-3xl border border-white/12 bg-[#040810] shadow-2xl">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  key={activeService.id}
                  src={activeService.image}
                  alt={activeService.title}
                  width={900}
                  height={560}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover animate-cabin-fade"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040810] via-[#040810]/25 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6">
                  <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[#DFC589]">
                    {activeService.code} • {activeService.category}
                  </span>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-white">
                    {activeService.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-7 space-y-6">
                <p className="text-sm leading-relaxed text-slate-300">
                  {activeService.description}
                </p>

                <div className="grid grid-cols-3 gap-4 border-y border-white/10 py-4 text-xs">
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase text-slate-500">
                      Capacity
                    </div>
                    <div className="mt-1 font-semibold text-white">
                      {activeService.capacityRange}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase text-slate-500">
                      Speed
                    </div>
                    <div className="mt-1 font-semibold text-white">
                      {activeService.speedRange}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase text-slate-500">
                      Pit Spec
                    </div>
                    <div className="mt-1 font-semibold text-[#DFC589]">
                      {activeService.pitRequirement}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLeadModal({
                        intent: 'New Elevator Installation',
                        elevatorType: activeService.shortTitle,
                      })
                    }
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C5A663] to-[#DFC589] px-6 py-3 text-xs font-extrabold text-slate-950 hover:brightness-105 transition cursor-pointer"
                  >
                    Request {activeService.shortTitle} Quote
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <Link
                    to={`/services#${activeService.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-5 py-3 text-xs font-bold text-white hover:bg-white/10 transition"
                  >
                    Full Technical Sheet
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. ASYMMETRICAL ARCHITECTURAL BENTO — ENGINEERING EDGE */}
      <section className="bg-[#F4F6F9] py-24 text-slate-900">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.24em] text-[#1B6589]">
              Tier-1 Engineering Standard
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold text-slate-950">
              Crafted to Benchmark India’s Top OEMs
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Tall Left Feature Image Panel */}
            <div className="group lg:col-span-7 relative overflow-hidden rounded-3xl bg-[#050A12] text-white min-h-[420px] flex flex-col justify-end p-8 shadow-xl">
              <img
                src="/images/engineering-mrl.webp"
                alt="Gearless Permanent Magnet MRL Hoistway Engineering"
                width={900}
                height={675}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover opacity-55 group-hover:scale-105 transition duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050A12] via-[#050A12]/45 to-transparent" />
              <div className="relative z-10 max-w-lg">
                <div className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#DFC589] uppercase tracking-widest">
                  <Zap className="h-4 w-4" />
                  Gearless PMSM + Regenerative VVVF
                </div>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold">
                  Up to 50% Lower Power Draw. Zero Machine Room.
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  Compact permanent-magnet traction eliminates gear oil, cuts rooftop civil construction, and delivers silent, ±1.5 mm closed-loop leveling.
                </p>
                <Link
                  to="/technologies"
                  className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-[#DFC589] hover:text-white transition"
                >
                  Compare MRL, MR & Hydraulic Drives
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right 2 Stacked Contrasting Architectural Panels */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="flex-1 rounded-3xl border border-slate-200 bg-white p-8 flex flex-col justify-between shadow-xs hover:shadow-lg transition">
                <div>
                  <ShieldCheck className="h-8 w-8 text-[#1B6589]" />
                  <h3 className="mt-4 font-display text-2xl font-extrabold text-slate-950">
                    BIS IS 14665 & ARD Standard
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Every Steller cabin includes an Automatic Rescue Device (ARD), 150+ beam infrared light curtains, and overspeed mechanical safety gear by default.
                  </p>
                </div>
                <div className="mt-5 font-mono-tech text-xs font-bold text-[#1B6589]">
                  100% PASSENGER SAFETY RECORD SINCE 2014
                </div>
              </div>

              <div className="flex-1 rounded-3xl bg-[#0F3C54] p-8 text-white flex flex-col justify-between shadow-lg hover:bg-[#134a68] transition">
                <div>
                  <Clock className="h-8 w-8 text-[#DFC589]" />
                  <h3 className="mt-4 font-display text-2xl font-extrabold">
                    Multi-Brand 4-Hr AMC SLA
                  </h3>
                  <p className="mt-2 text-sm text-sky-100 leading-relaxed">
                    Stuck with slow OEM maintenance? Our technicians service and modernize lifts of any brand with genuine spares and transparent pricing.
                  </p>
                </div>
                <Link
                  to="/amc"
                  className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-[#DFC589] hover:text-white transition"
                >
                  Book Free 28-Point Safety Audit
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 4. INTERACTIVE LIFT CONFIGURATOR */}
      <LiftConfigurator onRequestQuote={onOpenLeadModal} />

      {/* 5. CO-FOUNDERS COMMAND, TURNKEY PROCESS & CLIENT FAQS */}
      <section className="bg-white py-24 text-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-24">
          {/* Two Managing Partners Editorial Spread */}
          <Reveal className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl shadow-2xl">
                <img
                  src="/images/engineers-team.webp"
                  alt="Steller Elevators senior engineering inspection team"
                  width={600}
                  height={450}
                  loading="lazy"
                  decoding="async"
                  className="w-full object-cover aspect-[4/3] hover:scale-105 transition duration-700 ease-out"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-7">
              <div>
                <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.22em] text-[#1B6589]">
                  Direct Partner Ownership
                </span>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-slate-950">
                  Backed Personally by Two Engineers — Not a Call Center
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  From your first CAD shaft review to handing over the keys and 24/7 AMC coverage, both Co-Founders remain directly reachable.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {PARTNERS.map((partner) => (
                  <div
                    key={partner.id}
                    className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 hover:border-[#1B6589]/40 hover:shadow-md transition"
                  >
                    <div className="font-mono-tech text-[10px] font-bold uppercase tracking-wider text-[#1B6589]">
                      {partner.badge}
                    </div>
                    <div className="mt-1 font-display text-xl font-extrabold text-slate-950">
                      {partner.name}
                    </div>
                    <p className="mt-1 text-xs text-slate-500">{partner.specialty}</p>
                    <div className="mt-4 flex items-center gap-2">
                      <a
                        href={`tel:${partner.phoneRaw}`}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0F3C54] px-3 py-2.5 text-xs font-bold text-white hover:bg-[#1B6589] transition"
                      >
                        <PhoneCall className="h-3.5 w-3.5 text-[#DFC589]" />
                        {partner.phoneDisplay}
                      </a>
                      <a
                        href={buildWhatsAppUrl(
                          partner.whatsapp,
                          `Hello ${partner.name}, I would like to speak regarding an elevator project.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`WhatsApp ${partner.name}`}
                        className="inline-flex items-center justify-center rounded-xl bg-[#128C7E] p-2.5 text-white hover:bg-[#0e7065] transition"
                      >
                        <MessageCircle className="h-4 w-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => downloadPartnerVCard(partner)}
                        title={`Save ${partner.name} Contact`}
                        aria-label={`Save ${partner.name} contact card`}
                        className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white p-2.5 text-slate-700 hover:border-[#1B6589] hover:text-[#1B6589] transition cursor-pointer"
                      >
                        <UserPlus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Interactive Featured Installations Split Showcase */}
          <Reveal className="rounded-3xl bg-[#050A12] p-6 sm:p-10 text-white">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#DFC589]">
                  Deployed Across Gujarat & India
                </span>
                <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold">
                  Signature Installations
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {SHOWCASE_PROJECTS.map((proj, idx) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => setActiveProjectIdx(idx)}
                    className={`rounded-full px-4 py-1.5 text-xs font-bold transition cursor-pointer ${
                      idx === activeProjectIdx
                        ? 'bg-[#C5A663] text-slate-950'
                        : 'border border-white/15 text-slate-300 hover:text-white'
                    }`}
                  >
                    {proj.city}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 overflow-hidden rounded-2xl aspect-[16/10]">
                <img
                  key={activeProject.id}
                  src={activeProject.image}
                  alt={activeProject.title}
                  width={800}
                  height={500}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover animate-cabin-fade"
                />
              </div>
              <div className="lg:col-span-6 space-y-4">
                <div className="font-mono-tech text-xs text-[#DFC589]">
                  {activeProject.sector} • {activeProject.unitsInstalled}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold">
                  {activeProject.title}
                </h3>
                <p className="text-sm text-slate-300">{activeProject.liftType}</p>
                <p className="font-mono-tech text-xs text-slate-400">
                  {activeProject.specs}
                </p>
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-semibold text-emerald-300">
                  {activeProject.outcome}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Client Voices */}
          <Reveal className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 p-7 flex flex-col justify-between hover:shadow-md transition"
              >
                <div>
                  <Quote className="h-6 w-6 text-[#C5A663]/70 mb-4" />
                  <p className="text-sm leading-relaxed text-slate-700">
                    “{item.quote}”
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <div className="font-display text-sm font-bold text-slate-950">
                    {item.author}
                  </div>
                  <div className="text-xs text-slate-500">
                    {item.designation}, {item.company}
                  </div>
                </div>
              </div>
            ))}
          </Reveal>

          {/* 4-Step Turnkey Installation Process */}
          <Reveal className="border-t border-slate-200 pt-20">
            <div className="max-w-2xl mb-12">
              <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.22em] text-[#1B6589]">
                Transparent Turnkey Delivery
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-slate-950">
                From Site Inspection to Handover — Step by Step
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {TURNKEY_PROCESS.map((item) => (
                <div key={item.step} className="relative space-y-2.5">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <span className="font-mono-tech text-2xl font-extrabold text-[#1B6589]">
                      {item.step}
                    </span>
                    <span className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[#C5A663]">
                      {item.duration}
                    </span>
                  </div>
                  <h3 className="pt-1 font-display text-lg font-bold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-600">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Client-Focused Buyer FAQs (Aligned with Google FAQPage Schema) */}
          <Reveal className="border-t border-slate-200 pt-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-4 space-y-3">
                <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.22em] text-[#1B6589]">
                  Common Client Questions
                </span>
                <h2 className="font-display text-3xl font-extrabold text-slate-950">
                  Answers Before You Build
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Clear guidance on low-pit home lifts, power-cut safety, multi-brand AMC rates, and CAD shaft specs across Gujarat &amp; India.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onOpenLeadModal({ intent: 'New Elevator Installation' })
                  }
                  className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#0F3C54] px-5 py-3 text-xs font-bold text-white hover:bg-[#1B6589] transition cursor-pointer"
                >
                  Ask Our Engineers Directly
                  <ArrowRight className="h-3.5 w-3.5 text-[#DFC589]" />
                </button>
              </div>

              <div className="lg:col-span-8 divide-y divide-slate-200 border-y border-slate-200">
                {BUYER_FAQS.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={faq.question} className="py-4">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                      >
                        <span className="font-display text-base font-bold text-slate-950">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#1B6589] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-2.5 pr-8 text-sm leading-relaxed text-slate-600">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
