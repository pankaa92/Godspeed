import React, {useMemo, useState} from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Phone,
  Plane,
  Route,
  SlidersHorizontal,
} from 'lucide-react';
import {
  AIRPORT_TERMINALS,
  AIRPORT_ZONES,
  CabClassId,
  FLEET_VEHICLES,
  LOCAL_AREAS,
  PHONE_DISPLAY,
  PHONE_TEL,
  POPULAR_ROUTES,
  buildWhatsAppLink,
  formatINR,
} from '../data/taxiData';

type TripMode = 'outstation' | 'local' | 'airport';
type OutstationDirection = 'round-trip' | 'one-way';

export const RoutesAndEstimator: React.FC = () => {
  const [tripMode, setTripMode] = useState<TripMode>('outstation');
  const [direction, setDirection] =
    useState<OutstationDirection>('round-trip');
  const [selectedDestId, setSelectedDestId] = useState<string>('agra');
  const [customDistanceKm, setCustomDistanceKm] = useState<number>(320);
  const [selectedCabId, setSelectedCabId] = useState<CabClassId>('sedan');
  const [airportTerminal, setAirportTerminal] = useState<string>(
    AIRPORT_TERMINALS[0]
  );
  const [airportZoneId, setAirportZoneId] = useState<string>(
    AIRPORT_ZONES[0].id
  );
  const [localArea, setLocalArea] = useState<string>(LOCAL_AREAS[0]);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const selectedCab = useMemo(
    () =>
      FLEET_VEHICLES.find((v) => v.id === selectedCabId) ?? FLEET_VEHICLES[1],
    [selectedCabId]
  );

  const selectedRoute = useMemo(
    () => POPULAR_ROUTES.find((r) => r.id === selectedDestId) ?? null,
    [selectedDestId]
  );

  const isCustomCity = selectedDestId === 'custom';

  const calculation = useMemo(() => {
    if (tripMode === 'local') {
      const estimatedFare = selectedCab.local8HrRate;
      const summaryLabel = `Delhi Local 8Hr / 80 km (${localArea})`;
      const detailLine = 'Includes 8 hours & 80 km within Delhi NCR*';
      const whatsappMsg = `Hello Godspeed Taxi Services, I want to book a ${selectedCab.name} for ${summaryLabel}. Estimated tariff shown: ${formatINR(estimatedFare)}*. Please confirm availability.`;
      return {
        estimatedFare,
        summaryLabel,
        detailLine,
        whatsappMsg,
      };
    }

    if (tripMode === 'airport') {
      const zone =
        AIRPORT_ZONES.find((z) => z.id === airportZoneId) ?? AIRPORT_ZONES[0];
      const estimatedFare = selectedCab.airportRate + zone.surcharge;
      const summaryLabel = `IGI Airport (${airportTerminal.split(' (')[0]}) ↔ ${zone.label}`;
      const detailLine = 'Point-to-point AC airport transfer estimate*';
      const whatsappMsg = `Hello Godspeed Taxi Services, I need an IGI Airport cab (${selectedCab.name}) for ${airportTerminal} to/from ${zone.label}. Estimated fare shown: ${formatINR(estimatedFare)}*. Please confirm.`;
      return {
        estimatedFare,
        summaryLabel,
        detailLine,
        whatsappMsg,
      };
    }

    const oneWayKm = isCustomCity
      ? customDistanceKm
      : (selectedRoute?.oneWayKm ?? 230);
    const destName = isCustomCity
      ? `Custom City (${oneWayKm} km one-way)`
      : (selectedRoute?.routeTitle ?? 'Delhi to Agra');

    const billedKm = direction === 'round-trip' ? oneWayKm * 2 : oneWayKm;
    const multiplier = direction === 'round-trip' ? 1 : 1.15;
    const rawEstimate = Math.round(
      billedKm * selectedCab.perKmRate * multiplier
    );
    const estimatedFare = Math.round(rawEstimate / 10) * 10;

    const tripTypeText =
      direction === 'round-trip' ? 'Round Trip' : 'One-Way Drop';
    const summaryLabel = `${destName} · ${tripTypeText}`;
    const detailLine =
      direction === 'round-trip'
        ? `Approx. ${billedKm.toLocaleString('en-IN')} km total @ ₹${selectedCab.perKmRate}/km*`
        : `Approx. ${oneWayKm.toLocaleString('en-IN')} km one-way drop estimate*`;

    const whatsappMsg = `Hello Godspeed Taxi Services, I would like a quote/booking for ${destName} (${tripTypeText}) in a ${selectedCab.name}. Estimated distance: ~${billedKm} km, Indicative Fare: ${formatINR(estimatedFare)}*. Please share final quote.`;

    return {
      estimatedFare,
      summaryLabel,
      detailLine,
      whatsappMsg,
    };
  }, [
    tripMode,
    direction,
    isCustomCity,
    customDistanceKm,
    selectedRoute,
    selectedCab,
    airportTerminal,
    airportZoneId,
    localArea,
  ]);

  const handleCopySummary = async () => {
    const text = [
      'Godspeed Taxi Services — Trip Estimate',
      `Route / Package: ${calculation.summaryLabel}`,
      `Cab Class: ${selectedCab.name} (${selectedCab.models})`,
      `Indicative Fare: ${formatINR(calculation.estimatedFare)}* (${calculation.detailLine})`,
      `Book 24*7 Call / WhatsApp: ${PHONE_DISPLAY}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2400);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <section
      id="routes"
      className="border-b border-sky-100 bg-[#F4FAFF] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wide text-[#0369A1] sm:text-sm">
              Routes & Fare Estimator
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl [text-wrap:balance]">
              Pick a Delhi route & get an instant fare estimate.
            </h2>
          </div>
          <p className="max-w-md text-xs text-slate-600 sm:text-sm">
            Unified outstation route fares, Delhi local packages, and IGI
            Airport transfers—confirm directly on Call or WhatsApp.
          </p>
        </div>

        {/* Unified 2-Column Workspace: Left = Mode & Route Selector, Right = Cab Class & Live Quote */}
        <div className="mt-6 grid grid-cols-1 items-stretch gap-6 rounded-2xl border border-sky-200/80 bg-white p-4 shadow-xs sm:p-6 lg:grid-cols-12">
          {/* Left Column: Trip Mode + Destination / Package Controls */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              {/* Mode Tabs */}
              <div
                role="tablist"
                aria-label="Trip Mode"
                className="grid grid-cols-3 gap-1 rounded-xl bg-sky-50 p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={tripMode === 'outstation'}
                  onClick={() => setTripMode('outstation')}
                  className={`flex min-h-[42px] items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors duration-150 sm:text-sm ${
                    tripMode === 'outstation'
                      ? 'bg-[#0369A1] text-white shadow-xs'
                      : 'text-slate-700 hover:bg-white/70 hover:text-slate-950'
                  }`}
                >
                  <Route className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                  <span>Outstation</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={tripMode === 'local'}
                  onClick={() => setTripMode('local')}
                  className={`flex min-h-[42px] items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors duration-150 sm:text-sm ${
                    tripMode === 'local'
                      ? 'bg-[#0369A1] text-white shadow-xs'
                      : 'text-slate-700 hover:bg-white/70 hover:text-slate-950'
                  }`}
                >
                  <SlidersHorizontal className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                  <span className="truncate">8Hr / 80 km</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={tripMode === 'airport'}
                  onClick={() => setTripMode('airport')}
                  className={`flex min-h-[42px] items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors duration-150 sm:text-sm ${
                    tripMode === 'airport'
                      ? 'bg-[#0369A1] text-white shadow-xs'
                      : 'text-slate-700 hover:bg-white/70 hover:text-slate-950'
                  }`}
                >
                  <Plane className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                  <span>IGI Airport</span>
                </button>
              </div>

              {tripMode === 'outstation' && (
                <div className="mt-4 space-y-4">
                  {/* Header + Round Trip / One-Way Toggle */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900 sm:text-sm">
                      Popular Delhi Outstation Routes (Click to Estimate)
                    </span>
                    <div className="inline-flex rounded-lg border border-sky-200 bg-sky-50 p-0.5">
                      <button
                        type="button"
                        onClick={() => setDirection('round-trip')}
                        className={`min-h-[34px] whitespace-nowrap rounded-md px-3 py-1 text-xs font-bold transition-colors ${
                          direction === 'round-trip'
                            ? 'bg-white text-[#0369A1] shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        Round Trip
                      </button>
                      <button
                        type="button"
                        onClick={() => setDirection('one-way')}
                        className={`min-h-[34px] whitespace-nowrap rounded-md px-3 py-1 text-xs font-bold transition-colors ${
                          direction === 'one-way'
                            ? 'bg-white text-[#0369A1] shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        One-Way Drop
                      </button>
                    </div>
                  </div>

                  {/* Unified Route + Inline Fare Grid (no duplicate list!) */}
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
                    {POPULAR_ROUTES.map((route) => {
                      const active = selectedDestId === route.id;
                      return (
                        <button
                          key={route.id}
                          type="button"
                          onClick={() => setSelectedDestId(route.id)}
                          className={`min-h-[60px] rounded-xl border px-3 py-2 text-left transition-colors duration-150 ${
                            active
                              ? 'border-[#0284C7] bg-sky-50 text-[#075985] ring-1 ring-[#0284C7]'
                              : 'border-slate-200 bg-white text-slate-800 hover:border-sky-300 hover:bg-sky-50/40'
                          }`}
                        >
                          <div className="flex items-baseline justify-between gap-1.5">
                            <span className="truncate font-display text-sm font-bold text-slate-950">
                              {route.label}
                            </span>
                            <span className="shrink-0 text-[11px] font-medium tabular-nums text-slate-500">
                              ~{route.oneWayKm} km
                            </span>
                          </div>
                          <p className="mt-0.5 text-[11px] font-medium tabular-nums text-slate-600">
                            {route.driveTime} ·{' '}
                            <span className="font-bold text-[#0369A1]">
                              Sedan {formatINR(route.sedanRoundEstimate)}*
                            </span>
                          </p>
                          <p className="text-[11px] font-medium tabular-nums text-slate-500">
                            SUV {formatINR(route.suvRoundEstimate)}* round-trip
                          </p>
                        </button>
                      );
                    })}

                    <button
                      type="button"
                      onClick={() => setSelectedDestId('custom')}
                      className={`min-h-[60px] rounded-xl border px-3 py-2 text-left transition-colors duration-150 ${
                        isCustomCity
                          ? 'border-[#0284C7] bg-sky-50 text-[#075985] ring-1 ring-[#0284C7]'
                          : 'border-slate-200 bg-white text-slate-800 hover:border-sky-300 hover:bg-sky-50/40'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-1.5">
                        <span className="truncate font-display text-sm font-bold text-slate-950">
                          Custom City
                        </span>
                        <span className="shrink-0 text-[11px] font-semibold text-[#0369A1]">
                          Slider
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] font-medium tabular-nums text-slate-600">
                        100–1,200 km one-way
                      </p>
                      <p className="text-[11px] font-medium text-slate-500">
                        Pan-India routes
                      </p>
                    </button>
                  </div>

                  {/* Custom City Distance Slider */}
                  <div
                    className={`rounded-xl border px-4 py-3 transition-colors ${
                      isCustomCity
                        ? 'border-sky-300 bg-sky-50/60'
                        : 'border-slate-200 bg-slate-50/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <label
                        htmlFor="custom-distance-slider"
                        className="text-xs font-bold text-slate-900 sm:text-sm"
                      >
                        Custom One-Way Distance
                      </label>
                      <span className="font-display text-sm font-extrabold tabular-nums text-[#0369A1] sm:text-base">
                        {isCustomCity
                          ? customDistanceKm
                          : (selectedRoute?.oneWayKm ?? customDistanceKm)}{' '}
                        km
                      </span>
                    </div>
                    <input
                      id="custom-distance-slider"
                      type="range"
                      min={100}
                      max={1200}
                      step={10}
                      value={
                        isCustomCity
                          ? customDistanceKm
                          : (selectedRoute?.oneWayKm ?? customDistanceKm)
                      }
                      onChange={(e) => {
                        setSelectedDestId('custom');
                        setCustomDistanceKm(Number(e.target.value));
                      }}
                      className="godspeed-slider mt-2 w-full"
                    />
                    <div className="mt-1 flex justify-between text-[11px] font-medium tabular-nums text-slate-500">
                      <span>100 km</span>
                      <span>650 km</span>
                      <span>1,200 km</span>
                    </div>
                  </div>
                </div>
              )}

              {tripMode === 'local' && (
                <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50/50 p-4">
                  <label
                    htmlFor="local-pickup-area"
                    className="block text-sm font-bold text-slate-900"
                  >
                    Delhi NCR Pickup Zone (8 Hours / 80 km Package)
                  </label>
                  <select
                    id="local-pickup-area"
                    value={localArea}
                    onChange={(e) => setLocalArea(e.target.value)}
                    className="mt-2 min-h-[44px] w-full rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-900 focus:border-[#0284C7] focus:outline-none"
                  >
                    {LOCAL_AREAS.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                    Ideal for full-day Delhi sightseeing, business meetings, and
                    shopping stops. Extra hours or kilometers billed at actuals.*
                  </p>
                </div>
              )}

              {tripMode === 'airport' && (
                <div className="mt-4 grid grid-cols-1 gap-3.5 rounded-xl border border-sky-200 bg-sky-50/50 p-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="airport-terminal"
                      className="block text-sm font-bold text-slate-900"
                    >
                      IGI Terminal
                    </label>
                    <select
                      id="airport-terminal"
                      value={airportTerminal}
                      onChange={(e) => setAirportTerminal(e.target.value)}
                      className="mt-2 min-h-[44px] w-full rounded-lg border border-sky-200 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-[#0284C7] focus:outline-none"
                    >
                      {AIRPORT_TERMINALS.map((term) => (
                        <option key={term} value={term}>
                          {term}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="airport-zone"
                      className="block text-sm font-bold text-slate-900"
                    >
                      Pickup / Drop Zone
                    </label>
                    <select
                      id="airport-zone"
                      value={airportZoneId}
                      onChange={(e) => setAirportZoneId(e.target.value)}
                      className="mt-2 min-h-[44px] w-full rounded-lg border border-sky-200 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-[#0284C7] focus:outline-none"
                    >
                      {AIRPORT_ZONES.map((zone) => (
                        <option key={zone.id} value={zone.id}>
                          {zone.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Cab Class Selector + Live Fare Summary */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            {/* Cab Class Selector */}
            <div>
              <span className="block text-xs font-bold text-slate-900 sm:text-sm">
                Choose Cab Class
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {FLEET_VEHICLES.map((cab) => {
                  const isSelected = cab.id === selectedCabId;
                  return (
                    <button
                      key={cab.id}
                      type="button"
                      onClick={() => setSelectedCabId(cab.id)}
                      className={`flex min-h-[62px] flex-col justify-between rounded-xl border px-3 py-2 text-left transition-colors duration-150 ${
                        isSelected
                          ? 'border-[#0284C7] bg-sky-50 text-[#075985] ring-1 ring-[#0284C7]'
                          : 'border-slate-200 bg-white text-slate-800 hover:border-sky-300'
                      }`}
                    >
                      <span className="text-xs font-bold leading-snug sm:text-sm">
                        {cab.shortName}
                      </span>
                      <span className="mt-1 flex items-center justify-between text-[11px] font-semibold text-slate-500">
                        <span>{cab.seats}</span>
                        <span className="font-extrabold tabular-nums text-[#0369A1]">
                          ₹{cab.perKmRate}/km*
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Fare Summary Card */}
            <div className="flex flex-1 flex-col justify-between rounded-xl bg-gradient-to-br from-[#075985] via-[#0369A1] to-[#0284C7] p-5 text-white">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-bold tracking-wide text-[#FACC15]">
                      Estimated Trip Summary
                    </p>
                    <p className="mt-1 font-display text-base font-bold text-white sm:text-lg">
                      {calculation.summaryLabel}
                    </p>
                    <p className="mt-0.5 text-xs text-sky-100">
                      {selectedCab.name} · {selectedCab.seats}
                    </p>
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="text-[11px] font-medium text-sky-100">
                      Indicative Fare
                    </p>
                    <p className="font-display text-3xl font-extrabold tabular-nums text-[#FACC15]">
                      {formatINR(calculation.estimatedFare)}*
                    </p>
                  </div>
                </div>

                <p className="mt-3 border-t border-white/15 pt-2.5 text-xs leading-relaxed text-sky-100">
                  {calculation.detailLine} Tolls, state border taxes, parking,
                  and driver night allowance (if applicable) are billed extra at
                  actuals.
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <a
                  href={PHONE_TEL}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#FACC15] px-3.5 py-2 text-sm font-bold tabular-nums text-[#0F172A] transition-colors duration-150 hover:bg-[#EAB308]"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  Call {PHONE_DISPLAY}
                </a>

                <a
                  href={buildWhatsAppLink(calculation.whatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-emerald-600 px-3.5 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-500"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  Book on WhatsApp
                </a>

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-white/30 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-white/20"
                >
                  {copiedSummary ? (
                    <>
                      <Check className="h-4 w-4 text-[#FACC15]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy Summary
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
