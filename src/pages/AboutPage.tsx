import {
  Award,
  CheckCircle2,
  MapPin,
  PhoneCall,
  MessageCircle,
  ShieldCheck,
  Building2,
} from 'lucide-react';
import {
  COMPANY_INFO,
  PARTNERS,
  SHOWCASE_PROJECTS,
  buildWhatsAppUrl,
} from '../data/stellerData';
import type { LeadPreset } from '../components/LeadCaptureModal';

interface AboutPageProps {
  onOpenLeadModal: (preset?: LeadPreset) => void;
}

const TIMELINE = [
  {
    year: '2014',
    title: 'Founded in Vadodara',
    desc: 'Co-founders Sanjay C. Thakarda & Nikhil M. Vasava established Steller Elevators with a focus on precision electrical & mechanical lift safety.',
  },
  {
    year: '2017',
    title: '100+ Residential & Hospital Installations',
    desc: 'Expanded engineering crews across Central Gujarat, delivering high-uptime stretcher and apartment elevators.',
  },
  {
    year: '2020',
    title: 'Gearless MRL & Heavy Hydraulic Division',
    desc: 'Introduced European-spec PMSM gearless MRL drives, low-pit panoramic home lifts, and synchronized twin-ram automobile lifts.',
  },
  {
    year: '2023',
    title: '500+ Installations Milestone & Multi-Brand AMC',
    desc: 'Crossed 500 operational elevators and launched dedicated 4-hour SLA multi-brand maintenance teams.',
  },
  {
    year: '2026',
    title: '650+ Lifts & Pan-India Commercial Execution',
    desc: 'Serving luxury villas, group housing townships, hospitals, and industrial hubs across Gujarat, Maharashtra & India.',
  },
];

export function AboutPage({ onOpenLeadModal }: AboutPageProps) {
  return (
    <div className="bg-slate-50">
      {/* Header */}
      <section className="bg-[#0B1622] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#C5A663]/40 bg-[#C5A663]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#DFC589]">
                Est. 2014 • 12+ Years • 650+ Installations
              </span>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold leading-tight">
                Driven by Engineering. Accountable to Every Passenger.
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Headquartered on Waghodia Road, Vadodara, Steller Elevators was founded on a simple promise: deliver the engineering rigor, cabin aesthetics, and BIS safety standards of India’s top multinational elevator brands—backed by direct Co-Founder ownership and responsive regional execution.
              </p>
            </div>
            <div className="lg:col-span-5">
              <img
                src="/images/engineers-team.webp"
                alt="Steller Elevators Senior Engineering Inspection"
                width={600}
                height={450}
                className="rounded-2xl border border-white/15 object-cover aspect-[4/3] shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Two Managing Partners Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1B6589]">
            Leadership & Direct Accountability
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900">
            Meet the Managing Partners
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Every new installation and annual maintenance contract is personally overseen by our two partners.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PARTNERS.map((partner) => (
            <div
              key={partner.id}
              className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#1B6589]/10 px-3 py-1 text-xs font-bold text-[#1B6589]">
                    <Award className="h-3.5 w-3.5" />
                    {partner.badge}
                  </div>
                  <img
                    src="/images/steller-logo.webp"
                    alt="Steller Elevators"
                    width={36}
                    height={30}
                    className="h-7 w-8 object-contain"
                  />
                </div>
                <h3 className="mt-3 font-display text-2xl font-extrabold text-slate-900">
                  {partner.name}
                </h3>
                <div className="text-xs font-semibold text-[#C5A663] uppercase tracking-wider mt-0.5">
                  {partner.role}
                </div>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {partner.specialty}. Directly accessible for architectural shaft reviews, site feasibility inspections, and priority service escalations.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
                <a
                  href={`tel:${partner.phoneRaw}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0F3C54] px-4 py-3 text-xs font-bold text-white hover:bg-[#1B6589] transition"
                >
                  <PhoneCall className="h-4 w-4 text-[#DFC589]" />
                  {partner.phoneDisplay}
                </a>
                <a
                  href={buildWhatsAppUrl(
                    partner.whatsapp,
                    `Hello ${partner.name}, I visited stellerelevators.in and would like to connect.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#128C7E] px-4 py-3 text-xs font-bold text-white hover:bg-[#0e7065] transition"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Direct
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Growth Timeline */}
      <section className="bg-white border-y border-slate-200 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#1B6589]">
                2014 – 2026 Engineering Journey
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900">
                Over a Decade of Zero-Compromise Lift Safety
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3.5 py-2 rounded-xl">
              <ShieldCheck className="h-4 w-4" />
              100% Passenger Safety Record
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {TIMELINE.map((item) => (
              <div
                key={item.year}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
              >
                <div className="font-mono-tech text-2xl font-extrabold text-[#1B6589]">
                  {item.year}
                </div>
                <h3 className="mt-2 font-display text-base font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Geographic Coverage & Featured Installations */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#0F3C54] p-7 sm:p-10 text-white mb-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#DFC589]">
                <MapPin className="h-4 w-4" />
                Active Service & Project Footprint
              </div>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold">
                Headquartered in Vadodara, Delivering Across India
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {COMPANY_INFO.coverageCities.map((city) => (
                  <span
                    key={city}
                    className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-slate-100 border border-white/10"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenLeadModal({ intent: 'New Elevator Installation' })}
              className="rounded-xl bg-[#C5A663] px-6 py-3.5 text-sm font-extrabold text-slate-950 hover:bg-[#DFC589] transition shrink-0 cursor-pointer"
            >
              Discuss a Project in Your City
            </button>
          </div>
        </div>

        <h3 className="font-display text-2xl font-extrabold text-slate-900 mb-6 flex items-center gap-2">
          <Building2 className="h-6 w-6 text-[#1B6589]" />
          Representative Project Portfolio
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SHOWCASE_PROJECTS.map((proj) => (
            <div
              key={proj.id}
              className="flex flex-col sm:flex-row overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
            >
              <img
                src={proj.image}
                alt={proj.title}
                width={260}
                height={200}
                className="h-48 sm:h-auto sm:w-52 object-cover shrink-0"
              />
              <div className="p-5 flex flex-col justify-between">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#1B6589]">
                    {proj.city} • {proj.unitsInstalled}
                  </div>
                  <h4 className="mt-1 font-display text-lg font-extrabold text-slate-900">
                    {proj.title}
                  </h4>
                  <p className="mt-1 text-xs text-slate-600">{proj.liftType}</p>
                  <p className="mt-1 text-xs text-slate-500">{proj.specs}</p>
                </div>
                <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{proj.outcome}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
