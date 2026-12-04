import { Link } from 'react-router-dom';
import {
  MapPin,
  PhoneCall,
  Mail,
  MessageCircle,
  ArrowUp,
  ShieldCheck,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import {
  COMPANY_INFO,
  ELEVATOR_SERVICES,
  PARTNERS,
  buildWhatsAppUrl,
} from '../data/stellerData';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B1622] text-slate-300 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand & Positioning */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" aria-label="Steller Elevators Home">
              <BrandMark variant="light" />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Engineered in Vadodara, trusted across Gujarat & India. We design,
              manufacture, install, and maintain precision Home, Residential,
              Hospital, Goods, Automobile, Mast, Dumbwaiter, and Platform
              elevators with direct partner accountability.
            </p>
            <div className="inline-flex items-center gap-2 rounded-xl border border-[#C5A663]/30 bg-[#C5A663]/10 px-3.5 py-2 text-xs font-semibold text-[#DFC589]">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              BIS IS 14665 • EN 81-20/50 • ISO 9001:2015
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              {PARTNERS.map((p) => (
                <a
                  key={p.id}
                  href={buildWhatsAppUrl(
                    p.whatsapp,
                    `Hello ${p.name}, I visited stellerelevators.in and would like to discuss an elevator requirement.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800/90 px-3 py-2 text-xs font-semibold text-white hover:bg-[#128C7E] transition"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
                  WhatsApp {p.name.split(' ')[0]}
                </a>
              ))}
            </div>
          </div>

          {/* All 8 Lift Solutions with Deep Links */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#DFC589]">
              Elevator Solutions
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {ELEVATOR_SERVICES.map((svc) => (
                <li key={svc.id}>
                  <Link
                    to={`/services#${svc.slug}`}
                    className="text-slate-300 hover:text-white hover:translate-x-0.5 inline-block transition"
                  >
                    {svc.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Engineering & Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#DFC589]">
              Company & Tools
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/#configurator" className="hover:text-white transition">
                  Lift Configurator
                </Link>
              </li>
              <li>
                <Link to="/technologies" className="hover:text-white transition">
                  MRL / MR / Hydraulic
                </Link>
              </li>
              <li>
                <Link to="/amc" className="hover:text-white transition">
                  24/7 AMC & Modernization
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition">
                  Projects & Partners
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition">
                  Book Free Site Survey
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Partner Contact & Visiting Card Address */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#DFC589]">
              Direct Partner Desk
            </h4>

            <div className="space-y-2.5 text-sm">
              {PARTNERS.map((p) => (
                <a
                  key={p.id}
                  href={`tel:${p.phoneRaw}`}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-800 bg-slate-900/70 p-3 hover:border-[#1B6589] transition"
                >
                  <PhoneCall className="h-4 w-4 text-[#DFC589] mt-0.5 shrink-0" />
                  <div>
                    <div className="font-semibold text-white">{p.name}</div>
                    <div className="text-xs text-[#DFC589] font-mono-tech">
                      {p.phoneDisplay}
                    </div>
                    <div className="text-[11px] text-slate-400">{p.badge}</div>
                  </div>
                </a>
              ))}
            </div>

            <div className="space-y-2 text-xs text-slate-400 pt-1">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-[#C5A663] shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.fullAddress}</span>
              </div>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-2 hover:text-white transition"
              >
                <Mail className="h-4 w-4 text-[#C5A663] shrink-0" />
                <span>{COMPANY_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-500">
          <div>
            © {CURRENT_YEAR} Steller Elevators • Vadodara, Gujarat, India. All rights reserved.
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:border-[#C5A663] hover:text-white transition cursor-pointer"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
