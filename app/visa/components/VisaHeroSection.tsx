"use client";

import React, { useRef } from "react";
import Navbar from "../../../components/Navbar";
import {
  VISA_COUNTRIES,
  VISA_HERO_BG,
  VisaCountry,
} from "../data/visaCountries";

interface VisaHeroSectionProps {
  onSelectCountry: (country: VisaCountry) => void;
  onExploreClick: () => void;
}

export default function VisaHeroSection({
  onSelectCountry,
  onExploreClick,
}: VisaHeroSectionProps) {
  const sliderRef = useRef<HTMLDivElement>(null);

  const heroCountries = VISA_COUNTRIES.filter((c) => c.featuredInHero);

  const handleSlide = (direction: "left" | "right") => {
    const el = sliderRef.current;
    if (!el) return;
    const step = Math.min(680, el.clientWidth * 0.75);
    el.scrollBy({
      left: direction === "right" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden bg-[#061D49]">
      {/* Global Navbar */}
      <Navbar />

      {/* Optimized Cloudinary Hero Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
        style={{ backgroundImage: `url('${VISA_HERO_BG}')` }}
      />

      {/* Left-Side Legibility Vignette + Bottom Cloud Fade */}
      <div className="absolute inset-0 bg-linear-to-r from-[#051B46]/85 via-[#07265C]/45 to-transparent z-0" />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-linear-to-t from-[#F4F8FF] via-[#E8F1FF]/90 to-transparent z-0" />

      {/* Main Hero Copy Block */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12 pt-28 sm:pt-32 pb-6 flex-1 flex flex-col justify-center">
        <div className="max-w-xl">
          {/* Trust Rating Pill */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-white/25 text-white text-xs font-semibold shadow-sm mb-5">
            <span className="w-5 h-5 rounded-full bg-[#0ea5e9]/25 text-sky-300 flex items-center justify-center">
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>
            <span>Trusted Visa Assistance</span>
            <span className="text-[#FFD23F] tracking-tight text-xs">★★★★★</span>
            <span className="font-extrabold text-white">4.9/5</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-[4.1rem] font-black text-white leading-[1.04] tracking-tight drop-shadow-sm flex flex-wrap items-baseline gap-x-3.5">
            <span>Get Your</span>
            <span className="relative inline-block text-[#FF2E55] italic font-black pr-2">
              Visa
              {/* Signature Curved Underline */}
              <svg
                className="w-full h-3.5 -mt-1 text-[#FF2E55]"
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

          {/* Bold Subheadline */}
          <p className="mt-3 text-xl sm:text-2xl lg:text-[1.65rem] font-extrabold text-white tracking-tight drop-shadow-xs">
            Travel the World with Confidence
          </p>

          {/* Supporting Description */}
          <p className="mt-3 text-sm sm:text-base text-blue-100/95 font-medium leading-relaxed max-w-md">
            We make your visa process simple, fast and hassle-free. Apply today
            and take the first step towards your dream destination.
          </p>

          {/* CTA Buttons Row */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onExploreClick}
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-linear-to-r from-[#FF2E55] to-[#E11D48] hover:from-[#ff4265] hover:to-[#f43f5e] text-white font-extrabold text-sm shadow-[0_12px_30px_rgba(225,29,72,0.42)] transition-all cursor-pointer"
            >
              <span>Apply Now</span>
              <svg
                className="w-4 h-4 stroke-[2.6] group-hover:translate-x-1 transition-transform"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>

            <button
              type="button"
              onClick={onExploreClick}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white/12 hover:bg-white/22 backdrop-blur-md border border-white/35 text-white font-bold text-sm transition-all cursor-pointer"
            >
              <span>Learn More</span>
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          </div>

          {/* Explore Countries Anchor */}
          <button
            type="button"
            onClick={onExploreClick}
            className="mt-7 inline-flex items-center gap-2.5 text-xs font-bold text-white/90 hover:text-white transition cursor-pointer"
          >
            <span className="w-7 h-7 rounded-full border border-white/40 bg-white/10 backdrop-blur-xs flex items-center justify-center">
              <svg
                className="w-3.5 h-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </span>
            <span>Explore Countries</span>
          </button>
        </div>
      </div>

      {/* =========================================================
          BOTTOM POPULAR DESTINATIONS SLIDER STRIP (23 Countries)
      ========================================================= */}
      <div className="relative z-20 max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12 pb-8 pt-2">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <svg
                className="w-6 h-6 text-[#FF2E55] -rotate-12 shrink-0"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
              </svg>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0F2942] tracking-tight">
                Popular <span className="text-[#FF2E55]">Destinations</span>
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 font-medium mt-0.5">
              Get Visa for the World&apos;s Most Popular Countries
            </p>
          </div>

          <button
            type="button"
            onClick={onExploreClick}
            className="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#0B63E5] text-[#0F2942] hover:text-white border border-slate-200 hover:border-[#0B63E5] text-xs font-extrabold shadow-xs transition-all cursor-pointer"
          >
            <span>View All Countries</span>
            <span>&rarr;</span>
          </button>
        </div>

        {/* Slider Track with Left / Right Floating Circular Arrows */}
        <div className="relative group">
          {/* Left Arrow */}
          <button
            type="button"
            onClick={() => handleSlide("left")}
            aria-label="Scroll destinations left"
            className="hidden sm:flex absolute -left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white hover:bg-[#0B63E5] text-[#0F2942] hover:text-white shadow-lg border border-slate-200 items-center justify-center transition cursor-pointer"
          >
            <svg
              className="w-4 h-4 stroke-[2.6]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          {/* Horizontal Scrollable Cards */}
          <div
            ref={sliderRef}
            className="flex items-center gap-4 overflow-x-auto scroll-smooth py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {heroCountries.map((country) => (
              <button
                key={country.id}
                type="button"
                onClick={() => onSelectCountry(country)}
                className="group/card relative w-44 sm:w-48 h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-white/80 text-left cursor-pointer"
              >
                {/* Optimized Cloudinary Destination Photo */}
                <img
                  src={country.imageUrl}
                  alt={country.shortName}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover/card:scale-110 transition-transform duration-500"
                />

                {/* Top & Bottom Dark Gradient Overlays */}
                <div className="absolute inset-0 bg-linear-to-b from-slate-950/65 via-transparent to-slate-950/85" />

                {/* Top-Left Circular Flag + Country Name */}
                <div className="absolute top-3 left-3 right-3 flex items-center gap-2">
                  <img
                    src={`https://flagcdn.com/w40/${country.isoCode}.png`}
                    alt={`${country.shortName} flag`}
                    className="w-6 h-6 rounded-full object-cover border border-white/80 shadow-xs shrink-0"
                  />
                  <span className="text-sm font-extrabold text-white tracking-tight truncate drop-shadow-xs">
                    {country.shortName}
                  </span>
                </div>

                {/* Bottom Apply Label + White Circle Arrow */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-white/95 truncate">
                    Apply for {country.shortName} Visa
                  </span>
                  <span className="w-6 h-6 rounded-full bg-white text-[#0F2942] group-hover/card:bg-[#FF2E55] group-hover/card:text-white flex items-center justify-center shrink-0 transition-colors shadow-xs">
                    <svg
                      className="w-3.5 h-3.5 stroke-[2.6]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={() => handleSlide("right")}
            aria-label="Scroll destinations right"
            className="hidden sm:flex absolute -right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white hover:bg-[#0B63E5] text-[#0F2942] hover:text-white shadow-lg border border-slate-200 items-center justify-center transition cursor-pointer"
          >
            <svg
              className="w-4 h-4 stroke-[2.6]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}