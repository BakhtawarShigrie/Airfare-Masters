"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  AIRPORTS,
  Airport,
  CabinClass,
  MultiCityLeg,
  TripType,
} from "../types";

export interface SearchCriteria {
  tripType: TripType;
  fromAirport: Airport | null;
  toAirport: Airport | null;
  departureDate: string;
  returnDate: string;
  multiLegs: MultiCityLeg[];
  adults: number;
  children: number;
  infants: number;
  cabinClass: CabinClass;
  nearbyAirports: boolean;
  directOnly: boolean;
}

interface FlightSearchWidgetProps {
  tripType: TripType;
  setTripType: (type: TripType) => void;
  isSearching: boolean;
  onSearch: (criteria: SearchCriteria) => void;
}

function getLocalTodayISO(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
    now.getDate()
  ).padStart(2, "0")}`;
}

function addDaysISO(baseISO: string, days: number): string {
  const [y, m, d] = baseISO.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(
    dt.getDate()
  ).padStart(2, "0")}`;
}

export default function FlightSearchWidget({
  tripType,
  setTripType,
  isSearching,
  onSearch,
}: FlightSearchWidgetProps) {
  const [todayISO, setTodayISO] = useState<string>("");

  const [fromAirport, setFromAirport] = useState<Airport | null>(AIRPORTS[0]);
  const [fromQuery, setFromQuery] = useState("Lahore (LHE)");
  const [toAirport, setToAirport] = useState<Airport | null>(AIRPORTS[6]);
  const [toQuery, setToQuery] = useState("Dubai (DXB)");
  const [departureDate, setDepartureDate] = useState<string>("");
  const [returnDate, setReturnDate] = useState<string>("");

  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const [multiLegs, setMultiLegs] = useState<MultiCityLeg[]>([
    {
      id: "leg-1",
      from: AIRPORTS[0],
      fromQuery: "Lahore (LHE)",
      to: AIRPORTS[6],
      toQuery: "Dubai (DXB)",
      date: "",
    },
    {
      id: "leg-2",
      from: AIRPORTS[6],
      fromQuery: "Dubai (DXB)",
      to: AIRPORTS[9],
      toQuery: "Jeddah (JED)",
      date: "",
    },
  ]);

  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [cabinClass, setCabinClass] = useState<CabinClass>("Economy");
  const [paxOpen, setPaxOpen] = useState(false);

  const [nearbyAirports, setNearbyAirports] = useState(false);
  const [directOnly, setDirectOnly] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const formRef = useRef<HTMLFormElement>(null);

  // Hydrate client dates safely outside prerender and async to satisfy React 19 ESLint
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const today = getLocalTodayISO();
      setTodayISO(today);
      setDepartureDate((prev) => prev || addDaysISO(today, 3));
      setReturnDate((prev) => prev || addDaysISO(today, 10));
      setMultiLegs((prev) =>
        prev.map((leg, idx) => ({
          ...leg,
          date: leg.date || addDaysISO(today, 3 + idx * 4),
        }))
      );
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (formRef.current && !formRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
        setPaxOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filterAirports = (query: string) => {
    const q = query.trim().toLowerCase();
    if (!q) return AIRPORTS.slice(0, 8);
    return AIRPORTS.filter(
      (a: Airport) =>
        a.city.toLowerCase().includes(q) ||
        a.code.toLowerCase().includes(q) ||
        a.country.toLowerCase().includes(q) ||
        a.name.toLowerCase().includes(q)
    ).slice(0, 8);
  };

  const handleSwapCities = () => {
    const tempAirport = fromAirport;
    const tempQuery = fromQuery;
    setFromAirport(toAirport);
    setFromQuery(toQuery);
    setToAirport(tempAirport);
    setToQuery(tempQuery);
    setFormError(null);
  };

  const handleDepartureChange = (newDep: string) => {
    setDepartureDate(newDep);
    if (returnDate && newDep > returnDate) {
      setReturnDate(addDaysISO(newDep, 3));
    }
  };

  const updateLeg = (id: string, patch: Partial<MultiCityLeg>) => {
    setMultiLegs((prev) => prev.map((leg) => (leg.id === id ? { ...leg, ...patch } : leg)));
  };

  const addMultiLeg = () => {
    if (multiLegs.length >= 5) return;
    const lastLeg = multiLegs[multiLegs.length - 1];
    const base = lastLeg?.date || todayISO || getLocalTodayISO();
    const nextDate = addDaysISO(base, 3);
    setMultiLegs((prev) => [
      ...prev,
      {
        id: `leg-${Date.now()}`,
        from: lastLeg?.to || null,
        fromQuery: lastLeg?.to ? `${lastLeg.to.city} (${lastLeg.to.code})` : "",
        to: null,
        toQuery: "",
        date: nextDate,
      },
    ]);
  };

  const removeMultiLeg = (id: string) => {
    if (multiLegs.length <= 2) return;
    setMultiLegs((prev) => prev.filter((l) => l.id !== id));
  };

  const totalPassengers = adults + children + infants;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (tripType !== "multi-city") {
      if (!fromAirport) {
        setFormError("Please select a valid Departure City / Airport from the list.");
        return;
      }
      if (!toAirport) {
        setFormError("Please select a valid Arrival City / Airport from the list.");
        return;
      }
      if (fromAirport.code === toAirport.code) {
        setFormError("Departure and Arrival airports cannot be the same.");
        return;
      }
      if (!departureDate) {
        setFormError("Please select your Departure Date.");
        return;
      }
      if (tripType === "round-trip" && (!returnDate || returnDate < departureDate)) {
        setFormError("Please select a valid Return Date on or after the Departure Date.");
        return;
      }
    } else {
      for (let i = 0; i < multiLegs.length; i++) {
        const leg = multiLegs[i];
        if (!leg.from || !leg.to || !leg.date) {
          setFormError(`Please complete From, To, and Date for Flight ${i + 1}.`);
          return;
        }
        if (leg.from.code === leg.to.code) {
          setFormError(`Flight ${i + 1}: Departure and Arrival airports cannot be identical.`);
          return;
        }
      }
    }

    setActiveDropdown(null);
    setPaxOpen(false);
    onSearch({
      tripType,
      fromAirport,
      toAirport,
      departureDate,
      returnDate,
      multiLegs,
      adults,
      children,
      infants,
      cabinClass,
      nearbyAirports,
      directOnly,
    });
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="w-full max-w-5xl mx-auto relative z-30"
    >
      {/* Trip Type Tabs */}
      <div className="flex items-center justify-stretch sm:justify-center md:mr-36">
        <div className="grid grid-cols-3 sm:inline-flex w-full sm:w-auto bg-white/95 backdrop-blur-md rounded-t-2xl rounded-b-none overflow-hidden shadow-md border-b border-slate-200/80">
          <button
            type="button"
            onClick={() => {
              setTripType("one-way");
              setFormError(null);
            }}
            className={`flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-5 py-3 sm:py-2.5 lg:py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              tripType === "one-way"
                ? "bg-[#0B63E5] text-white shadow-inner"
                : "text-slate-700 hover:bg-slate-100"
            }`}
          >
            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 -rotate-45 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
            </svg>
            <span>One Way</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setTripType("round-trip");
              setFormError(null);
            }}
            className={`flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-5 py-3 sm:py-2.5 lg:py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer border-x border-slate-200/80 ${
              tripType === "round-trip"
                ? "bg-[#0B63E5] text-white shadow-inner"
                : "text-slate-700 hover:bg-slate-100"
            }`}
          >
            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 3 4 7l4 4" />
              <path d="M4 7h16" />
              <path d="m16 21 4-4-4-4" />
              <path d="M20 17H4" />
            </svg>
            <span>Round Trip</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setTripType("multi-city");
              setFormError(null);
            }}
            className={`flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-5 py-3 sm:py-2.5 lg:py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              tripType === "multi-city"
                ? "bg-[#0B63E5] text-white shadow-inner"
                : "text-slate-700 hover:bg-slate-100"
            }`}
          >
            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 3 4 7l4 4" />
              <path d="M4 7h16" />
              <path d="m16 21 4-4-4-4" />
              <path d="M20 17H4" />
            </svg>
            <span>Multi-City</span>
          </button>
        </div>
      </div>

      {/* White Search Box Card */}
      <div className="bg-white/95 backdrop-blur-md rounded-t-none rounded-b-2xl sm:rounded-2xl md:rounded-3xl p-4 sm:p-5 lg:p-4 xl:p-5 shadow-[0_20px_50px_rgba(4,24,68,0.35)] border border-white">
        {formError && (
          <div className="mb-3 px-3.5 py-2 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm font-medium flex items-center justify-between">
            <span>{formError}</span>
            <button
              type="button"
              onClick={() => setFormError(null)}
              className="text-red-500 hover:text-red-700 font-bold ml-3 cursor-pointer"
            >
              ✕
            </button>
          </div>
        )}

        {tripType !== "multi-city" ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-end">
            {/* From Airport */}
            <div className="md:col-span-3 relative">
              <label className="flex items-center gap-1.5 text-xs font-bold text-[#0F2942] mb-1">
                <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                From
              </label>
              <div className="relative flex items-center border border-slate-200 rounded-xl px-3 py-2 bg-white focus-within:border-[#0B63E5] focus-within:ring-2 focus-within:ring-[#0B63E5]/15 transition">
                <svg className="w-4 h-4 text-[#0B63E5] shrink-0 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <input
                  type="text"
                  value={fromQuery}
                  onFocus={() => {
                    setActiveDropdown("from");
                    setPaxOpen(false);
                  }}
                  onChange={(e) => {
                    setFromQuery(e.target.value);
                    setFromAirport(null);
                    setActiveDropdown("from");
                  }}
                  placeholder="City or Airport (e.g. LHE)"
                  className="w-full text-sm font-medium text-slate-800 placeholder:text-slate-400 placeholder:font-normal focus:outline-none bg-transparent"
                />
                {fromQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setFromQuery("");
                      setFromAirport(null);
                      setActiveDropdown("from");
                    }}
                    className="text-xs text-slate-400 hover:text-slate-600 px-1 cursor-pointer"
                  >
                    ✕
                  </button>
                )}
              </div>

              {activeDropdown === "from" && (
                <div className="absolute left-0 right-0 md:w-72 mt-1.5 bg-white rounded-xl shadow-2xl border border-slate-200 max-h-60 overflow-y-auto z-50">
                  {filterAirports(fromQuery).length === 0 ? (
                    <div className="p-3 text-xs text-slate-500">No matching airports found</div>
                  ) : (
                    filterAirports(fromQuery).map((airport: Airport) => (
                      <button
                        key={airport.code}
                        type="button"
                        onClick={() => {
                          setFromAirport(airport);
                          setFromQuery(`${airport.city} (${airport.code})`);
                          setActiveDropdown("to");
                        }}
                        className="w-full text-left px-3.5 py-2.5 hover:bg-blue-50 flex items-center justify-between border-b border-slate-100 last:border-none transition cursor-pointer"
                      >
                        <div>
                          <div className="text-sm font-semibold text-slate-800">
                            {airport.city}, {airport.country}
                          </div>
                          <div className="text-[11px] text-slate-500 truncate max-w-46.25">
                            {airport.name}
                          </div>
                        </div>
                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-100 text-[#0B63E5]">
                          {airport.code}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Swap Button */}
            <div className="md:col-span-1 flex justify-center pb-0.5">
              <button
                type="button"
                onClick={handleSwapCities}
                aria-label="Swap departure and arrival cities"
                className="w-8 h-8 lg:w-9 lg:h-9 rounded-full border border-slate-200 bg-white hover:bg-blue-50 hover:border-[#0B63E5] text-[#0B63E5] flex items-center justify-center shadow-sm transition cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 3 4 7l4 4" />
                  <path d="M4 7h16" />
                  <path d="m16 21 4-4-4-4" />
                  <path d="M20 17H4" />
                </svg>
              </button>
            </div>

            {/* To Airport */}
            <div className="md:col-span-3 relative">
              <label className="flex items-center gap-1.5 text-xs font-bold text-[#0F2942] mb-1">
                <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                To
              </label>
              <div className="relative flex items-center border border-slate-200 rounded-xl px-3 py-2 bg-white focus-within:border-[#0B63E5] focus-within:ring-2 focus-within:ring-[#0B63E5]/15 transition">
                <svg className="w-4 h-4 text-[#0B63E5] shrink-0 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <input
                  type="text"
                  value={toQuery}
                  onFocus={() => {
                    setActiveDropdown("to");
                    setPaxOpen(false);
                  }}
                  onChange={(e) => {
                    setToQuery(e.target.value);
                    setToAirport(null);
                    setActiveDropdown("to");
                  }}
                  placeholder="City or Airport (e.g. DXB)"
                  className="w-full text-sm font-medium text-slate-800 placeholder:text-slate-400 placeholder:font-normal focus:outline-none bg-transparent"
                />
                {toQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setToQuery("");
                      setToAirport(null);
                      setActiveDropdown("to");
                    }}
                    className="text-xs text-slate-400 hover:text-slate-600 px-1 cursor-pointer"
                  >
                    ✕
                  </button>
                )}
              </div>

              {activeDropdown === "to" && (
                <div className="absolute left-0 right-0 md:w-72 mt-1.5 bg-white rounded-xl shadow-2xl border border-slate-200 max-h-60 overflow-y-auto z-50">
                  {filterAirports(toQuery).length === 0 ? (
                    <div className="p-3 text-xs text-slate-500">No matching airports found</div>
                  ) : (
                    filterAirports(toQuery).map((airport: Airport) => (
                      <button
                        key={airport.code}
                        type="button"
                        onClick={() => {
                          setToAirport(airport);
                          setToQuery(`${airport.city} (${airport.code})`);
                          setActiveDropdown(null);
                        }}
                        className="w-full text-left px-3.5 py-2.5 hover:bg-blue-50 flex items-center justify-between border-b border-slate-100 last:border-none transition cursor-pointer"
                      >
                        <div>
                          <div className="text-sm font-semibold text-slate-800">
                            {airport.city}, {airport.country}
                          </div>
                          <div className="text-[11px] text-slate-500 truncate max-w-46.25">
                            {airport.name}
                          </div>
                        </div>
                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-100 text-[#0B63E5]">
                          {airport.code}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Departure Date (and Return Date if Round Trip) */}
            <div className={tripType === "round-trip" ? "md:col-span-3" : "md:col-span-2"}>
              <div
                className={`grid ${
                  tripType === "round-trip" ? "grid-cols-2 gap-2" : "grid-cols-1"
                }`}
              >
                <div>
                  <label className="block text-xs font-bold text-[#0F2942] mb-1">
                    Departure
                  </label>
                  <div className="relative flex items-center border border-slate-200 rounded-xl px-2.5 py-2 bg-white focus-within:border-[#0B63E5] focus-within:ring-2 focus-within:ring-[#0B63E5]/15 transition">
                    <input
                      type="date"
                      min={todayISO || undefined}
                      value={departureDate}
                      onChange={(e) => handleDepartureChange(e.target.value)}
                      className="w-full text-xs sm:text-sm font-medium text-slate-800 focus:outline-none bg-transparent cursor-pointer"
                    />
                  </div>
                </div>

                {tripType === "round-trip" && (
                  <div>
                    <label className="block text-xs font-bold text-[#0F2942] mb-1">
                      Return
                    </label>
                    <div className="relative flex items-center border border-slate-200 rounded-xl px-2.5 py-2 bg-white focus-within:border-[#0B63E5] focus-within:ring-2 focus-within:ring-[#0B63E5]/15 transition">
                      <input
                        type="date"
                        min={departureDate || todayISO || undefined}
                        value={returnDate}
                        onChange={(e) => setReturnDate(e.target.value)}
                        className="w-full text-xs sm:text-sm font-medium text-slate-800 focus:outline-none bg-transparent cursor-pointer"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Passengers & Cabin Popup Trigger */}
            <div className={tripType === "round-trip" ? "md:col-span-2 relative" : "md:col-span-3 relative"}>
              <label className="block text-xs font-bold text-[#0F2942] mb-1">
                Passengers & Class
              </label>
              <button
                type="button"
                onClick={() => {
                  setPaxOpen(!paxOpen);
                  setActiveDropdown(null);
                }}
                className="w-full flex items-center justify-between border border-slate-200 rounded-xl px-3 py-2 bg-white hover:border-[#0B63E5] focus:border-[#0B63E5] focus:ring-2 focus:ring-[#0B63E5]/15 transition text-left cursor-pointer"
              >
                <div className="flex items-center min-w-0">
                  <svg className="w-4 h-4 text-[#0B63E5] shrink-0 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                  <span className="text-xs sm:text-sm font-medium text-slate-800 truncate">
                    {totalPassengers} Pax · {cabinClass}
                  </span>
                </div>
                <svg className="w-4 h-4 text-slate-400 shrink-0 ml-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {paxOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 z-50">
                  <div className="space-y-3">
                    {/* Adults */}
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-bold text-slate-800">Adults</div>
                        <div className="text-[11px] text-slate-500">12+ years</div>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => {
                            const next = Math.max(1, adults - 1);
                            setAdults(next);
                            if (infants > next) setInfants(next);
                          }}
                          className="w-7 h-7 rounded-full border border-slate-300 text-slate-700 hover:bg-slate-100 font-bold cursor-pointer"
                        >
                          -
                        </button>
                        <span className="w-5 text-center text-sm font-bold text-slate-800">
                          {adults}
                        </span>
                        <button
                          type="button"
                          onClick={() => setAdults(Math.min(9, adults + 1))}
                          className="w-7 h-7 rounded-full border border-slate-300 text-slate-700 hover:bg-slate-100 font-bold cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Children */}
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-bold text-slate-800">Children</div>
                        <div className="text-[11px] text-slate-500">2 – 11 years</div>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setChildren(Math.max(0, children - 1))}
                          className="w-7 h-7 rounded-full border border-slate-300 text-slate-700 hover:bg-slate-100 font-bold cursor-pointer"
                        >
                          -
                        </button>
                        <span className="w-5 text-center text-sm font-bold text-slate-800">
                          {children}
                        </span>
                        <button
                          type="button"
                          onClick={() => setChildren(Math.min(9, children + 1))}
                          className="w-7 h-7 rounded-full border border-slate-300 text-slate-700 hover:bg-slate-100 font-bold cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Infants */}
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-bold text-slate-800">Infants</div>
                        <div className="text-[11px] text-slate-500">Under 2 years (on lap)</div>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setInfants(Math.max(0, infants - 1))}
                          className="w-7 h-7 rounded-full border border-slate-300 text-slate-700 hover:bg-slate-100 font-bold cursor-pointer"
                        >
                          -
                        </button>
                        <span className="w-5 text-center text-sm font-bold text-slate-800">
                          {infants}
                        </span>
                        <button
                          type="button"
                          onClick={() => setInfants(Math.min(adults, infants + 1))}
                          className="w-7 h-7 rounded-full border border-slate-300 text-slate-700 hover:bg-slate-100 font-bold cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Cabin Class */}
                    <div className="pt-2.5 border-t border-slate-100">
                      <div className="text-xs font-bold text-slate-700 mb-2">Cabin Class</div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {(
                          ["Economy", "Premium Economy", "Business", "First Class"] as CabinClass[]
                        ).map((cls) => (
                          <button
                            key={cls}
                            type="button"
                            onClick={() => setCabinClass(cls)}
                            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                              cabinClass === cls
                                ? "bg-[#0B63E5] text-white border-[#0B63E5]"
                                : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                            }`}
                          >
                            {cls}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setPaxOpen(false)}
                      className="w-full py-2 rounded-xl bg-[#0B63E5] text-white text-xs font-bold hover:bg-[#0954C4] transition cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* MULTI-CITY LEGS FORM */
          <div className="space-y-2.5">
            {multiLegs.map((leg, index) => (
              <div
                key={leg.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-end p-2.5 rounded-xl bg-slate-50/80 border border-slate-200/70"
              >
                <div className="md:col-span-4 relative">
                  <label className="block text-[11px] font-bold text-[#0F2942] mb-1">
                    Flight {index + 1} · From
                  </label>
                  <input
                    type="text"
                    value={leg.fromQuery}
                    onFocus={() => setActiveDropdown(`${leg.id}-from`)}
                    onChange={(e) => {
                      updateLeg(leg.id, { fromQuery: e.target.value, from: null });
                      setActiveDropdown(`${leg.id}-from`);
                    }}
                    placeholder="Departure City"
                    className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-800 bg-white focus:border-[#0B63E5] focus:outline-none"
                  />
                  {activeDropdown === `${leg.id}-from` && (
                    <div className="absolute left-0 right-0 mt-1 bg-white rounded-xl shadow-xl border border-slate-200 max-h-48 overflow-y-auto z-50">
                      {filterAirports(leg.fromQuery).map((airport: Airport) => (
                        <button
                          key={airport.code}
                          type="button"
                          onClick={() => {
                            updateLeg(leg.id, {
                              from: airport,
                              fromQuery: `${airport.city} (${airport.code})`,
                            });
                            setActiveDropdown(`${leg.id}-to`);
                          }}
                          className="w-full text-left px-3 py-2 hover:bg-blue-50 flex items-center justify-between text-xs border-b border-slate-100 cursor-pointer"
                        >
                          <span className="font-semibold text-slate-800">{airport.city}</span>
                          <span className="font-bold text-[#0B63E5]">{airport.code}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="md:col-span-4 relative">
                  <label className="block text-[11px] font-bold text-[#0F2942] mb-1">
                    To
                  </label>
                  <input
                    type="text"
                    value={leg.toQuery}
                    onFocus={() => setActiveDropdown(`${leg.id}-to`)}
                    onChange={(e) => {
                      updateLeg(leg.id, { toQuery: e.target.value, to: null });
                      setActiveDropdown(`${leg.id}-to`);
                    }}
                    placeholder="Arrival City"
                    className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-800 bg-white focus:border-[#0B63E5] focus:outline-none"
                  />
                  {activeDropdown === `${leg.id}-to` && (
                    <div className="absolute left-0 right-0 mt-1 bg-white rounded-xl shadow-xl border border-slate-200 max-h-48 overflow-y-auto z-50">
                      {filterAirports(leg.toQuery).map((airport: Airport) => (
                        <button
                          key={airport.code}
                          type="button"
                          onClick={() => {
                            updateLeg(leg.id, {
                              to: airport,
                              toQuery: `${airport.city} (${airport.code})`,
                            });
                            setActiveDropdown(null);
                          }}
                          className="w-full text-left px-3 py-2 hover:bg-blue-50 flex items-center justify-between text-xs border-b border-slate-100 cursor-pointer"
                        >
                          <span className="font-semibold text-slate-800">{airport.city}</span>
                          <span className="font-bold text-[#0B63E5]">{airport.code}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="md:col-span-3">
                  <label className="block text-[11px] font-bold text-[#0F2942] mb-1">
                    Date
                  </label>
                  <input
                    type="date"
                    min={
                      index > 0 && multiLegs[index - 1].date
                        ? multiLegs[index - 1].date
                        : todayISO || undefined
                    }
                    value={leg.date}
                    onChange={(e) => updateLeg(leg.id, { date: e.target.value })}
                    className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-800 bg-white focus:border-[#0B63E5] focus:outline-none cursor-pointer"
                  />
                </div>

                <div className="md:col-span-1 flex justify-end">
                  {multiLegs.length > 2 && (
                    <button
                      type="button"
                      onClick={() => removeMultiLeg(leg.id)}
                      title="Remove Flight"
                      className="px-2.5 py-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 text-xs font-bold cursor-pointer"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>
            ))}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              {multiLegs.length < 5 && (
                <button
                  type="button"
                  onClick={addMultiLeg}
                  className="text-xs sm:text-sm font-bold text-[#0B63E5] hover:underline cursor-pointer"
                >
                  + Add Another Flight
                </button>
              )}
              <div className="text-xs font-semibold text-slate-600">
                Passengers: {totalPassengers} ({adults}A, {children}C, {infants}I) ·{" "}
                <button
                  type="button"
                  onClick={() => setCabinClass(cabinClass === "Economy" ? "Business" : "Economy")}
                  className="text-[#0B63E5] underline cursor-pointer"
                >
                  {cabinClass}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Action Row */}
        <div className="mt-3 lg:mt-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-600 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={nearbyAirports}
                onChange={(e) => setNearbyAirports(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-[#0B63E5] focus:ring-[#0B63E5]"
              />
              Search Nearby Airports
            </label>

            <label className="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-600 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={directOnly}
                onChange={(e) => setDirectOnly(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-[#0B63E5] focus:ring-[#0B63E5]"
              />
              Direct Flights Only
            </label>
          </div>

          <button
            type="submit"
            disabled={isSearching}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-linear-to-r from-[#0B63E5] to-[#0052CC] hover:from-[#0954C4] hover:to-[#0043A8] disabled:opacity-70 text-white font-semibold text-sm lg:text-base px-7 py-2.5 rounded-xl shadow-lg shadow-blue-600/30 transition-all cursor-pointer"
          >
            {isSearching ? (
              <>
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Searching Fares...
              </>
            ) : (
              <>
                <svg className="w-4 h-4 stroke-[2.5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                Search Flights
                <svg className="w-4 h-4 stroke-[2.5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}