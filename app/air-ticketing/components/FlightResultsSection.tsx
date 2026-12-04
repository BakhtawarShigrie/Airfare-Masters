"use client";

import React, { useState } from "react";
import { FlightOffer } from "../types";
import { SearchCriteria } from "./FlightSearchWidget";

interface FlightResultsSectionProps {
  criteria: SearchCriteria;
  results: FlightOffer[];
  onClear: () => void;
}

export default function FlightResultsSection({
  criteria,
  results,
  onClear,
}: FlightResultsSectionProps) {
  const [selectedOffer, setSelectedOffer] = useState<FlightOffer | null>(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [guestEmail, setGuestEmail] = useState("");

  const totalPassengers = criteria.adults + criteria.children + criteria.infants;

  const calculateOfferTotal = (basePriceUSD: number) => {
    const cabinMultiplier =
      criteria.cabinClass === "Economy"
        ? 1
        : criteria.cabinClass === "Premium Economy"
        ? 1.45
        : criteria.cabinClass === "Business"
        ? 2.4
        : 3.6;
    const tripMultiplier =
      criteria.tripType === "round-trip"
        ? 1.85
        : criteria.tripType === "multi-city"
        ? 2.15
        : 1;
    const paxTotal =
      criteria.adults * 1 + criteria.children * 0.75 + criteria.infants * 0.15;
    return Math.round(basePriceUSD * cabinMultiplier * tripMultiplier * paxTotal);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestPhone.trim()) return;
    setBookingConfirmed(true);
  };

  return (
    <>
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 scroll-mt-20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0F2942]">
              {criteria.tripType === "multi-city"
                ? "Multi-City Flight Options"
                : `${criteria.fromAirport?.city} (${criteria.fromAirport?.code}) → ${criteria.toAirport?.city} (${criteria.toAirport?.code})`}
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              {criteria.tripType === "multi-city"
                ? `${criteria.multiLegs.length} Flights`
                : `${criteria.departureDate}${
                    criteria.tripType === "round-trip" ? ` to ${criteria.returnDate}` : ""
                  }`}{" "}
              · {totalPassengers} {totalPassengers === 1 ? "Passenger" : "Passengers"} ·{" "}
              {criteria.cabinClass}
            </p>
          </div>
          <button
            type="button"
            onClick={onClear}
            className="text-xs font-semibold text-[#0B63E5] hover:text-[#0954C4] underline self-start sm:self-auto cursor-pointer"
          >
            Clear Results
          </button>
        </div>

        <div className="mt-6 space-y-4">
          {results.map((offer) => {
            const totalFare = calculateOfferTotal(offer.basePriceUSD);
            return (
              <div
                key={offer.id}
                className="bg-white rounded-2xl border border-blue-100 hover:border-[#0B63E5] shadow-sm hover:shadow-md transition p-5 flex flex-col md:flex-row md:items-center justify-between gap-5"
              >
                {/* Airline Info */}
                <div className="flex items-center gap-3.5 min-w-45">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#0B63E5] font-black text-sm flex items-center justify-center border border-blue-100">
                    {offer.airlineCode}
                  </div>
                  <div>
                    <div className="font-bold text-[#0F2942]">{offer.airline}</div>
                    <div className="text-xs text-slate-500">
                      {offer.flightNo} · {criteria.cabinClass}
                    </div>
                  </div>
                </div>

                {/* Flight Timings */}
                <div className="flex items-center justify-between md:justify-center gap-6 flex-1">
                  <div className="text-center">
                    <div className="text-lg font-extrabold text-[#0F2942]">{offer.depTime}</div>
                    <div className="text-xs font-semibold text-slate-500">
                      {criteria.tripType === "multi-city"
                        ? criteria.multiLegs[0].from?.code
                        : criteria.fromAirport?.code}
                    </div>
                  </div>

                  <div className="flex flex-col items-center">
                    <span className="text-[11px] font-medium text-slate-500">{offer.duration}</span>
                    <div className="w-24 sm:w-32 h-0.5 bg-blue-100 relative my-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#0B63E5] absolute -top-0.75 left-0" />
                      <span className="w-2 h-2 rounded-full bg-[#0B63E5] absolute -top-0.75 right-0" />
                    </div>
                    <span
                      className={`text-[11px] font-semibold ${
                        offer.stops === "Direct" ? "text-emerald-600" : "text-amber-600"
                      }`}
                    >
                      {offer.stops}
                    </span>
                  </div>

                  <div className="text-center">
                    <div className="text-lg font-extrabold text-[#0F2942]">{offer.arrTime}</div>
                    <div className="text-xs font-semibold text-slate-500">
                      {criteria.tripType === "multi-city"
                        ? criteria.multiLegs[criteria.multiLegs.length - 1].to?.code
                        : criteria.toAirport?.code}
                    </div>
                  </div>
                </div>

                {/* Price & Book Action */}
                <div className="flex items-center justify-between md:justify-end gap-4 pt-3 md:pt-0 border-t md:border-none border-slate-100">
                  <div className="md:text-right">
                    <div className="text-xs text-slate-500">Total ({totalPassengers} Pax)</div>
                    <div className="text-xl font-black text-[#0F2942]">
                      ${totalFare.toLocaleString()}
                    </div>
                    <div className="text-[11px] text-emerald-600 font-medium">{offer.baggage}</div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedOffer(offer);
                      setBookingConfirmed(false);
                    }}
                    className="px-5 py-2.5 rounded-xl bg-linear-to-r from-[#0B63E5] to-[#0052CC] hover:from-[#0954C4] hover:to-[#0043A8] text-white text-sm font-bold shadow-sm transition cursor-pointer"
                  >
                    Select
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Booking Confirmation Modal */}
      {selectedOffer && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-blue-100">
            {!bookingConfirmed ? (
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="text-lg font-extrabold text-[#0F2942]">
                      Confirm Flight Reservation
                    </h3>
                    <p className="text-xs text-slate-500">
                      {selectedOffer.airline} ({selectedOffer.flightNo}) · $
                      {calculateOfferTotal(selectedOffer.basePriceUSD).toLocaleString()}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedOffer(null)}
                    className="w-8 h-8 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0F2942] mb-1">
                    Lead Passenger Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g. Muhammad Ahmed"
                    className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#0B63E5] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0F2942] mb-1">
                    WhatsApp / Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    placeholder="e.g. +92 308 4813513"
                    className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:border-[#0B63E5] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0F2942] mb-1">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:border-[#0B63E5] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-linear-to-r from-[#0B63E5] to-[#0052CC] text-white font-bold text-sm shadow-lg shadow-blue-600/25 hover:opacity-95 transition cursor-pointer"
                >
                  Submit Booking Request
                </button>
              </form>
            ) : (
              <div className="text-center py-4 space-y-3">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto text-2xl font-bold">
                  ✓
                </div>
                <h3 className="text-xl font-extrabold text-[#0F2942]">
                  Booking Request Received!
                </h3>
                <p className="text-sm text-slate-600">
                  Thank you, <span className="font-bold text-[#0F2942]">{guestName}</span>. Our
                  ticketing desk will contact you shortly on{" "}
                  <span className="font-bold text-[#0F2942]">{guestPhone}</span> with your PNR &amp;
                  e-ticket details.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedOffer(null)}
                  className="mt-2 px-6 py-2.5 rounded-xl bg-[#0B63E5] text-white text-sm font-bold cursor-pointer"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}