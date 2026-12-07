"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  VISA_COUNTRIES,
  VISA_REGIONS,
  VisaCountry,
  VisaRegion,
  smartSearchVisaCountries,
} from "../data/visaCountries";

interface VisaExplorerSectionProps {
  onSelectCountry: (country: VisaCountry) => void;
}

export default function VisaExplorerSection({
  onSelectCountry,
}: VisaExplorerSectionProps) {
  const [selectedRegion, setSelectedRegion] = useState<"All" | VisaRegion>("All");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      const timer = window.setTimeout(() => {
        searchInputRef.current?.focus();
      }, 150);
      return () => window.clearTimeout(timer);
    }
  }, [searchOpen]);

  const handleOpenSearch = () => {
    setSearchOpen(true);
  };

  const handleCloseSearch = () => {
    setSearchQuery("");
    setSearchOpen(false);
  };

  const filteredCountries = useMemo(() => {
    // When user types in search, search across all countries so city/country queries always find a match
    const baseList =
      searchQuery.trim().length > 0
        ? VISA_COUNTRIES
        : selectedRegion === "All"
        ? VISA_COUNTRIES
        : VISA_COUNTRIES.filter((c) => c.region === selectedRegion);

    return smartSearchVisaCountries(baseList, searchQuery);
  }, [selectedRegion, searchQuery]);

  return (
    <section
      id="visa-countries-section"
      className="w-full bg-linear-to-b from-[#F4F8FF] via-white to-[#EEF5FF] py-16 sm:py-20 px-5 sm:px-8 lg:px-12 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[#0B63E5] text-xs font-extrabold uppercase tracking-widest mb-3">
            Worldwide Visa Assistance
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-black text-[#0F2942] tracking-tight">
            Explore Visa <span className="text-[#0B63E5]">Destinations</span>
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 font-medium">
            Filter by region or search by country, capital, or major city to start
            your visa application.
          </p>
        </div>

        {/* Top Control Row: 5 Region Tabs + Animated Slide Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10 bg-white p-3 rounded-3xl shadow-sm border border-blue-100">
          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <button
              type="button"
              onClick={() => {
                setSelectedRegion("All");
                setSearchQuery("");
              }}
              className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedRegion === "All" && !searchQuery
                  ? "bg-[#0B63E5] text-white shadow-md shadow-blue-600/25"
                  : "bg-slate-50 text-[#0F2942] hover:bg-blue-50"
              }`}
            >
              All ({VISA_COUNTRIES.length})
            </button>

            {VISA_REGIONS.map((region) => {
              const count = VISA_COUNTRIES.filter((c) => c.region === region).length;
              const isActive = selectedRegion === region && !searchQuery;
              return (
                <button
                  key={region}
                  type="button"
                  onClick={() => {
                    setSelectedRegion(region);
                    setSearchQuery("");
                  }}
                  className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#0B63E5] text-white shadow-md shadow-blue-600/25"
                      : "bg-slate-50 text-[#0F2942] hover:bg-blue-50"
                  }`}
                >
                  {region}{" "}
                  <span
                    className={`ml-1 text-[11px] ${
                      isActive ? "text-blue-100" : "text-slate-400"
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Animated Slide-Open / Slide-Close Search Bar */}
          <div className="flex items-center justify-end shrink-0">
            <div
              className={`flex items-center rounded-2xl border transition-all duration-300 ease-in-out overflow-hidden ${
                searchOpen
                  ? "w-full sm:w-80 bg-[#F8FBFF] border-[#0B63E5] ring-3 ring-[#0B63E5]/15 px-3.5 py-2"
                  : "w-11 h-11 bg-[#0B63E5] hover:bg-[#0954C4] border-transparent justify-center shadow-md shadow-blue-600/25"
              }`}
            >
              {!searchOpen ? (
                <button
                  type="button"
                  onClick={handleOpenSearch}
                  aria-label="Search countries or cities"
                  className="w-full h-full flex items-center justify-center text-white cursor-pointer"
                >
                  <svg
                    className="w-5 h-5 stroke-[2.4]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                  </svg>
                </button>
              ) : (
                <>
                  <svg
                    className="w-4 h-4 text-[#0B63E5] shrink-0 mr-2.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                  </svg>
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search country, US, London, Tokyo..."
                    className="w-full text-xs sm:text-sm font-semibold text-[#0F2942] placeholder:text-slate-400 placeholder:font-normal bg-transparent focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleCloseSearch}
                    aria-label="Close search"
                    className="ml-2 w-6 h-6 rounded-full hover:bg-slate-200/80 text-slate-500 hover:text-[#0F2942] flex items-center justify-center text-xs font-bold shrink-0 transition cursor-pointer"
                  >
                    ✕
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Active Search Hint */}
        {searchQuery.trim() && (
          <div className="mb-6 flex items-center justify-between text-xs sm:text-sm text-slate-600 px-1">
            <span>
              Showing <strong>{filteredCountries.length}</strong> matching{" "}
              {filteredCountries.length === 1 ? "destination" : "destinations"} for{" "}
              <span className="font-bold text-[#0B63E5]">&ldquo;{searchQuery}&rdquo;</span>
            </span>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="text-xs font-bold text-[#FF2E55] hover:underline cursor-pointer"
            >
              Reset Search
            </button>
          </div>
        )}

        {/* Country Cards Grid */}
        {filteredCountries.length === 0 ? (
          <div className="bg-white rounded-3xl border border-blue-100 p-12 text-center shadow-xs">
            <div className="text-lg font-extrabold text-[#0F2942]">
              No matching country found
            </div>
            <p className="text-sm text-slate-500 mt-1">
              Try searching by another country name or major city (e.g. London,
              Dubai, Tokyo, Paris, Toronto).
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedRegion("All");
              }}
              className="mt-4 px-5 py-2.5 rounded-xl bg-[#0B63E5] text-white text-xs font-bold cursor-pointer"
            >
              Show All Countries
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {filteredCountries.map((country) => (
              <div
                key={country.id}
                onClick={() => onSelectCountry(country)}
                className="group bg-white rounded-3xl border border-blue-100 hover:border-[#0B63E5] shadow-xs hover:shadow-xl hover:shadow-blue-600/10 hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between cursor-pointer"
              >
                {/* Top Visual Header (Photo if available, or stylized flag banner) */}
                <div className="relative h-36 w-full overflow-hidden bg-linear-to-br from-[#082552] via-[#0B3C8A] to-[#0B63E5]">
                  {country.imageUrl ? (
                    <>
                      <img
                        src={country.imageUrl}
                        alt={country.name}
                        loading="lazy"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
                    </>
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center opacity-20">
                      <img
                        src={`https://flagcdn.com/w160/${country.isoCode}.png`}
                        alt=""
                        className="w-full h-full object-cover blur-[1px]"
                      />
                    </div>
                  )}

                  {/* Region Badge */}
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-slate-950/55 backdrop-blur-md border border-white/15 text-[10px] font-bold text-white">
                    {country.region}
                  </span>

                  {/* Circular Flag Badge */}
                  <div className="absolute bottom-3 left-4 flex items-center gap-2.5">
                    <img
                      src={`https://flagcdn.com/w80/${country.isoCode}.png`}
                      alt={`${country.name} flag`}
                      className="w-9 h-9 rounded-full object-cover border-2 border-white shadow-md bg-white shrink-0"
                    />
                    <span className="text-xs font-extrabold uppercase tracking-wider text-white/95 drop-shadow-xs">
                      {country.isoCode.toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-extrabold text-[#0F2942] group-hover:text-[#0B63E5] transition-colors leading-snug">
                      {country.name}
                    </h3>

                    <div className="mt-3 space-y-1.5 text-xs text-slate-500">
                      <div className="flex items-center justify-between">
                        <span>Visa Category:</span>
                        <span className="font-bold text-[#0F2942]">
                          {country.visaType}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Processing:</span>
                        <span className="font-semibold text-emerald-600">
                          {country.processingTime}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="mt-5 w-full py-2.5 px-4 rounded-xl bg-blue-50 group-hover:bg-[#0B63E5] text-[#0B63E5] group-hover:text-white font-extrabold text-xs flex items-center justify-between transition-colors cursor-pointer"
                  >
                    <span>Apply for Visa</span>
                    <span>&rarr;</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}