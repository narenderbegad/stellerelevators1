import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ArrowUpRight, PhoneCall } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { PARTNERS } from '../data/stellerData';
import type { LeadPreset } from './LeadCaptureModal';

interface NavbarProps {
  onOpenLeadModal: (preset?: LeadPreset) => void;
}

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Solutions', to: '/services' },
  { label: 'Technologies', to: '/technologies' },
  { label: 'AMC & Upgrades', to: '/amc' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar({ onOpenLeadModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#050A12]/85 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          to="/"
          aria-label="Steller Elevators Home"
          onClick={() => setMobileOpen(false)}
        >
          <BrandMark variant="light" />
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `text-[13px] font-medium tracking-wide transition ${
                  isActive
                    ? 'text-[#DFC589] font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href={`tel:${PARTNERS[1].phoneRaw}`}
            className="text-xs font-mono-tech text-slate-300 hover:text-[#DFC589] transition inline-flex items-center gap-1.5"
          >
            <PhoneCall className="h-3.5 w-3.5 text-[#C5A663]" />
            {PARTNERS[1].phoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => onOpenLeadModal({ intent: 'New Elevator Installation' })}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#C5A663] to-[#DFC589] px-5 py-2.5 text-[13px] font-bold text-slate-950 hover:brightness-105 transition cursor-pointer"
          >
            Book Site Survey
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex lg:hidden items-center justify-center rounded-xl border border-white/15 bg-white/5 p-2 text-slate-200 hover:bg-white/10"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#07111B] px-4 py-4 lg:hidden">
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2.5 text-sm font-semibold ${
                    isActive
                      ? 'bg-[#1B6589] text-white'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenLeadModal({ intent: 'New Elevator Installation' });
              }}
              className="w-full rounded-full bg-gradient-to-r from-[#C5A663] to-[#DFC589] px-4 py-3 text-sm font-bold text-slate-950"
            >
              Book Free Site Survey
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
