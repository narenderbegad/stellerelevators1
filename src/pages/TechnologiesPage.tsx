import { useState } from 'react';
import {
  CheckCircle2,
  Cpu,
  ShieldAlert,
  Zap,
  CalendarCheck,
  MessageCircle,
  Compass,
} from 'lucide-react';
import {
  DRIVE_TECHNOLOGIES,
  PARTNERS,
  buildWhatsAppUrl,
} from '../data/stellerData';
import type { LeadPreset } from '../components/LeadCaptureModal';

interface TechnologiesPageProps {
  onOpenLeadModal: (preset?: LeadPreset) => void;
}

export function TechnologiesPage({ onOpenLeadModal }: TechnologiesPageProps) {
  const [buildingType, setBuildingType] = useState<'villa' | 'apartment' | 'hospital' | 'warehouse'>('apartment');
  const [floorCount, setFloorCount] = useState<number>(8);

  const recommendedDrive =
    buildingType === 'villa' && floorCount <= 5
      ? 'Electro-Hydraulic or Single-Phase Gearless MRL'
      : buildingType === 'warehouse'
        ? 'Machine Room (MR) Heavy Traction or Twin Hydraulic'
        : floorCount > 22
          ? 'High-Speed Machine Room (MR) Traction'
          : 'Gearless PM MRL with VVVF Drive';

  const recommendedPit =
    buildingType === 'villa' ? '200 – 300 mm' : floorCount > 15 ? '1,500 – 1,800 mm' : '1,350 – 1,500 mm';

  return (
    <div className="bg-slate-50">
      {/* Header */}
      <section className="bg-[#0B1622] py-16 text-white bg-steller-dark-grid">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C5A663]/40 bg-[#C5A663]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#DFC589]">
            <Cpu className="h-3.5 w-3.5" />
            Core Propulsion & Safety Engineering
          </span>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold">
            MRL Gearless, Machine Room & Hydraulic Drives
          </h1>
          <p className="mt-3 max-w-3xl text-sm sm:text-base text-slate-300">
            Every Steller elevator pairs German/European-grade Permanent Magnet traction or precision hydraulic valves with closed-loop VVVF inverters and Automatic Rescue Device (ARD) battery safety.
          </p>
        </div>
      </section>

      {/* Interactive Architect / Engineer Drive Advisor */}
      <section className="mx-auto max-w-7xl px-4 -mt-8 sm:px-6 lg:px-8 relative z-10">
        <div className="rounded-2xl border border-[#1B6589]/30 bg-white p-6 sm:p-8 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1B6589]">
                <Compass className="h-4 w-4" />
                Architect & Builder Drive Advisor
              </div>
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                Not Sure Between MRL, Machine Room, or Hydraulic?
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'villa', label: 'Private Villa' },
                  { id: 'apartment', label: 'Apartment / Office' },
                  { id: 'hospital', label: 'Hospital' },
                  { id: 'warehouse', label: 'Factory / Auto' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setBuildingType(opt.id as typeof buildingType)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition cursor-pointer ${
                      buildingType === opt.id
                        ? 'border-[#1B6589] bg-[#1B6589] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1.5">
                  <span>Number of Floors / Stops</span>
                  <span className="font-mono-tech text-[#1B6589]">
                    G+{floorCount - 1} ({floorCount} Stops)
                  </span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={28}
                  value={floorCount}
                  onChange={(e) => setFloorCount(Number(e.target.value))}
                  className="w-full accent-[#1B6589] cursor-pointer"
                />
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-[#0F3C54] p-6 text-white">
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#DFC589]">
                Recommended System
              </div>
              <div className="mt-1.5 font-display text-xl font-extrabold leading-snug">
                {recommendedDrive}
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3 text-xs border-t border-white/15 pt-3">
                <div>
                  <div className="text-slate-300">Estimated Pit</div>
                  <div className="font-mono-tech font-bold text-[#DFC589]">
                    {recommendedPit}
                  </div>
                </div>
                <div>
                  <div className="text-slate-300">Safety Backup</div>
                  <div className="font-bold text-emerald-300">ARD Standard</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  onOpenLeadModal({
                    intent: 'Architect CAD / Shaft Drawing',
                    floors: `${floorCount} Stops (G+${floorCount - 1})`,
                    notes: `Advisor Recommendation: ${recommendedDrive} for ${buildingType}.`,
                  })
                }
                className="mt-4 w-full rounded-xl bg-[#C5A663] px-4 py-3 text-xs font-extrabold text-slate-950 hover:bg-[#DFC589] transition cursor-pointer"
              >
                Request CAD Shaft Drawing for This Spec
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Drive System Deep Dives */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-10">
        {DRIVE_TECHNOLOGIES.map((tech) => (
          <div
            key={tech.id}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto">
              <img
                src={tech.image}
                alt={tech.name}
                width={600}
                height={450}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#1B6589]">
                  {tech.shortName} Architecture
                </div>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {tech.name}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {tech.summary}
                </p>

                <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3 rounded-xl bg-slate-50 p-4 border border-slate-200 text-xs">
                  <div>
                    <div className="text-slate-500">Speed</div>
                    <div className="font-mono-tech font-bold text-slate-900 mt-0.5">
                      {tech.speed}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500">Load Capacity</div>
                    <div className="font-mono-tech font-bold text-slate-900 mt-0.5">
                      {tech.capacity}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500">Max Travel</div>
                    <div className="font-mono-tech font-bold text-slate-900 mt-0.5">
                      {tech.maxTravel}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500">Pit Depth</div>
                    <div className="font-mono-tech font-bold text-slate-900 mt-0.5">
                      {tech.pitDepth}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500">Overhead</div>
                    <div className="font-mono-tech font-bold text-slate-900 mt-0.5">
                      {tech.overhead}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500">Machine Room</div>
                    <div className="font-bold text-slate-900 mt-0.5">
                      {tech.machineRoom}
                    </div>
                  </div>
                </div>

                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                  {tech.advantages.map((adv) => (
                    <li key={adv} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#1B6589] shrink-0 mt-0.5" />
                      <span>{adv}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={() =>
                    onOpenLeadModal({
                      intent: 'New Elevator Installation',
                      notes: `Interested in ${tech.name} system.`,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1B6589] px-5 py-3 text-xs font-bold text-white hover:bg-[#0F3C54] transition cursor-pointer"
                >
                  <CalendarCheck className="h-4 w-4" />
                  Consult Engineer on {tech.shortName}
                </button>
                <a
                  href={buildWhatsAppUrl(
                    PARTNERS[0].whatsapp,
                    `Hello Sanjay, I would like technical advice regarding ${tech.name} shaft specs.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-3 text-xs font-bold text-slate-800 hover:border-[#128C7E] transition"
                >
                  <MessageCircle className="h-4 w-4 text-[#128C7E]" />
                  Ask Sanjay Thakarda
                </a>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Safety Architecture Strip */}
      <section className="bg-white border-t border-slate-200 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              Standard Safety Architecture on Every Steller Lift
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Never sold as “optional extras” — critical passenger protection comes factory-integrated.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <Zap className="h-7 w-7 text-[#1B6589]" />
              <h3 className="mt-3 font-display text-base font-bold text-slate-900">
                Automatic Rescue Device (ARD)
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                In sudden grid blackouts, onboard backup power smoothly drives the cabin to the nearest landing and opens doors automatically so nobody stays trapped.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <ShieldAlert className="h-7 w-7 text-[#1B6589]" />
              <h3 className="mt-3 font-display text-base font-bold text-slate-900">
                Full-Height Infrared Door Curtains
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Over 150 invisible infrared beams scan the entire door opening height, instantly reversing doors if a child, wheelchair, or trolley enters.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <Cpu className="h-7 w-7 text-[#1B6589]" />
              <h3 className="mt-3 font-display text-base font-bold text-slate-900">
                Overspeed Governor & Load Sensor
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Mechanical bi-directional safety gear engages instantaneously on rope overspeed, paired with digital load-weighing overload protection.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
