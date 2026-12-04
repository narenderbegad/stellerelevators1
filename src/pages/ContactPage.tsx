import {
  MapPin,
  PhoneCall,
  Mail,
  Clock,
  MessageCircle,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
import {
  COMPANY_INFO,
  PARTNERS,
  buildWhatsAppUrl,
  downloadPartnerVCard,
} from '../data/stellerData';
import { LeadCaptureForm } from '../components/LeadCaptureModal';

export function ContactPage() {
  return (
    <div className="bg-slate-50">
      {/* Header */}
      <section className="bg-[#0F3C54] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C5A663]/40 bg-[#C5A663]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#DFC589]">
            Direct Engineering & Sales Desk
          </span>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold">
            Book a Free Site Survey or AMC Quote
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm sm:text-base text-slate-200">
            Share your building floors, shaft dimensions, or maintenance needs. You’ll hear back directly from Co-Founders Sanjay C. Thakarda or Nikhil M. Vasava.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 7 Cols: Structured Lead Form */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="border-b border-slate-100 pb-4 mb-6">
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                Project & AMC Consultation Form
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Get shaft CAD drawings, drive recommendations, and turnkey installation or AMC estimates.
              </p>
            </div>
            <LeadCaptureForm />
          </div>

          {/* Right 5 Cols: Visiting Card Partner Details + Office Location */}
          <div className="lg:col-span-5 space-y-6">
            {/* Partner Direct Cards */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
              <div className="text-xs font-bold uppercase tracking-widest text-[#1B6589]">
                Managing Partners (Direct Call / WhatsApp)
              </div>
              {PARTNERS.map((partner) => (
                <div
                  key={partner.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="font-display text-lg font-extrabold text-slate-900">
                    {partner.name}
                  </div>
                  <div className="text-xs text-slate-600 mb-3">
                    {partner.badge} • {partner.specialty}
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={`tel:${partner.phoneRaw}`}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#0F3C54] px-3 py-2.5 text-xs font-bold text-white hover:bg-[#1B6589] transition"
                    >
                      <PhoneCall className="h-3.5 w-3.5 text-[#DFC589]" />
                      {partner.phoneDisplay}
                    </a>
                    <a
                      href={buildWhatsAppUrl(
                        partner.whatsapp,
                        `Hello ${partner.name}, I would like to discuss an elevator enquiry.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#128C7E] px-3 py-2.5 text-xs font-bold text-white hover:bg-[#0e7065] transition"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => downloadPartnerVCard(partner)}
                      title={`Save ${partner.name} to Contacts`}
                      aria-label={`Save ${partner.name} contact card`}
                      className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-2.5 py-2.5 text-slate-700 hover:border-[#1B6589] hover:text-[#1B6589] transition cursor-pointer"
                    >
                      <UserPlus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Registered Office Address from Visiting Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4 text-sm">
              <div className="text-xs font-bold uppercase tracking-widest text-[#1B6589]">
                Head Office & Registered Address
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#1B6589] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-slate-900">Steller Elevators</div>
                  <div className="text-slate-600 text-xs leading-relaxed mt-0.5">
                    {COMPANY_INFO.addressLine1}
                    <br />
                    {COMPANY_INFO.addressLine2}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-[#1B6589] shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-xs font-semibold text-slate-800 hover:text-[#1B6589]"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-[#1B6589] shrink-0 mt-0.5" />
                <div className="text-xs text-slate-600">
                  {COMPANY_INFO.serviceHours}
                </div>
              </div>

              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 flex items-center gap-2 text-xs font-semibold text-emerald-800">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                Pan-India Project Execution & Gujarat 4-Hr AMC Network
              </div>
            </div>

            {/* Embedded Google Map pinned to Waghodia Road, Vadodara */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <iframe
                title="Steller Elevators Waghodia Road Vadodara Office Map"
                src="https://maps.google.com/maps?q=Shree%20Siddhnath%20Platinum,%20Waghodia%20Road,%20Vadodara,%20Gujarat%20390019&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="240"
                referrerPolicy="no-referrer-when-downgrade"
                className="border-0 w-full"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
