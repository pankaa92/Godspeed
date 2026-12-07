import React, {useState} from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import {
  BRAND_NAME,
  GOOGLE_MAPS_DIRECT_URL,
  OFFICE_ADDRESS_FULL,
  PHONE_DISPLAY,
  PHONE_TEL,
  buildWhatsAppLink,
} from '../data/taxiData';
import {GodspeedLogo} from './GodspeedLogo';
import {PWAInstallButton} from './PWAInstallButton';

const BOOKING_STEPS = [
  {
    step: '01.',
    title: 'Call or WhatsApp 8830076310',
    detail:
      'Share your Delhi pickup address, destination, travel date, and cab class.',
  },
  {
    step: '02.',
    title: 'Confirm Rate & Vehicle',
    detail:
      'Get a transparent quote and car + driver details directly from dispatch.',
  },
  {
    step: '03.',
    title: 'Doorstep or Airport Pickup',
    detail:
      'Your sanitized AC cab arrives on schedule across Delhi NCR or IGI Airport.',
  },
];

const COVERAGE_ZONES = [
  {area: 'South Delhi & Malviya Nagar', eta: '15–20 min dispatch'},
  {area: 'IGI Airport (T1, T2, T3)', eta: '24*7 Terminal pickups'},
  {area: 'Central & New Delhi', eta: '20–30 min dispatch'},
  {area: 'Gurugram, Noida & Faridabad', eta: 'NCR doorstep pickup'},
];

export const ContactAndFooter: React.FC = () => {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);

  const whatsappUrl = buildWhatsAppLink(
    `Hello ${BRAND_NAME}, I would like to book a taxi. Please assist.`
  );

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PHONE_DISPLAY);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2400);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(OFFICE_ADDRESS_FULL);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2400);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <>
      <section id="contact" className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-wide text-[#0369A1] sm:text-sm">
                Contact & Dispatch Office
              </p>
              <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl [text-wrap:balance]">
                Book 24*7 by Phone or WhatsApp—no checkout forms.
              </h2>
            </div>
            <p className="max-w-sm text-xs text-slate-600 sm:text-sm">
              Confirmed personally by our Malviya Nagar desk for punctual pickup.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            {/* Left Card: 24*7 Call & WhatsApp Booking + 3-Step Guide */}
            <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#075985] via-[#0369A1] to-[#0284C7] p-5 text-white shadow-sm sm:p-6 lg:col-span-6">
              <div>
                <p className="text-xs font-bold tracking-wide text-[#FACC15]">
                  24*7 Direct Booking Desk
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold tabular-nums text-white sm:text-3xl">
                  {PHONE_DISPLAY}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-sky-100 sm:text-sm">
                  Call or message on WhatsApp anytime for outstation cabs, IGI
                  Airport pickups, or Delhi NCR local packages.
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <a
                    href={PHONE_TEL}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#FACC15] px-4 py-2 text-sm font-bold tabular-nums text-[#0F172A] transition-colors duration-150 hover:bg-[#EAB308]"
                  >
                    <Phone className="h-4 w-4 shrink-0" />
                    Call {PHONE_DISPLAY}
                  </a>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-500"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    WhatsApp Booking
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-white/30 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-white/20"
                  >
                    {copiedPhone ? (
                      <>
                        <Check className="h-4 w-4 text-[#FACC15]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Copy Number
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* 3-Step Booking Guide */}
              <div className="mt-6 border-t border-white/20 pt-4">
                <h3 className="font-display text-sm font-bold text-white sm:text-base">
                  How 3-Step Booking Works
                </h3>
                <ol className="mt-3 space-y-2.5">
                  {BOOKING_STEPS.map((item) => (
                    <li key={item.step} className="flex items-start gap-2.5">
                      <span className="shrink-0 font-display text-xs font-extrabold tabular-nums text-[#FACC15] sm:text-sm">
                        {item.step}
                      </span>
                      <div>
                        <p className="text-xs font-bold text-white sm:text-sm">
                          {item.title}
                        </p>
                        <p className="text-xs leading-relaxed text-sky-100">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Right Card: Office Address & Delhi NCR Pickup Coverage */}
            <div className="flex flex-col justify-between rounded-2xl border border-sky-200 bg-[#F4FAFF] p-5 shadow-xs sm:p-6 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold tracking-wide text-[#0369A1]">
                      Registered Office
                    </p>
                    <h3 className="mt-1 flex items-start gap-1.5 font-display text-base font-extrabold text-slate-950 sm:text-lg">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0369A1] sm:h-5 sm:w-5" />
                      <span>{OFFICE_ADDRESS_FULL}</span>
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-sky-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-900 transition-colors hover:bg-sky-50"
                  >
                    {copiedAddress ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#0369A1]" />
                        Copy Office Address
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-600">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                    <Clock className="h-3.5 w-3.5 text-[#0369A1]" />
                    Open 24*7 (Day & Night Dispatch)
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Direct Doorstep & Airport Pickups</span>
                </div>
              </div>

              {/* Pickup Coverage Grid */}
              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {COVERAGE_ZONES.map((zone) => (
                  <div
                    key={zone.area}
                    className="rounded-xl border border-sky-200/80 bg-white px-3.5 py-3"
                  >
                    <p className="font-display text-xs font-bold text-slate-950 sm:text-sm">
                      {zone.area}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[#0369A1]">
                      {zone.eta}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-sky-200/80 pt-4">
                <p className="text-xs text-slate-600">
                  Need directions to our Malviya Nagar office?
                </p>
                <a
                  href={GOOGLE_MAPS_DIRECT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#0369A1] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#075985]"
                >
                  <Navigation className="h-3.5 w-3.5 shrink-0" />
                  Get Directions
                  <ExternalLink className="h-3 w-3 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Footer */}
      <footer className="border-t border-slate-800 bg-[#0F172A] py-8 text-slate-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div className="max-w-md">
              <a href="#" className="inline-flex items-center gap-2.5">
                <GodspeedLogo size={34} />
                <span className="font-display text-lg font-extrabold tracking-tight text-white">
                  {BRAND_NAME}
                </span>
              </a>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {OFFICE_ADDRESS_FULL} · 24*7 Delhi Car Rental, IGI Airport &
                Outstation Cab Dispatch.
              </p>
            </div>

            <nav
              aria-label="Footer Navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-white"
            >
              <a
                href="#routes"
                className="transition-colors hover:text-[#FACC15]"
              >
                Routes
              </a>
              <a
                href="#fleet"
                className="transition-colors hover:text-[#FACC15]"
              >
                Fleet
              </a>
              <a
                href="#about"
                className="transition-colors hover:text-[#FACC15]"
              >
                About
              </a>
              <a
                href="#contact"
                className="transition-colors hover:text-[#FACC15]"
              >
                Contact
              </a>
            </nav>

            <div className="flex flex-wrap items-center gap-2.5">
              <PWAInstallButton variant="footer" />

              <a
                href={PHONE_TEL}
                className="inline-flex min-h-[40px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#FACC15] px-4 py-2 text-xs font-bold tabular-nums text-[#0F172A] transition-colors hover:bg-[#EAB308] sm:text-sm"
              >
                <Phone className="h-3.5 w-3.5 shrink-0" />
                Call {PHONE_DISPLAY}
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-500 sm:text-sm"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-2 border-t border-slate-800 pt-4 text-xs text-slate-400 sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.
            </p>
            <p>
              *Indicative fares; final toll, tax & route quotes confirmed on{' '}
              <span className="tabular-nums text-slate-200">
                {PHONE_DISPLAY}
              </span>
              .
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};
