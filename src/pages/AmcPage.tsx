import {
  CheckCircle2,
  Clock,
  ShieldCheck,
  Wrench,
  Zap,
  PhoneCall,
  MessageCircle,
  AlertTriangle,
} from 'lucide-react';
import { AMC_PLANS, PARTNERS, buildWhatsAppUrl } from '../data/stellerData';
import type { LeadPreset } from '../components/LeadCaptureModal';

interface AmcPageProps {
  onOpenLeadModal: (preset?: LeadPreset) => void;
}

export function AmcPage({ onOpenLeadModal }: AmcPageProps) {
  return (
    <div className="bg-slate-50">
      {/* Hero */}
      <section className="bg-[#0F3C54] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#C5A663]/40 bg-[#C5A663]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#DFC589]">
                <Wrench className="h-3.5 w-3.5" />
                Multi-Brand Service & Lift Modernization
              </span>
              <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold leading-tight">
                99.4% Uptime & 4-Hour Breakdown SLA — Regardless of Who Built Your Lift
              </h1>
              <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-200">
                Steller Elevators maintains and modernizes KONE, Otis, Schindler, Johnson, and independent regional elevators across Vadodara, Ahmedabad, Surat, Bharuch, and Pan-India commercial sites.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onOpenLeadModal({
                      intent: 'AMC & 24/7 Maintenance Quote',
                      elevatorType: 'Multi-Brand AMC / Modernization',
                    })
                  }
                  className="rounded-xl bg-[#C5A663] px-6 py-3.5 text-sm font-extrabold text-slate-950 hover:bg-[#DFC589] transition cursor-pointer"
                >
                  Book Free 28-Point Safety Audit
                </button>
                <a
                  href={`tel:${PARTNERS[0].phoneRaw}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3.5 text-sm font-bold text-white hover:bg-white/20 transition"
                >
                  <PhoneCall className="h-4 w-4 text-[#DFC589]" />
                  Emergency Rescue: {PARTNERS[0].phoneDisplay}
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 rounded-2xl border border-white/15 bg-[#0B1622]/90 p-6">
              <div className="text-xs font-bold uppercase tracking-wider text-[#DFC589]">
                Why Societies Leave OEM Call Centers
              </div>
              <ul className="mt-4 space-y-3 text-xs text-slate-200">
                <li className="flex items-start gap-2.5">
                  <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>No waiting 48–72 hours for a ticket escalation or spare quote</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Direct technician dispatch & Co-Founder escalation line</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Zap className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>Transparent billing — up to 35% more cost-effective than Tier-1 renewals</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* AMC & Modernization Plans */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display text-3xl font-extrabold text-slate-900">
            Tailored Maintenance & Modernization Contracts
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Choose preventive compliance, all-inclusive zero-surprise coverage, or full VVVF & cabin modernization.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
          {AMC_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`flex flex-col justify-between rounded-2xl p-7 ${
                plan.highlighted
                  ? 'border-2 border-[#1B6589] bg-white shadow-xl ring-4 ring-[#1B6589]/10'
                  : 'border border-slate-200 bg-white shadow-xs'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                      plan.highlighted
                        ? 'bg-[#1B6589] text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {plan.badge}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-extrabold text-slate-900">
                  {plan.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {plan.tagline}
                </p>

                <div className="mt-4 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-[#1B6589] border border-slate-200">
                  SLA: {plan.responseSla}
                </div>

                <ul className="mt-5 space-y-2.5 text-xs text-slate-700">
                  {plan.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#1B6589] shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 space-y-2.5 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={() =>
                    onOpenLeadModal({
                      intent:
                        plan.id === 'modernization'
                          ? 'Old Lift Modernization'
                          : 'AMC & 24/7 Maintenance Quote',
                      elevatorType: 'Multi-Brand AMC / Modernization',
                      notes: `Requested ${plan.name} proposal.`,
                    })
                  }
                  className={`w-full rounded-xl px-4 py-3 text-xs font-bold transition cursor-pointer ${
                    plan.highlighted
                      ? 'bg-[#1B6589] text-white hover:bg-[#0F3C54]'
                      : 'bg-slate-900 text-white hover:bg-[#1B6589]'
                  }`}
                >
                  Request {plan.name} Quote
                </button>
                <a
                  href={buildWhatsAppUrl(
                    PARTNERS[1].whatsapp,
                    `Hello Nikhil, our building/society needs a quote for ${plan.name}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-bold text-slate-700 hover:border-[#128C7E] hover:text-[#128C7E] transition"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#128C7E]" />
                  WhatsApp Nikhil for AMC Rates
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 28-Point Safety Audit Checklist Preview */}
      <section className="bg-white border-t border-slate-200 py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <ShieldCheck className="h-10 w-10 text-[#1B6589] mx-auto" />
          <h2 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            What Our Free 28-Point Safety Audit Covers
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Available complimentary for Housing Societies, Hospitals, Hotels, and Factories in Gujarat.
          </p>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left text-xs">
            {[
              'Hoist Rope Wear & Tension',
              'ARD Battery Backup Load Test',
              'Landing Door Lock Contacts',
              'Overspeed Governor Calibration',
              'Motor Insulation & Temperature',
              'Infrared Curtain Sensitivity',
              'Floor Leveling Tolerance (±mm)',
              'Pit Buffer & Emergency Alarm',
            ].map((chk) => (
              <div
                key={chk}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 font-semibold text-slate-800"
              >
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>{chk}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
