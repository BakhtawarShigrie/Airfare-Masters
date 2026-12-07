"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import MedicalTokenForm from "./components/MedicalTokenForm";

const HERO_BG_URL =
  "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796475910/medical-token-hero-background.jpg";

const QUICK_CITIES = [
  "Bahawalpur",
  "Chakdara",
  "Faisalabad",
  "Gujranwala",
  "Gwadar",
  "Islamabad",
  "Karachi",
  "Khuzdar",
  "Lahore",
  "Multan",
  "Panjgur",
  "Peshawar",
  "Quetta",
  "Rawalpindi",
  "Sahiwal",
  "Sialkot",
  "Turbat",
];

const QUICK_COUNTRIES = [
  { name: "Bahrain", flag: "🇧🇭" },
  { name: "Kuwait", flag: "🇰🇼" },
  { name: "Oman", flag: "🇴🇲" },
  { name: "Qatar", flag: "🇶🇦" },
  { name: "Saudi Arabia", flag: "🇸🇦" },
  { name: "UAE", flag: "🇦🇪" },
  { name: "Yemen", flag: "🇾🇪" },
];

export default function MedicalTokenPage() {
  const [selectedCity, setSelectedCity] = useState("Lahore");
  const [selectedCountry, setSelectedCountry] = useState("");
  const [openQuickMenu, setOpenQuickMenu] = useState<"city" | "country" | null>(null);

  const quickBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (quickBarRef.current && !quickBarRef.current.contains(e.target as Node)) {
        setOpenQuickMenu(null);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const scrollToForm = () => {
    setOpenQuickMenu(null);
    const el = document.getElementById("medical-token-form");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const activeCountryObj = QUICK_COUNTRIES.find((c) => c.name === selectedCountry);

  return (
    <main className="w-full overflow-x-hidden bg-white text-[#0F2942]">
      {/* Global Navbar */}
      <Navbar />

      {/* =========================================================
          100VH HERO SECTION
      ========================================================= */}
      <section className="relative w-full min-h-screen lg:h-screen lg:max-h-screen flex flex-col justify-between overflow-visible">
        {/* Optimized Cloudinary Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
          style={{ backgroundImage: `url('${HERO_BG_URL}')` }}
        />

        {/* Soft Left-to-Right Frosted Gradient */}
        <div className="absolute inset-0 bg-linear-to-r from-[#EAF3FF]/95 via-[#F4F9FF]/82 to-transparent z-0" />
        {/* Top subtle dark scrim for Navbar visibility */}
        <div className="absolute top-0 inset-x-0 h-28 bg-linear-to-b from-[#071D42]/70 via-[#071D42]/25 to-transparent z-0" />

        {/* Main Hero Content */}
        <div className="relative z-20 max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12 pt-28 pb-6 lg:pt-24 lg:pb-2 flex-1 flex flex-col justify-center lg:justify-evenly">
          {/* Left Hero Copy Block */}
          <div className="max-w-xl">
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#DCEBFF] border border-blue-200/80 shadow-xs mb-4">
              <span className="w-6 h-6 rounded-full bg-[#0B63E5] text-white flex items-center justify-center">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                  <path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
                </svg>
              </span>
              <span className="text-xs font-extrabold text-[#0B63E5]">New Service</span>
              <span className="text-slate-300">|</span>
              <span className="text-xs font-bold text-[#0F2942]">Medical Token</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] xl:text-[3.75rem] font-black text-[#0F2942] leading-[1.06] tracking-tight">
              Book Your
              <span className="block mt-1">
                <span className="text-[#0B63E5]">Medical Token</span>{" "}
                <span>Online</span>
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-3.5 text-sm sm:text-base lg:text-lg text-slate-600 font-medium leading-relaxed max-w-md">
              Skip the long queues! Get your hospital appointment token quickly and
              conveniently from anywhere.
            </p>

            {/* 3 Feature Highlights Row */}
            <div className="mt-5 flex flex-wrap items-center gap-5 sm:gap-6 text-xs sm:text-sm font-bold text-[#0F2942]">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-blue-100 text-[#0B63E5] flex items-center justify-center">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
                  </svg>
                </span>
                <span>Instant Booking</span>
              </div>

              <div className="flex items-center gap-2 border-l border-slate-300 pl-5">
                <span className="w-7 h-7 rounded-full bg-blue-100 text-[#0B63E5] flex items-center justify-center">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </span>
                <span>Secure &amp; Reliable</span>
              </div>

              <div className="flex items-center gap-2 border-l border-slate-300 pl-5">
                <span className="w-7 h-7 rounded-full bg-blue-100 text-[#0B63E5] flex items-center justify-center">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </span>
                <span>Save Your Time</span>
              </div>
            </div>

            {/* Primary CTA Button — Larger Crisp Chevron Icon */}
            <div className="mt-6">
              <button
                type="button"
                onClick={scrollToForm}
                className="group inline-flex items-center gap-3.5 px-7 py-3.5 rounded-full bg-linear-to-r from-[#0B63E5] to-[#0052CC] hover:from-[#0954C4] hover:to-[#0043A8] text-white font-extrabold text-sm sm:text-base shadow-[0_12px_30px_rgba(11,99,229,0.32)] transition-all cursor-pointer"
              >
                <span>Get Medical Token</span>
                <span className="w-7 h-7 rounded-full bg-white text-[#0B63E5] flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                  <svg
                    className="w-4 h-4 stroke-[3]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </span>
              </button>
            </div>
          </div>

          {/* Bottom Floating Quick Selector Pill Bar */}
          <div ref={quickBarRef} className="w-full max-w-6xl mx-auto mt-8 lg:mt-4 relative z-30">
            <div className="bg-white/95 backdrop-blur-md rounded-3xl lg:rounded-full p-3.5 sm:p-4 lg:px-6 lg:py-3 shadow-[0_18px_45px_rgba(11,55,130,0.16)] border border-blue-100 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
              {/* 1. Book Flight Link (Redirects to /air-ticketing) */}
              <Link
                href="/air-ticketing"
                className="md:col-span-3 flex items-center gap-3 px-2 py-1.5 rounded-2xl hover:bg-blue-50/70 transition group"
              >
                <div className="w-9 h-9 rounded-xl bg-slate-100 group-hover:bg-blue-100 text-[#0B63E5] flex items-center justify-center shrink-0 transition-colors">
                  <svg
                    className="w-5 h-5 -rotate-45"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-extrabold text-[#0F2942] group-hover:text-[#0B63E5] leading-tight transition-colors">
                    Book Flight
                  </div>
                  <div className="text-[11px] text-slate-500">Find the best deals</div>
                </div>
              </Link>

              {/* 2. Active Tab: Medical Token */}
              <div className="md:col-span-3 md:border-l md:border-slate-200 md:pl-4 flex items-center gap-3 px-2 py-1.5 border-b-2 border-[#0B63E5]">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#0B63E5] flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
                    <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4" />
                    <circle cx="20" cy="10" r="2" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-extrabold text-[#0B63E5] leading-tight">
                    Medical Token
                  </div>
                  <div className="text-[11px] text-slate-500">Get your token online</div>
                </div>
              </div>

              {/* 3. Stylish Custom Medical City Dropdown */}
              <div className="md:col-span-2 md:border-l md:border-slate-200 md:pl-4 relative">
                <button
                  type="button"
                  onClick={() =>
                    setOpenQuickMenu(openQuickMenu === "city" ? null : "city")
                  }
                  className="w-full text-left px-2 py-1 rounded-xl hover:bg-blue-50/70 transition cursor-pointer"
                >
                  <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#0B63E5]">
                    Medical City
                  </span>
                  <div className="flex items-center justify-between mt-0.5">
                    <span className="text-sm font-extrabold text-[#0F2942] truncate">
                      {selectedCity || "Select City"}
                    </span>
                    <svg
                      className={`w-4 h-4 text-[#0B63E5] shrink-0 transition-transform ${
                        openQuickMenu === "city" ? "rotate-180" : ""
                      }`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </div>
                </button>

                {openQuickMenu === "city" && (
                  <div className="absolute left-0 bottom-full mb-3 w-72 bg-white rounded-2xl shadow-2xl border border-blue-100 p-2 z-50 grid grid-cols-2 gap-1">
                    {QUICK_CITIES.map((city) => {
                      const active = city === selectedCity;
                      return (
                        <button
                          key={city}
                          type="button"
                          onClick={() => {
                            setSelectedCity(city);
                            setOpenQuickMenu(null);
                          }}
                          className={`px-3 py-1.5 rounded-xl text-left text-xs font-bold transition cursor-pointer ${
                            active
                              ? "bg-[#0B63E5] text-white"
                              : "text-[#0F2942] hover:bg-blue-50"
                          }`}
                        >
                          {city}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* 4. Stylish Custom Destination Country Dropdown */}
              <div className="md:col-span-2 md:border-l md:border-slate-200 md:pl-4 relative">
                <button
                  type="button"
                  onClick={() =>
                    setOpenQuickMenu(openQuickMenu === "country" ? null : "country")
                  }
                  className="w-full text-left px-2 py-1 rounded-xl hover:bg-blue-50/70 transition cursor-pointer"
                >
                  <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#0B63E5]">
                    Destination Country
                  </span>
                  <div className="flex items-center justify-between mt-0.5">
                    <span className="text-sm font-extrabold text-[#0F2942] truncate">
                      {activeCountryObj
                        ? `${activeCountryObj.flag} ${activeCountryObj.name}`
                        : "Select Country"}
                    </span>
                    <svg
                      className={`w-4 h-4 text-[#0B63E5] shrink-0 transition-transform ${
                        openQuickMenu === "country" ? "rotate-180" : ""
                      }`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </div>
                </button>

                {openQuickMenu === "country" && (
                  <div className="absolute left-0 bottom-full mb-3 w-56 bg-white rounded-2xl shadow-2xl border border-blue-100 p-2 z-50 space-y-1">
                    {QUICK_COUNTRIES.map((c) => {
                      const active = c.name === selectedCountry;
                      return (
                        <button
                          key={c.name}
                          type="button"
                          onClick={() => {
                            setSelectedCountry(c.name);
                            setOpenQuickMenu(null);
                          }}
                          className={`w-full px-3 py-2 rounded-xl text-left text-xs font-bold flex items-center gap-2 transition cursor-pointer ${
                            active
                              ? "bg-[#0B63E5] text-white"
                              : "text-[#0F2942] hover:bg-blue-50"
                          }`}
                        >
                          <span>{c.flag}</span>
                          <span>{c.name}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* 5. Get Token Action Button — Larger Crisp Chevron Icon */}
              <div className="md:col-span-2 flex justify-end">
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="w-full py-3 px-5 rounded-full bg-linear-to-r from-[#0B63E5] to-[#0052CC] hover:from-[#0954C4] hover:to-[#0043A8] text-white font-extrabold text-sm shadow-md shadow-blue-600/25 flex items-center justify-center gap-2 transition cursor-pointer whitespace-nowrap"
                >
                  <span>Get Token</span>
                  <svg
                    className="w-4 h-4 stroke-[3] shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Bottom 3 Trust Badges */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs font-bold text-[#0F2942]/80">
              <div className="flex items-center gap-2">
                <span className="text-[#0B63E5]">✓</span>
                <span>Approved GCC Centers</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#0B63E5]">🎧</span>
                <span>24/7 Customer Support</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#0B63E5]">⚡</span>
                <span>Fast &amp; Easy Process</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          5-STEP MEDICAL TOKEN APPLICATION FORM
      ========================================================= */}
      <MedicalTokenForm
        preselectedCity={selectedCity}
        preselectedCountry={selectedCountry}
      />
    </main>
  );
}