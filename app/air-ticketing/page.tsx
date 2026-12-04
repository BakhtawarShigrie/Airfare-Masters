"use client";

import React, { useState, useRef } from "react";
import Navbar from "../../components/Navbar";
import FlightSearchWidget, {
  SearchCriteria,
} from "./components/FlightSearchWidget";
import FlightResultsSection from "./components/FlightResultsSection";
import TicketingBottomSections from "./components/TicketingBottomSections";
import { FlightOffer, SAMPLE_CARRIERS, TripType } from "./types";

const HERO_BG_URL =
  "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796387620/hero-background.png";

export default function AirTicketingPage() {
  const [tripType, setTripType] = useState<TripType>("one-way");
  const [isSearching, setIsSearching] = useState(false);
  const [searchCriteria, setSearchCriteria] = useState<SearchCriteria | null>(null);
  const [searchResults, setSearchResults] = useState<FlightOffer[] | null>(null);

  const resultsRef = useRef<HTMLDivElement>(null);

  const handleSearch = (criteria: SearchCriteria) => {
    setIsSearching(true);
    setSearchCriteria(criteria);

    setTimeout(() => {
      const filtered: FlightOffer[] = SAMPLE_CARRIERS.filter(
        (item: Omit<FlightOffer, "id">) =>
          criteria.directOnly ? item.stops === "Direct" : true
      ).map((item: Omit<FlightOffer, "id">, idx: number) => ({
        ...item,
        id: `offer-${idx}-${Date.now()}`,
      }));
      setSearchResults(filtered);
      setIsSearching(false);

      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }, 550);
  };

  return (
    <main className="w-full overflow-x-hidden bg-white">
      <Navbar />

      {/* Mobile: min-h-screen | Desktop (lg+): strictly 100vh */}
      <section
        className={`relative w-full min-h-screen ${
          tripType === "multi-city" ? "lg:min-h-screen" : "lg:h-screen lg:max-h-screen"
        } flex flex-col justify-between overflow-visible`}
      >
        {/* Optimized Cloudinary Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
          style={{ backgroundImage: `url('${HERO_BG_URL}')` }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-b from-[#073B8C]/45 via-transparent to-[#04245C]/80 z-0" />

        {/* Hero Content */}
        <div className="relative z-20 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-8 lg:pt-20 lg:pb-2 flex-1 flex flex-col justify-center lg:justify-evenly">
          {/* Heading Block */}
          <div className="max-w-xl mb-5 lg:mb-1">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.1rem] xl:text-[3.5rem] font-extrabold text-white leading-[1.06] tracking-tight drop-shadow-sm">
              Book Your
              <span className="block mt-0.5">
                <span className="text-[#FFD23F]">Air</span>{" "}
                <span className="italic font-black">Tickets</span>
              </span>
            </h1>

            <p className="mt-2 lg:mt-1 text-lg sm:text-xl font-medium text-white/95 drop-shadow-sm">
              Fly More. Explore More.
            </p>

            <svg
              className="w-52 sm:w-60 lg:w-52 h-3.5 mt-1 text-[#FFD23F]"
              viewBox="0 0 260 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2 10C75 16 180 12 258 3"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Modular Functional Search Widget */}
          <FlightSearchWidget
            tripType={tripType}
            setTripType={setTripType}
            isSearching={isSearching}
            onSearch={handleSearch}
          />

          {/* Bottom Trust Features Strip */}
          <div className="max-w-5xl w-full mx-auto mt-6 lg:mt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 text-white relative z-10">
            <div className="flex items-center gap-3 lg:border-r lg:border-white/20 lg:pr-4">
              <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 lg:w-5 lg:h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-bold leading-tight">Secure Booking</h3>
                <p className="text-xs text-white/80 mt-0.5">Your data is safe with us</p>
              </div>
            </div>

            <div className="flex items-center gap-3 lg:border-r lg:border-white/20 lg:pr-4">
              <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 lg:w-5 lg:h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z" />
                  <path d="M21 16v2a4 4 0 0 1-4 4h-5" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-bold leading-tight">24/7 Support</h3>
                <p className="text-xs text-white/80 mt-0.5">We&apos;re here to help anytime</p>
              </div>
            </div>

            <div className="flex items-center gap-3 lg:border-r lg:border-white/20 lg:pr-4">
              <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 lg:w-5 lg:h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="19" x2="5" y1="5" y2="19" />
                  <circle cx="6.5" cy="6.5" r="2.5" />
                  <circle cx="17.5" cy="17.5" r="2.5" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-bold leading-tight">Best Deals</h3>
                <p className="text-xs text-white/80 mt-0.5">Fly more for less</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 lg:w-5 lg:h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                  <path d="M2 12h20" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-bold leading-tight">Worldwide Destinations</h3>
                <p className="text-xs text-white/80 mt-0.5">Explore the world</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Blue Wave Divider */}
        <div className="relative z-10 w-full leading-none pointer-events-none shrink-0">
          <svg
            className="w-full h-7 sm:h-10 lg:h-8 block"
            viewBox="0 0 1440 70"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0,25 C360,75 920,-15 1440,35 L1440,70 L0,70 Z"
              fill="#60A5FA"
              fillOpacity="0.85"
            />
            <path
              d="M0,42 C420,82 980,5 1440,48 L1440,70 L0,70 Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      </section>

      {/* Live Search Results & Booking Modal */}
      <div ref={resultsRef}>
        {searchResults && searchCriteria && (
          <FlightResultsSection
            criteria={searchCriteria}
            results={searchResults}
            onClear={() => setSearchResults(null)}
          />
        )}
      </div>

      {/* Bottom Features & FAQ Sections */}
      <TicketingBottomSections />
    </main>
  );
}