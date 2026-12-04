import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  CheckCircle2,
  MessageCircle,
  CalendarCheck,
  ShieldCheck,
  Ruler,
  Gauge,
} from 'lucide-react';
import {
  ELEVATOR_SERVICES,
  PARTNERS,
  buildWhatsAppUrl,
} from '../data/stellerData';
import type { LeadPreset } from '../components/LeadCaptureModal';

interface ServicesPageProps {
  onOpenLeadModal: (preset?: LeadPreset) => void;
}

const CATEGORIES = [
  'All',
  'Residential',
  'Commercial & Healthcare',
  'Industrial & Auto',
  'Specialty',
] as const;

export function ServicesPage({ onOpenLeadModal }: ServicesPageProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>('All');
  const { hash } = useLocation();
  const [prevHash, setPrevHash] = useState(hash);

  if (hash !== prevHash) {
    setPrevHash(hash);
    if (hash) {
      setSelectedCategory('All');
    }
  }

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [hash]);

  const filteredServices =
    selectedCategory === 'All'
      ? ELEVATOR_SERVICES
      : ELEVATOR_SERVICES.filter((s) => s.category === selectedCategory);

  return (
    <div className="bg-slate-50">
      {/* Header */}
      <section className="bg-[#0F3C54] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C5A663]/40 bg-[#C5A663]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#DFC589]">
            8 Specialized Vertical Mobility Lines
          </span>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold">
            Engineered Elevator Solutions for Every Structure
          </h1>
          <p className="mt-3 max-w-3xl text-sm sm:text-base text-slate-200">
            Every lift category on our roster is built to BIS IS 14665 & EN 81 safety norms — customizable in shaft size, cabin finish, and drive technology.
          </p>

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#C5A663] text-slate-950'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Cards */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
        {filteredServices.map((svc, idx) => (
          <article
            key={svc.id}
            id={svc.slug}
            className="scroll-mt-28 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div
                className={`lg:col-span-5 relative aspect-[4/3] lg:aspect-auto ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <img
                  src={svc.image}
                  alt={svc.title}
                  width={600}
                  height={450}
                  className="h-full w-full object-cover"
                />
                <div className="absolute left-4 top-4 rounded-xl bg-[#0F3C54]/90 px-3 py-1.5 text-xs font-bold text-[#DFC589] backdrop-blur-xs">
                  {svc.code} • {svc.category}
                </div>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B6589]">
                      <ShieldCheck className="h-4 w-4" />
                      {svc.compliance}
                    </span>
                    <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                      {svc.stopsRange}
                    </span>
                  </div>

                  <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                    {svc.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {svc.description}
                  </p>

                  {/* Quick Spec Matrix */}
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-xl bg-slate-50 p-3.5 border border-slate-200 text-xs">
                    <div>
                      <div className="text-slate-500 font-medium">Capacity</div>
                      <div className="mt-0.5 font-bold text-slate-900">
                        {svc.capacityRange}
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-1 text-slate-500 font-medium">
                        <Gauge className="h-3.5 w-3.5 text-[#1B6589]" />
                        Speed Range
                      </div>
                      <div className="mt-0.5 font-bold text-slate-900">
                        {svc.speedRange}
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-1 text-slate-500 font-medium">
                        <Ruler className="h-3.5 w-3.5 text-[#1B6589]" />
                        Pit Requirement
                      </div>
                      <div className="mt-0.5 font-bold text-slate-900">
                        {svc.pitRequirement}
                      </div>
                    </div>
                  </div>

                  {/* Key Features + Ideal For */}
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                        Key Engineering Features
                      </h3>
                      <ul className="space-y-1.5 text-xs text-slate-700">
                        {svc.keyFeatures.map((feat) => (
                          <li key={feat} className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-[#1B6589] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                        Ideal Applications & Drives
                      </h3>
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {svc.idealFor.map((item) => (
                          <span
                            key={item}
                            className="rounded-lg bg-[#1B6589]/10 px-2.5 py-1 text-xs font-semibold text-[#1B6589]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                      <div className="text-xs text-slate-600">
                        <span className="font-semibold text-slate-800">Drives: </span>
                        {svc.driveOptions.join(' / ')}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLeadModal({
                        intent: 'New Elevator Installation',
                        elevatorType: svc.shortTitle,
                      })
                    }
                    className="inline-flex items-center gap-2 rounded-xl bg-[#1B6589] px-5 py-3 text-xs font-bold text-white hover:bg-[#0F3C54] transition cursor-pointer"
                  >
                    <CalendarCheck className="h-4 w-4" />
                    Request {svc.shortTitle} Quote
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      PARTNERS[1].whatsapp,
                      `Hello Nikhil, please share shaft dimensions and quotation details for a ${svc.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-xs font-bold text-slate-800 hover:border-[#128C7E] hover:text-[#128C7E] transition"
                  >
                    <MessageCircle className="h-4 w-4 text-[#128C7E]" />
                    WhatsApp Spec Request
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
