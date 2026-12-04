"use client";

import React, { useState } from "react";
import { Playfair_Display } from "next/font/google";

const stylishDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["800", "900"],
  style: ["normal"],
  display: "swap",
});

const FEATURE_CARDS = [
  {
    title: "Best Price Guarantee",
    description:
      "Find the lowest fares on domestic and international flights, every time.",
    badge: "Lowest Fares",
    icon: (
      <svg
        className="w-6 h-6 text-white"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2v20" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
  {
    title: "24/7 Customer Support",
    description:
      "Our dedicated Airfare Masters team is always here to help you with any booking or query.",
    badge: "Always Online",
    icon: (
      <svg
        className="w-6 h-6 text-white"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z" />
        <path d="M21 16v2a4 4 0 0 1-4 4h-5" />
      </svg>
    ),
  },
  {
    title: "Secure & Easy Booking",
    description:
      "Book your flights with confidence using our secure and straightforward platform.",
    badge: "100% Protected",
    icon: (
      <svg
        className="w-6 h-6 text-white"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

const JOURNEY_STATS = [
  {
    value: "25,000+",
    label: "Happy Travelers",
    sublabel: "Worldwide flight bookings",
  },
  {
    value: "120+",
    label: "Global Destinations",
    sublabel: "Across 6 continents",
  },
  {
    value: "45+",
    label: "Airline Partners",
    sublabel: "Direct GDS & NDC fares",
  },
  {
    value: "24/7",
    label: "Dedicated Support",
    sublabel: "Instant PNR & reissues",
  },
];

interface AirlineLogoItem {
  name: string;
  logoUrl: string;
}

const AIRLINE_LOGOS: AirlineLogoItem[] = [
  {
    name: "Qatar Airways",
    logoUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1795596905/Qatar_Airways_logo.svg.webp",
  },
  {
    name: "Turkish Airlines",
    logoUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1795596904/Turkish_Airlines_logo_2019_compact.svg.webp",
  },
  {
    name: "Emirates",
    logoUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1795596904/Emirates_logo.svg.webp",
  },
  {
    name: "Pakistan International Airlines",
    logoUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1795596904/Pakistan_International_Airlines_Logo.svg.webp",
  },
  {
    name: "Etihad Airways",
    logoUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1795596904/Etihad-airways-logo.svg.webp",
  },
  {
    name: "Airblue",
    logoUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1795596904/Airblue_Logo.svg.webp",
  },
];

const FAQS = [
  {
    question: "How do I receive my e-ticket after booking?",
    answer:
      "Once your reservation is confirmed, your official airline e-ticket and PNR receipt are delivered directly to your WhatsApp and email address within minutes.",
  },
  {
    question: "Can I modify or cancel my flight date after issuance?",
    answer:
      "Yes. Date changes, reissues, and refunds are processed according to the airline's fare rules. Contact our 24/7 Airfare Masters support team with your PNR for instant assistance.",
  },
  {
    question: "Do you offer Multi-City and family group bookings?",
    answer:
      "Yes! Use the Multi-City tab in the search bar above to combine up to 5 flight legs in one itinerary, or add Adults, Children, and Infants in a single booking.",
  },
  {
    question: "Are baggage allowances included in the displayed fares?",
    answer:
      "Every search result clearly displays the included checked baggage and cabin allowance for your selected airline and cabin class before you confirm.",
  },
];

export default function TicketingBottomSections() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="w-full text-[#0F2942]">
      {/* Marquee Keyframes */}
      <style jsx>{`
        @keyframes airlineMarquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-airline-marquee {
          display: flex;
          width: max-content;
          animation: airlineMarquee 26s linear infinite;
        }
        .animate-airline-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* =========================================================
          SECTION 1: THE SMARTEST WAY TO TRAVEL
      ========================================================= */}
      <section className="w-full bg-linear-to-b from-white via-[#F0F6FF] to-[#E6F0FF]/70 pt-14 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white border border-blue-200 shadow-xs text-[#0B63E5] text-xs font-extrabold uppercase tracking-widest mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0B63E5]" />
              Why Fly With Airfare Masters
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#0F2942] tracking-tight leading-tight">
              The Smartest Way to{" "}
              <span
                className={`${stylishDisplay.className} not-italic font-black tracking-normal bg-linear-to-r from-[#0B63E5] to-[#0284C7] bg-clip-text text-transparent`}
              >
                Travel
              </span>
            </h2>

            <svg
              className="w-40 h-3 mx-auto mt-2 text-[#FFD23F]"
              viewBox="0 0 200 14"
              fill="none"
            >
              <path
                d="M4 9C60 14 140 10 196 3"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>

            <p className="mt-3 text-sm sm:text-base text-slate-600 font-medium">
              Transparent fares, instant confirmations, and round-the-clock human support built for
              seamless domestic and international journeys.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {FEATURE_CARDS.map((card) => (
              <div
                key={card.title}
                className="group relative bg-linear-to-br from-[#082552] via-[#0B3C8A] to-[#0B63E5] rounded-3xl p-7 text-white shadow-[0_14px_35px_rgba(11,99,229,0.20)] hover:shadow-[0_22px_48px_rgba(11,99,229,0.32)] hover:-translate-y-1.5 transition-all duration-300 border border-blue-300/25 overflow-hidden"
              >
                <div className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-[#FFD23F]/15 blur-2xl pointer-events-none" />

                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center group-hover:scale-105 transition-transform">
                    {card.icon}
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#FFD23F]/20 text-[#FFD23F] border border-[#FFD23F]/35">
                    {card.badge}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-white tracking-tight">
                  {card.title}
                </h3>

                <p className="mt-2.5 text-sm text-blue-100/90 leading-relaxed">
                  {card.description}
                </p>

                <div className="mt-6 pt-4 border-t border-white/15 flex items-center justify-between text-xs font-bold text-[#FFD23F]">
                  <span>Airfare Masters Verified</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 2: OUR JOURNEY IN NUMBERS
      ========================================================= */}
      <section className="relative w-full bg-linear-to-r from-[#061E47] via-[#093985] to-[#0B63E5] py-16 sm:py-20 overflow-hidden text-white">
        <div className="absolute -left-24 -bottom-24 w-80 h-80 rounded-full border border-white/10 pointer-events-none" />
        <div className="absolute -right-20 -top-20 w-96 h-96 rounded-full bg-[#38BDF8]/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-4 py-1 rounded-full bg-white/15 border border-white/25 text-[#FFD23F] text-xs font-extrabold uppercase tracking-widest mb-3">
              Trusted Track Record
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-white tracking-tight">
              Our Journey in{" "}
              <span
                className={`${stylishDisplay.className} not-italic font-black tracking-normal text-[#FFD23F]`}
              >
                Numbers
              </span>
            </h2>

            <p className="mt-3 text-sm sm:text-base text-blue-100/90">
              Delivering reliable flight ticketing and personalized travel care across Pakistan and
              around the globe.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {JOURNEY_STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl sm:rounded-3xl p-6 text-center hover:bg-white/15 transition"
              >
                <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#FFD23F] tracking-tight drop-shadow-xs">
                  {stat.value}
                </div>
                <div className="mt-2 text-base sm:text-lg font-extrabold text-white">
                  {stat.label}
                </div>
                <div className="mt-1 text-xs text-blue-100/80">{stat.sublabel}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 3: OUR AIRLINE PARTNERS (Real Logos Marquee)
      ========================================================= */}
      <section className="w-full bg-linear-to-b from-[#F4F8FF] via-white to-[#F2F7FF] py-16 sm:py-20 border-b border-blue-100/80 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[#0B63E5] text-xs font-extrabold uppercase tracking-widest mb-3">
              Global Carrier Network
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#0F2942] tracking-tight">
              Our Airline{" "}
              <span
                className={`${stylishDisplay.className} not-italic font-black tracking-normal bg-linear-to-r from-[#0B63E5] to-[#0284C7] bg-clip-text text-transparent`}
              >
                Partners
              </span>
            </h2>

            <p className="mt-3 text-sm sm:text-base text-slate-600 font-medium">
              Direct access to leading international and domestic airlines for competitive fares and
              flexible schedules.
            </p>
          </div>
        </div>

        {/* Continuous Logo Marquee */}
        <div className="relative w-full overflow-hidden py-4">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-linear-to-r from-[#F9FBFF] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-linear-to-l from-[#F9FBFF] to-transparent z-10" />

          <div className="animate-airline-marquee flex items-center gap-6 sm:gap-8 px-4">
            {[...AIRLINE_LOGOS, ...AIRLINE_LOGOS, ...AIRLINE_LOGOS].map((airline, index) => (
              <div
                key={`${airline.name}-${index}`}
                className="group bg-white rounded-2xl px-8 py-5 border border-slate-200/80 hover:border-blue-300 shadow-xs hover:shadow-lg hover:shadow-blue-600/10 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center w-48 sm:w-56 h-24 shrink-0 cursor-pointer"
              >
                <img
                  src={airline.logoUrl}
                  alt={airline.name}
                  loading="lazy"
                  className="max-h-12 sm:max-h-14 w-auto object-contain grayscale opacity-65 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 4: FREQUENTLY ASKED QUESTIONS
      ========================================================= */}
      <section className="w-full bg-linear-to-b from-[#F2F7FF] via-[#EAF2FF]/70 to-white py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white border border-blue-200 text-[#0B63E5] text-xs font-extrabold uppercase tracking-widest mb-3">
              Traveler Help Desk
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#0F2942] tracking-tight">
              Frequently Asked{" "}
              <span
                className={`${stylishDisplay.className} not-italic font-black tracking-normal bg-linear-to-r from-[#0B63E5] to-[#0284C7] bg-clip-text text-transparent`}
              >
                Questions
              </span>
            </h2>

            <p className="mt-3 text-sm sm:text-base text-slate-600 font-medium">
              Everything you need to know about booking flights, fare rules, and e-ticket delivery.
            </p>
          </div>

          <div className="space-y-3.5">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className={`rounded-2xl border transition-all bg-white overflow-hidden ${
                    isOpen
                      ? "border-[#0B63E5] shadow-lg shadow-blue-900/10"
                      : "border-blue-100 hover:border-blue-300 shadow-xs"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4.5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-base sm:text-lg font-extrabold text-[#0F2942]">
                      {faq.question}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-sm font-bold transition-all ${
                        isOpen
                          ? "bg-[#0B63E5] text-white rotate-180"
                          : "bg-blue-50 text-[#0B63E5]"
                      }`}
                    >
                      ▾
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm sm:text-[15px] text-slate-600 leading-relaxed border-t border-blue-50 pt-3.5 bg-[#F8FBFF]/60">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}