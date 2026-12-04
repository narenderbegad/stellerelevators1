import { useState } from 'react';
import { MessageCircle, X, PhoneCall, CalendarCheck } from 'lucide-react';
import { PARTNERS, buildWhatsAppUrl } from '../data/stellerData';
import type { LeadPreset } from './LeadCaptureModal';

interface FloatingPartnerDeskProps {
  onOpenLeadModal: (preset?: LeadPreset) => void;
}

export function FloatingPartnerDesk({ onOpenLeadModal }: FloatingPartnerDeskProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {open && (
        <div className="w-80 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-10 items-center justify-center rounded-lg bg-[#0F3C54] p-1.5 shrink-0">
                <img
                  src="/images/steller-logo.webp"
                  alt="Steller Elevators"
                  width={304}
                  height={258}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#1B6589]">
                  Direct Partner Desk
                </div>
                <div className="text-sm font-bold text-slate-900">
                  Talk Directly with Co-Founders
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close partner desk"
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-3 space-y-2.5">
            {PARTNERS.map((p) => (
              <div
                key={p.id}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3"
              >
                <div className="flex items-center justify-between">
                  <div className="text-sm font-bold text-slate-900">{p.name}</div>
                </div>
                <div className="text-[11px] text-slate-500">{p.badge}</div>
                <div className="mt-2.5 flex gap-2">
                  <a
                    href={buildWhatsAppUrl(
                      p.whatsapp,
                      `Hello ${p.name}, I need consultation regarding an elevator project / quote.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#128C7E] px-2.5 py-2 text-xs font-semibold text-white hover:bg-[#0e7065] transition"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                  <a
                    href={`tel:${p.phoneRaw}`}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold text-slate-800 hover:border-[#1B6589] transition"
                  >
                    <PhoneCall className="h-3.5 w-3.5 text-[#1B6589]" />
                    Call
                  </a>
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenLeadModal({ intent: 'New Elevator Installation' });
              }}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#1B6589] px-3.5 py-2.5 text-xs font-bold text-white hover:bg-[#0F3C54] transition cursor-pointer"
            >
              <CalendarCheck className="h-4 w-4" />
              Book Free Site Survey Form
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2.5 rounded-full bg-[#0F3C54] px-4 py-2.5 text-sm font-bold text-white shadow-xl ring-2 ring-[#C5A663]/60 hover:bg-[#1B6589] transition cursor-pointer"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </span>
        <img
          src="/images/steller-logo.webp"
          alt=""
          width={24}
          height={20}
          className="h-5 w-6 object-contain"
        />
        <span>WhatsApp / Quote</span>
      </button>
    </div>
  );
}
