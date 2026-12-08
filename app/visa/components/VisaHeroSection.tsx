"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Navbar from "../../../components/Navbar";
import { VISA_COUNTRIES, VISA_HERO_BG } from "../data/visaCountries";

interface VisaHeroSectionProps {
  onExploreClick: () => void;
}

export default function VisaHeroSection({
  onExploreClick,
}: VisaHeroSectionProps) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const heroCountries = VISA_COUNTRIES.filter((c) => c.featuredInHero);

  const handleSlide = (direction: "left" | "right") => {
    const el = sliderRef.current;
    if (!el) return;
    const step = Math.min(640, el.clientWidth * 0.75);
    el.scrollBy({
      left: direction === "right" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative w-full min-h-screen lg:h-screen lg:max-h-screen flex flex-col justify-between overflow-hidden bg-[#061D49]">
      {/* Global Navbar */}
      <Navbar />

      {/* Optimized Cloudinary Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
        style={{ backgroundImage: `url('${VISA_HERO_BG}')` }}
      />

      {/* Left Vignette & Bottom Cloud Blend */}
      <div className="absolute inset-0 bg-linear-to-r from-[#051B46]/85 via-[#07265C]/45 to-transparent z-0" />
      <div className="absolute inset-x-0 bottom-0 h-52 lg:h-48 bg-linear-to-t from-[#F4F8FF] via-[#E8F1FF]/90 to-transparent z-0" />

      {/* Main Hero Copy Block (Compact so Hero + Cards fit inside 100vh) */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12 pt-24 lg:pt-20 pb-2 flex-1 flex flex-col justify-center">
        <div className="max-w-xl">
          {/* Trust Rating Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/12 backdrop-blur-md border border-white/25 text-white text-[11px] sm:text-xs font-semibold shadow-xs mb-3">
            <span className="w-4 h-4 rounded-full bg-[#0ea5e9]/25 text-sky-300 flex items-center justify-center">
              <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>
            <span>Trusted Visa Assistance</span>
            <span className="text-[#FFD23F] tracking-tight text-xs">★★★★★</span>
            <span className="font-extrabold text-white">4.9/5</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-black text-white leading-[1.03] tracking-tight drop-shadow-sm flex flex-wrap items-baseline gap-x-3">
            <span>Get Your</span>
            <span className="relative inline-block text-[#FF2E55] italic font-black pr-2">
              Visa
              <svg
                className="w-full h-3 -mt-1 text-[#FF2E55]"
                viewBox="0 0 180 16"
                fill="none"
              >
                <path
                  d="M3 11C55 4 125 4 177 12"
                  stroke="currentColor"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          {/* Subheadline */}
          <p className="mt-2 text-lg sm:text-xl lg:text-2xl font-extrabold text-white tracking-tight">
            Travel the World with Confidence
          </p>

          {/* Supporting Description */}
          <p className="mt-2 text-xs sm:text-sm text-blue-100/95 font-medium leading-relaxed max-w-md">
            We make your visa process simple, fast and hassle-free. Apply today
            and take the first step towards your dream destination.
          </p>

          {/* CTA Buttons Row */}
          <div className="mt-4 lg:mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onExploreClick}
              className="group inline-flex items-center gap-2 px-6 py-2.5 lg:py-3 rounded-full bg-linear-to-r from-[#FF2E55] to-[#E11D48] hover:from-[#ff4265] hover:to-[#f43f5e] text-white font-extrabold text-xs sm:text-sm shadow-[0_10px_25px_rgba(225,29,72,0.42)] transition-all cursor-pointer"
            >
              <span>Apply Now</span>
              <svg
                className="w-4 h-4 stroke-[2.6] group-hover:translate-x-1 transition-transform"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>

            <button
              type="button"
              onClick={onExploreClick}
              className="inline-flex items-center gap-2 px-6 py-2.5 lg:py-3 rounded-full bg-white/12 hover:bg-white/22 backdrop-blur-md border border-white/35 text-white font-bold text-xs sm:text-sm transition-all cursor-pointer"
            >
              <span>Learn More</span>
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* =========================================================
          BOTTOM POPULAR DESTINATIONS SLIDER STRIP (Fits inside 100vh)
      ========================================================= */}
      <div className="relative z-20 max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12 pb-4 lg:pb-5">
        {/* Header Row */}
        <div className="flex items-center justify-between gap-3 mb-2.5">
          <div>
            <div className="flex items-center gap-2">
              <svg
                className="w-5 h-5 text-[#FF2E55] -rotate-12 shrink-0"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
              </svg>
              <h2 className="text-xl sm:text-2xl font-black text-[#0F2942] tracking-tight">
                Popular <span className="text-[#FF2E55]">Destinations</span>
              </h2>
            </div>
            <p className="text-[11px] sm:text-xs text-slate-600 font-medium">
              Get Visa for the World&apos;s Most Popular Countries
            </p>
          </div>

          <button
            type="button"
            onClick={onExploreClick}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#0B63E5] text-[#0F2942] hover:text-white border border-slate-200 hover:border-[#0B63E5] text-xs font-extrabold shadow-xs transition-all cursor-pointer"
          >
            <span>View All Countries</span>
            <span>&rarr;</span>
          </button>
        </div>

        {/* Slider Track */}
        <div className="relative">
          <button
            type="button"
            onClick={() => handleSlide("left")}
            aria-label="Scroll left"
            className="hidden sm:flex absolute -left-4 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-white hover:bg-[#0B63E5] text-[#0F2942] hover:text-white shadow-lg border border-slate-200 items-center justify-center transition cursor-pointer"
          >
            <svg className="w-4 h-4 stroke-[2.6]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          <div
            ref={sliderRef}
            className="flex items-center gap-3.5 overflow-x-auto scroll-smooth py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {heroCountries.map((country) => (
              <Link
                key={country.id}
                href={`/visa/${country.slug}`}
                className="group/card relative w-40 sm:w-44 h-32 sm:h-36 lg:h-[138px] rounded-2xl overflow-hidden shrink-0 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-white/80 text-left"
              >
                <img
                  src={country.imageUrl}
                  alt={country.shortName}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover/card:scale-110 transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-linear-to-b from-slate-950/65 via-transparent to-slate-950/85" />

                {/* Top-Left Flag + Country Name */}
                <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center gap-2">
                  <img
                    src={`https://flagcdn.com/w40/${country.isoCode}.png`}
                    alt={`${country.shortName} flag`}
                    className="w-5 h-5 rounded-full object-cover border border-white/80 shrink-0"
                  />
                  <span className="text-xs sm:text-sm font-extrabold text-white truncate drop-shadow-xs">
                    {country.shortName}
                  </span>
                </div>

                {/* Bottom Apply Label */}
                <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5">
                  <span className="text-[10px] sm:text-[11px] font-semibold text-white/95 truncate">
                    Apply for {country.shortName} Visa
                  </span>
                  <span className="w-5 h-5 rounded-full bg-white text-[#0F2942] group-hover/card:bg-[#FF2E55] group-hover/card:text-white flex items-center justify-center shrink-0 transition-colors">
                    <svg className="w-3 h-3 stroke-[2.6]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={() => handleSlide("right")}
            aria-label="Scroll right"
            className="hidden sm:flex absolute -right-4 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-white hover:bg-[#0B63E5] text-[#0F2942] hover:text-white shadow-lg border border-slate-200 items-center justify-center transition cursor-pointer"
          >
            <svg className="w-4 h-4 stroke-[2.6]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}