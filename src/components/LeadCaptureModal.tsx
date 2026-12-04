import { useState, useId, type FormEvent } from 'react';
import {
  X,
  CheckCircle2,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  MapPin,
  ArrowRight,
  Mail,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import {
  COMPANY_INFO,
  ELEVATOR_SERVICES,
  PARTNERS,
  buildWhatsAppUrl,
} from '../data/stellerData';

export interface LeadPreset {
  intent?: string;
  elevatorType?: string;
  floors?: string;
  notes?: string;
}

interface LeadCaptureFormProps {
  preset?: LeadPreset;
  compact?: boolean;
  onSuccess?: () => void;
}

export function LeadCaptureForm({
  preset,
  compact = false,
  onSuccess,
}: LeadCaptureFormProps) {
  const uid = useId();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Vadodara');
  const [intent, setIntent] = useState(preset?.intent || 'New Elevator Installation');
  const [elevatorType, setElevatorType] = useState(
    preset?.elevatorType || 'Home Lift'
  );
  const [floors, setFloors] = useState(preset?.floors || 'G+3 (4 Stops)');
  const [notes, setNotes] = useState(preset?.notes || '');
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailStatus, setEmailStatus] = useState<'idle' | 'sent' | 'fallback'>('idle');
  const [submitted, setSubmitted] = useState(false);

  const formattedLeadSummary = [
    `Hello Steller Elevators Team,`,
    `Name: ${name || 'Prospective Client'}`,
    `Phone: ${phone}`,
    `City: ${city}`,
    `Requirement: ${intent}`,
    `Lift Category: ${elevatorType}`,
    `Floors / Stops: ${floors}`,
    notes ? `Notes: ${notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    setIsSubmitting(true);
    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${COMPANY_INFO.email}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name,
            phone,
            city,
            service_required: intent,
            elevator_type: elevatorType,
            floors_stops: floors,
            project_notes: notes || 'None provided',
            _cc: COMPANY_INFO.ccEmail,
            _subject: `Steller Elevators Enquiry: ${elevatorType} (${city})`,
            _template: 'table',
            _captcha: 'false',
          }),
        }
      );

      if (response.ok) {
        setEmailStatus('sent');
      } else {
        setEmailStatus('fallback');
      }
    } catch {
      setEmailStatus('fallback');
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
      onSuccess?.();
    }
  };

  if (submitted) {
    const salesPartner = PARTNERS[1];
    const engPartner = PARTNERS[0];
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 text-slate-900">
        <div className="flex items-start gap-3">
          <div className="rounded-full bg-emerald-100 p-2 text-emerald-700">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <h4 className="font-display text-lg font-bold text-slate-900">
              {emailStatus === 'sent'
                ? 'Enquiry Emailed to Steller Partners'
                : 'Site Survey & Quote Request Ready'}
            </h4>
            <p className="mt-1 text-sm text-slate-600">
              {emailStatus === 'sent' ? (
                <>
                  Thank you, <span className="font-semibold text-slate-900">{name}</span>.
                  Your enquiry has been dispatched to{' '}
                  <span className="font-semibold text-[#1B6589]">{COMPANY_INFO.email}</span>{' '}
                  (CC: {COMPANY_INFO.ccEmail}).
                </>
              ) : (
                <>
                  Thank you, <span className="font-semibold text-slate-900">{name}</span>.
                  Use the instant WhatsApp or Email buttons below to deliver your request directly.
                </>
              )}
            </p>
          </div>
        </div>

        {emailStatus === 'fallback' && (
          <div className="mt-3 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>
              Auto-email delivery needs activation or live network access — please click below to send immediately.
            </span>
          </div>
        )}

        <div className="mt-4 rounded-xl bg-white p-4 text-xs text-slate-600 shadow-xs border border-slate-200">
          <div className="font-semibold text-slate-800 mb-1">
            Request Summary ({city} • {elevatorType})
          </div>
          <div>
            {intent} • {floors} • Contact: {phone}
          </div>
        </div>

        <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
          <a
            href={buildWhatsAppUrl(salesPartner.whatsapp, formattedLeadSummary)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#128C7E] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0e7065] transition"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Nikhil
          </a>
          <a
            href={buildWhatsAppUrl(engPartner.whatsapp, formattedLeadSummary)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#1B6589] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0F3C54] transition"
          >
            <PhoneCall className="h-4 w-4" />
            WhatsApp Sanjay
          </a>
        </div>

        <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
          <a
            href={`mailto:${COMPANY_INFO.email}?cc=${encodeURIComponent(
              COMPANY_INFO.ccEmail
            )}&subject=${encodeURIComponent(
              `Elevator Enquiry: ${elevatorType} (${city})`
            )}&body=${encodeURIComponent(formattedLeadSummary)}`}
            className="inline-flex items-center gap-1.5 font-medium text-[#1B6589] hover:underline"
          >
            <Mail className="h-3.5 w-3.5" />
            Open in Email App
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setEmailStatus('idle');
            }}
            className="font-medium text-slate-600 hover:text-slate-900 underline cursor-pointer"
          >
            Edit request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5">
      <input
        type="text"
        name="_honey"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <div className={compact ? 'grid grid-cols-1 sm:grid-cols-2 gap-3' : 'grid grid-cols-1 sm:grid-cols-2 gap-3.5'}>
        <div>
          <label htmlFor={`${uid}-name`} className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
            Your Name *
          </label>
          <input
            id={`${uid}-name`}
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Rajesh Patel / Ar. Meera Shah"
            className={`w-full rounded-xl border border-slate-300 bg-white px-3.5 ${compact ? 'py-2' : 'py-2.5'} text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1B6589] focus:outline-none focus:ring-2 focus:ring-[#1B6589]/20`}
          />
        </div>
        <div>
          <label htmlFor={`${uid}-phone`} className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
            Mobile / WhatsApp *
          </label>
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            required
            pattern="[0-9+\-\s]{10,15}"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className={`w-full rounded-xl border border-slate-300 bg-white px-3.5 ${compact ? 'py-2' : 'py-2.5'} text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1B6589] focus:outline-none focus:ring-2 focus:ring-[#1B6589]/20`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor={`${uid}-intent`} className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
            Service Required
          </label>
          <select
            id={`${uid}-intent`}
            name="intent"
            value={intent}
            onChange={(e) => setIntent(e.target.value)}
            className={`w-full rounded-xl border border-slate-300 bg-white px-3.5 ${compact ? 'py-2' : 'py-2.5'} text-sm text-slate-900 focus:border-[#1B6589] focus:outline-none focus:ring-2 focus:ring-[#1B6589]/20`}
          >
            <option>New Elevator Installation</option>
            <option>Home / Villa Retrofit Survey</option>
            <option>AMC & 24/7 Maintenance Quote</option>
            <option>Old Lift Modernization</option>
            <option>Architect CAD / Shaft Drawing</option>
          </select>
        </div>
        <div>
          <label htmlFor={`${uid}-type`} className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
            Elevator Type
          </label>
          <select
            id={`${uid}-type`}
            name="elevatorType"
            value={elevatorType}
            onChange={(e) => setElevatorType(e.target.value)}
            className={`w-full rounded-xl border border-slate-300 bg-white px-3.5 ${compact ? 'py-2' : 'py-2.5'} text-sm text-slate-900 focus:border-[#1B6589] focus:outline-none focus:ring-2 focus:ring-[#1B6589]/20`}
          >
            {ELEVATOR_SERVICES.map((svc) => (
              <option key={svc.id} value={svc.shortTitle}>
                {svc.shortTitle}
              </option>
            ))}
            <option value="Multi-Brand AMC / Modernization">
              Multi-Brand AMC / Modernization
            </option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor={`${uid}-city`} className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
            City / Project Location
          </label>
          <select
            id={`${uid}-city`}
            name="city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className={`w-full rounded-xl border border-slate-300 bg-white px-3.5 ${compact ? 'py-2' : 'py-2.5'} text-sm text-slate-900 focus:border-[#1B6589] focus:outline-none focus:ring-2 focus:ring-[#1B6589]/20`}
          >
            <option>Vadodara</option>
            <option>Ahmedabad / Gandhinagar</option>
            <option>Surat / South Gujarat</option>
            <option>Bharuch / Ankleshwar</option>
            <option>Rajkot / Saurashtra</option>
            <option>Mumbai / Pune / Maharashtra</option>
            <option>Other Location in India</option>
          </select>
        </div>
        <div>
          <label htmlFor={`${uid}-floors`} className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
            Floors / Stops
          </label>
          <select
            id={`${uid}-floors`}
            name="floors"
            value={floors}
            onChange={(e) => setFloors(e.target.value)}
            className={`w-full rounded-xl border border-slate-300 bg-white px-3.5 ${compact ? 'py-2' : 'py-2.5'} text-sm text-slate-900 focus:border-[#1B6589] focus:outline-none focus:ring-2 focus:ring-[#1B6589]/20`}
          >
            <option>G+1 (2 Stops)</option>
            <option>G+2 (3 Stops)</option>
            <option>G+3 (4 Stops)</option>
            <option>G+4 to G+7 (5–8 Stops)</option>
            <option>G+8 to G+14 (9–15 Stops)</option>
            <option>G+15+ High-Rise</option>
          </select>
        </div>
      </div>

      {!compact && (
        <div>
          <label htmlFor={`${uid}-notes`} className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
            Shaft Size / Project Notes (Optional)
          </label>
          <textarea
            id={`${uid}-notes`}
            name="notes"
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Share available shaft dimensions, under-construction stage, or existing lift make for AMC..."
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1B6589] focus:outline-none focus:ring-2 focus:ring-[#1B6589]/20"
          />
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#1B6589] px-5 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#0F3C54] disabled:opacity-60 transition cursor-pointer"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending Enquiry to Partners...
          </>
        ) : (
          <>
            Book Free Site Survey & Get Quote
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-slate-500">
        <span className="inline-flex items-center gap-1">
          <ShieldCheck className="h-3.5 w-3.5 text-[#1B6589]" />
          Zero-obligation architectural shaft check
        </span>
        <span className="inline-flex items-center gap-1">
          <MapPin className="h-3.5 w-3.5 text-[#C5A663]" />
          Direct Partner Review
        </span>
      </div>
    </form>
  );
}

interface LeadCaptureModalProps {
  open: boolean;
  onClose: () => void;
  preset?: LeadPreset;
}

export function LeadCaptureModal({ open, onClose, preset }: LeadCaptureModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Request Free Site Survey and Quote"
    >
      <div className="relative w-full max-w-xl rounded-2xl bg-white p-6 sm:p-7 shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="pr-8 flex items-start gap-3">
          <div className="hidden sm:flex h-12 w-14 items-center justify-center rounded-xl bg-[#0F3C54] p-2 ring-1 ring-[#C5A663]/40 shrink-0 mt-0.5">
            <img
              src="/images/steller-logo.webp"
              alt="Steller Elevators"
              width={304}
              height={258}
              className="h-full w-full object-contain"
            />
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1B6589]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1B6589]">
              Direct Partner Engineering Desk
            </span>
            <h3 className="mt-2 font-display text-2xl font-extrabold text-slate-900">
              Schedule a Free Site Survey & Lift Quote
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Get custom shaft dimensions, BIS IS 14665 spec guidance, and transparent pricing directly from Sanjay Thakarda or Nikhil Vasava.
            </p>
          </div>
        </div>

        <div className="mt-5">
          <LeadCaptureForm
            key={`${preset?.intent ?? ''}-${preset?.elevatorType ?? ''}-${preset?.floors ?? ''}`}
            preset={preset}
          />
        </div>
      </div>
    </div>
  );
}
