import React, {useState} from 'react';
import {ArrowRight, Car, MessageCircle, Phone} from 'lucide-react';
import heroDelhiCabImg from '../assets/images/hero_delhi_cab_1794657014587.jpg';
import {
  PHONE_DISPLAY,
  PHONE_TEL,
  buildWhatsAppLink,
} from '../data/taxiData';
import {PWAInstallButton} from './PWAInstallButton';

const HERO_CORRIDORS = [
  'Mathura',
  'Vrindavan',
  'Agra',
  'Jaipur',
  'Chandigarh',
  'Shimla',
  'Manali',
];

const HERO_IMAGE = heroDelhiCabImg;

export const HeroSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  const whatsappUrl = buildWhatsAppLink(
    'Hello Godspeed Taxi Services, I want to enquire about booking a cab from Delhi.'
  );

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#075985] via-[#0369A1] to-[#0284C7] pb-8 pt-7 text-white sm:pb-10 sm:pt-10 lg:pb-12 lg:pt-11">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 2-Column Hero Split */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Copy & Primary CTAs */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="font-display text-xs font-bold tracking-wide text-[#FACC15] sm:text-sm">
              24*7 Booking Available
            </p>

            <h1 className="mt-2 max-w-xl font-display text-[clamp(2rem,3.6vw,3.35rem)] font-extrabold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
              Book cars from Delhi to anywhere.
            </h1>

            <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-sky-100 sm:text-base">
              Clean AC outstation cabs, punctual IGI Airport transfers, and
              Delhi NCR local rides—confirmed in minutes via Call or WhatsApp on{' '}
              <span className="font-semibold tabular-nums text-white">
                {PHONE_DISPLAY}
              </span>
              .
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={PHONE_TEL}
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#FACC15] px-5 py-2.5 text-sm font-bold tabular-nums text-[#0F172A] shadow-md transition-colors duration-150 hover:bg-[#EAB308] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-base"
              >
                <Phone className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
                Call {PHONE_DISPLAY}
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-colors duration-150 hover:bg-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-base"
              >
                <MessageCircle className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
                WhatsApp Booking
              </a>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-4">
              <a
                href="#routes"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-100 underline decoration-sky-300/60 underline-offset-4 transition-colors duration-150 hover:text-[#FACC15] hover:decoration-[#FACC15]"
              >
                Estimate Your Trip Fare
                <ArrowRight className="h-4 w-4" />
              </a>

              <PWAInstallButton variant="hero" />
            </div>
          </div>

          {/* Right High-Resolution Delhi Cab Photography */}
          <div className="lg:col-span-6">
            <div className="relative h-56 w-full overflow-hidden rounded-2xl bg-[#075985] shadow-xl ring-1 ring-white/20 sm:h-72 lg:h-full lg:min-h-[290px]">
              {!imgError ? (
                <img
                  src={HERO_IMAGE}
                  alt="Clean white AC sedan taxi cruising along a tree-lined New Delhi avenue"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0284C7] to-[#075985] p-6 text-center">
                  <Car className="h-12 w-12 text-[#FACC15]" />
                  <p className="mt-2 font-display text-lg font-bold text-white">
                    Delhi NCR & Pan-India AC Fleet
                  </p>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-transparent px-4 pb-4 pt-12 sm:px-5 sm:pb-5">
                <p className="text-xs font-semibold tracking-wide text-[#FACC15]">
                  Direct Outstation Corridors from Delhi
                </p>
                <p className="mt-1 text-xs font-medium leading-relaxed text-white sm:text-sm">
                  {HERO_CORRIDORS.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Compact Full-Width 4-Column Summary Strip */}
        <div className="mt-7 grid grid-cols-2 divide-y divide-white/15 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm sm:divide-x lg:grid-cols-4 lg:divide-y-0">
          <div className="px-4 py-3.5 sm:px-5">
            <p className="font-display text-lg font-extrabold tabular-nums text-[#FACC15] sm:text-xl">
              {PHONE_DISPLAY}
            </p>
            <p className="mt-0.5 text-xs font-medium text-sky-100 sm:text-sm">
              24*7 Call & WhatsApp Line
            </p>
          </div>

          <div className="px-4 py-3.5 sm:px-5">
            <p className="font-display text-lg font-extrabold tabular-nums text-white sm:text-xl">
              ₹11 / km*
            </p>
            <p className="mt-0.5 text-xs font-medium text-sky-100 sm:text-sm">
              Starting Rate *May vary
            </p>
          </div>

          <div className="px-4 py-3.5 sm:px-5 lg:border-t-0">
            <p className="font-display text-lg font-extrabold tabular-nums text-white sm:text-xl">
              15–20 min
            </p>
            <p className="mt-0.5 text-xs font-medium text-sky-100 sm:text-sm">
              Avg. South Delhi Dispatch
            </p>
          </div>

          <div className="px-4 py-3.5 sm:px-5 lg:border-t-0">
            <p className="font-display text-lg font-extrabold text-white sm:text-xl">
              Pan-India
            </p>
            <p className="mt-0.5 text-xs font-medium text-sky-100 sm:text-sm">
              Delhi Pickup to Any City
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
