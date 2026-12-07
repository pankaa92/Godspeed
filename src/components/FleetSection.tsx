import React, {useState} from 'react';
import {Car, MessageCircle, Phone} from 'lucide-react';
import {
  FLEET_VEHICLES,
  FleetVehicle,
  PHONE_DISPLAY,
  PHONE_TEL,
  buildWhatsAppLink,
  formatINR,
} from '../data/taxiData';

const FleetCard: React.FC<{vehicle: FleetVehicle}> = ({vehicle}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const whatsappUrl = buildWhatsAppLink(
    `Hello Godspeed Taxi Services, I want to book the ${vehicle.name} (₹${vehicle.perKmRate}/km*). Please share availability.`
  );

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-sky-100 bg-white shadow-xs transition-shadow duration-200 hover:shadow-md">
      {/* Compact 16:10 Vehicle Photo */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-sky-100">
        {!imgFailed ? (
          <img
            src={vehicle.image}
            alt={vehicle.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0284C7] to-[#075985] p-4 text-white">
            <Car className="h-10 w-10 text-[#FACC15]" />
            <p className="mt-1.5 font-display text-sm font-bold">
              {vehicle.name}
            </p>
          </div>
        )}
      </div>

      {/* Vehicle Details & Tariffs */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-display text-base font-extrabold text-slate-950 sm:text-lg">
              {vehicle.name}
            </h3>
            <span className="shrink-0 font-display text-base font-extrabold tabular-nums text-[#0369A1] sm:text-lg">
              ₹{vehicle.perKmRate}/km*
            </span>
          </div>

          <p className="mt-1 text-xs font-medium text-slate-500">
            {vehicle.models}
          </p>
          <p className="mt-0.5 text-xs font-semibold text-slate-700">
            {vehicle.seats} · {vehicle.luggage}
          </p>

          <div className="mt-3 grid grid-cols-2 divide-x divide-sky-100 rounded-xl border border-sky-100 bg-sky-50/60 py-2 text-center">
            <div className="px-1.5">
              <p className="text-[11px] font-medium text-slate-500">
                8Hr / 80 km
              </p>
              <p className="font-display text-sm font-bold tabular-nums text-slate-950">
                {formatINR(vehicle.local8HrRate)}*
              </p>
            </div>
            <div className="px-1.5">
              <p className="text-[11px] font-medium text-slate-500">
                IGI Airport
              </p>
              <p className="font-display text-sm font-bold tabular-nums text-slate-950">
                {formatINR(vehicle.airportRate)}*
              </p>
            </div>
          </div>
        </div>

        <div className="mt-3.5 flex items-center gap-2">
          <a
            href={PHONE_TEL}
            className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#FACC15] px-3 py-2 text-xs font-bold tabular-nums text-[#0F172A] transition-colors duration-150 hover:bg-[#EAB308]"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" />
            Call {PHONE_DISPLAY}
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Book ${vehicle.name} on WhatsApp`}
            className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-emerald-700"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" />
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
};

export const FleetSection: React.FC = () => {
  return (
    <section id="fleet" className="border-b border-sky-100 bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wide text-[#0369A1] sm:text-sm">
              Fleet & Tariffs
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl [text-wrap:balance]">
              Well-maintained AC cabs for every group size.
            </h2>
          </div>
          <p className="max-w-sm text-xs text-slate-600 sm:text-sm">
            Outstation per-km, 8Hr Delhi local, and IGI Airport rates 24*7.
          </p>
        </div>

        {/* Compact 4-Column Fleet Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FLEET_VEHICLES.map((vehicle) => (
            <FleetCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>

        {/* Indicative Tariff Footnote */}
        <p className="mt-5 rounded-xl border border-sky-100 bg-[#F4FAFF] px-4 py-2.5 text-xs leading-relaxed text-slate-600">
          <span className="font-bold text-slate-900">*Tariff Note:</span> All
          per-kilometer prices, 8Hr local packages, and IGI Airport rates are
          indicative and may vary by season, route, tolls, state taxes, parking,
          and availability. Confirm your final quote on{' '}
          <a
            href={PHONE_TEL}
            className="font-bold tabular-nums text-[#0369A1] underline"
          >
            {PHONE_DISPLAY}
          </a>
          .
        </p>
      </div>
    </section>
  );
};
