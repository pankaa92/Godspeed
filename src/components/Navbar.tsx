import React, {useEffect, useState} from 'react';
import {Menu, MessageCircle, Phone, X} from 'lucide-react';
import {
  BRAND_NAME,
  PHONE_DISPLAY,
  PHONE_TEL,
  buildWhatsAppLink,
} from '../data/taxiData';
import {GodspeedLogo} from './GodspeedLogo';
import {PWAInstallButton} from './PWAInstallButton';

const NAV_ITEMS = [
  {label: 'Routes', href: '#routes'},
  {label: 'Fleet', href: '#fleet'},
  {label: 'About', href: '#about'},
  {label: 'Contact', href: '#contact'},
];

export const Navbar: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const whatsappUrl = buildWhatsAppLink(
    'Hello Godspeed Taxi Services, I would like to book a cab.'
  );

  return (
    <header className="sticky top-0 z-40 border-b border-sky-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:h-16 sm:gap-8 sm:px-6 lg:px-8">
        {/* Zone 1: Brand lockup */}
        <a
          href="#"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0284C7]"
        >
          <GodspeedLogo size={34} />
          <span className="font-display text-base font-extrabold tracking-tight text-slate-950 sm:text-xl">
            {BRAND_NAME}
          </span>
        </a>

        {/* Zone 2: Bold black navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 whitespace-nowrap text-sm font-bold text-slate-950 underline-offset-4 transition-colors duration-150 hover:text-[#0369A1] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0284C7]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile install & drawer toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={PHONE_TEL}
            className="hidden min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#FACC15] px-4 py-2 text-sm font-bold tabular-nums text-[#0F172A] shadow-xs transition-colors duration-150 hover:bg-[#EAB308] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1] sm:inline-flex"
          >
            <Phone className="h-4 w-4 shrink-0" />
            Call {PHONE_DISPLAY}
          </a>

          <div className="md:hidden">
            <PWAInstallButton variant="compact" />
          </div>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={
              drawerOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-sky-200 bg-sky-50 text-slate-950 transition-colors hover:bg-sky-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] md:hidden"
          >
            {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-sky-100 bg-white px-4 pb-5 pt-2.5 shadow-lg md:hidden"
        >
          <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setDrawerOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-bold text-slate-950 transition-colors hover:bg-sky-50 hover:text-[#0369A1]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-3 grid grid-cols-1 gap-2.5 border-t border-sky-100 pt-3">
            <a
              href={PHONE_TEL}
              onClick={() => setDrawerOpen(false)}
              className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#FACC15] px-4 py-2.5 text-sm font-bold tabular-nums text-[#0F172A] transition-colors hover:bg-[#EAB308]"
            >
              <Phone className="h-4 w-4" />
              Call {PHONE_DISPLAY}
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setDrawerOpen(false)}
              className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Booking
            </a>
            <PWAInstallButton
              variant="drawer"
              onAfterClick={() => setDrawerOpen(false)}
            />
          </div>
        </div>
      )}
    </header>
  );
};
