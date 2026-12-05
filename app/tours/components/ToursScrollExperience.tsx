"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Navbar from "../../../components/Navbar";

interface TourSlide {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  duration: string;
  highlights: string;
  description: string;
  imageUrl: string;
}

const TOUR_SLIDES: TourSlide[] = [
  {
    id: "skardu",
    slug: "skardu",
    title: "SKARDU",
    subtitle: "Shangrila, Deosai Plains & Cold Desert",
    duration: "5 Nights / 6 Days",
    highlights: "Upper Kachura • Shigar Fort • Manthoka Waterfall",
    description:
      "Experience the dramatic peaks of Gilgit-Baltistan with luxury lakeside stays, private 4x4 expeditions, and curated guided sightseeing.",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796455760/Skardu.webp",
  },
  {
    id: "japan",
    slug: "japan",
    title: "JAPAN",
    subtitle: "Tokyo Skylines, Mount Fuji & Osaka",
    duration: "7 Nights / 8 Days",
    highlights: "Shibuya • Hakone • Bullet Train • Universal Studios",
    description:
      "Discover ancient temples alongside futuristic neon districts, Shinkansen bullet train journeys, and complete visa & hotel arrangements.",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796455762/Tokyo.png",
  },
  {
    id: "thailand",
    slug: "thailand",
    title: "THAILAND",
    subtitle: "Bangkok City Lights & Phuket Islands",
    duration: "6 Nights / 7 Days",
    highlights: "Phi Phi Island • Coral Island • Chao Phraya Cruise",
    description:
      "Turquoise tropical waters, island-hopping speedboat tours, vibrant night markets, and beachfront resorts tailored for couples and families.",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796455761/thailand.jpg",
  },
  {
    id: "uzbekistan",
    slug: "uzbekistan",
    title: "UZBEKISTAN",
    subtitle: "Tashkent, Samarkand & Bukhara Silk Road",
    duration: "4 Days / 8 Days Plans",
    highlights: "Registan Square • Chimgan Mountains • Afrosiyob Train",
    description:
      "Walk through centuries of Islamic architecture, turquoise domes, alpine cable cars, and direct flights from Lahore.",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796455760/Ubbekistan.jpg",
  },
  {
    id: "china",
    slug: "china",
    title: "CHINA",
    subtitle: "Beijing Great Wall, Shanghai & Guangzhou",
    duration: "6 Nights / 7 Days",
    highlights: "Great Wall • Forbidden City • The Bund • Canton Fair",
    description:
      "From imperial wonders and high-speed rail to business & leisure tours across China's iconic metropolises.",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796455761/china.jpg",
  },
];

const WHY_TRAVEL_CARDS = [
  {
    title: "Expert Planners",
    description:
      "Our specialists have firsthand knowledge of the destinations we offer.",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: "Fully Customized",
    description:
      "Your trip is designed around your interests, budget, and schedule.",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
  },
  {
    title: "Exclusive Access",
    description:
      "We provide unique experiences and upgrades not available to the public.",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 3h12l4 6-10 13L2 9Z" />
        <path d="M11 3 8 9l4 13 4-13-3-6" />
        <path d="M2 9h20" />
      </svg>
    ),
  },
  {
    title: "24/7 Support",
    description:
      "Travel with peace of mind knowing we're here for you anytime, anywhere.",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z" />
        <path d="M21 16v2a4 4 0 0 1-4 4h-5" />
      </svg>
    ),
  },
];

export default function ToursScrollExperience() {
  const [activeIndex, setActiveIndex] = useState(0);

  const lockRef = useRef(false);
  const touchStartYRef = useRef<number | null>(null);
  const pillScrollContainerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const lastIndex = TOUR_SLIDES.length - 1; // 4 (China)

  const goToSlide = useCallback(
    (nextIndex: number) => {
      if (lockRef.current) return;
      if (nextIndex < 0 || nextIndex > lastIndex || nextIndex === activeIndex) return;

      lockRef.current = true;
      setActiveIndex(nextIndex);

      window.setTimeout(() => {
        lockRef.current = false;
      }, 650);
    },
    [activeIndex, lastIndex]
  );

  // Slide ONLY the inner pill bar horizontally without moving the page or hero section
  useEffect(() => {
    const container = pillScrollContainerRef.current;
    const activeTab = tabRefs.current[activeIndex];
    if (!container || !activeTab) return;

    const targetScrollLeft =
      activeTab.offsetLeft - container.clientWidth / 2 + activeTab.clientWidth / 2;

    container.scrollTo({
      left: Math.max(0, targetScrollLeft),
      behavior: "smooth",
    });
  }, [activeIndex]);

  // Desktop Wheel & Keyboard Navigation
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 16) return;

      const isAtTopShowcase = window.scrollY <= 12;
      if (!isAtTopShowcase) return;

      if (e.deltaY > 0) {
        if (activeIndex < lastIndex) {
          e.preventDefault();
          goToSlide(activeIndex + 1);
        }
      } else {
        if (activeIndex > 0) {
          e.preventDefault();
          goToSlide(activeIndex - 1);
        }
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (window.scrollY > 20) return;
      if (e.key === "ArrowDown" && activeIndex < lastIndex) {
        e.preventDefault();
        goToSlide(activeIndex + 1);
      } else if (e.key === "ArrowUp" && activeIndex > 0) {
        e.preventDefault();
        goToSlide(activeIndex - 1);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, lastIndex, goToSlide]);

  // Mobile Touch Swipe Support (ignores horizontal touches inside the pill bar)
  const handleTouchStart = (e: React.TouchEvent) => {
    if (pillScrollContainerRef.current?.contains(e.target as Node)) {
      touchStartYRef.current = null;
      return;
    }
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartYRef.current === null) return;
    const isAtTopShowcase = window.scrollY <= 10;
    if (!isAtTopShowcase) return;

    const deltaY = touchStartYRef.current - e.touches[0].clientY;
    if (Math.abs(deltaY) < 28) return;

    if (deltaY > 0 && activeIndex < lastIndex) {
      touchStartYRef.current = null;
      goToSlide(activeIndex + 1);
    } else if (deltaY < 0 && activeIndex > 0) {
      touchStartYRef.current = null;
      goToSlide(activeIndex - 1);
    }
  };

  const currentTour = TOUR_SLIDES[activeIndex];

  return (
    <div className="w-full bg-[#061326] text-white">
      <Navbar />

      {/* =========================================================
          1. FULLSCREEN 100VH DESTINATION SHOWCASE
      ========================================================= */}
      <section
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        className="relative w-full h-screen max-h-screen overflow-hidden bg-slate-950 select-none"
      >
        {/* Background Images with Smooth Ease-In-Out + Blur Crossfade */}
        {TOUR_SLIDES.map((tour, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={tour.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 w-full h-full transition-all duration-700 ease-in-out will-change-transform ${
                isActive
                  ? "opacity-100 scale-100 blur-none z-10"
                  : "opacity-0 scale-105 blur-md z-0 pointer-events-none"
              }`}
            >
              <img
                src={tour.imageUrl}
                alt={tour.title}
                loading={index === 0 ? "eager" : "lazy"}
                className="w-full h-full object-cover object-center"
              />
              {/* Dark Cinema Vignette for High Text Contrast */}
              <div className="absolute inset-0 bg-linear-to-r from-slate-950/80 via-slate-950/45 to-slate-950/25" />
              <div className="absolute inset-0 bg-linear-to-t from-slate-950/85 via-transparent to-slate-950/45" />
            </div>
          );
        })}

        {/* Crisp Tour Details Overlay */}
        <div className="relative z-20 h-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 flex flex-col justify-center pb-24 pt-20">
          <div key={currentTour.id} className="max-w-2xl animate-[fadeIn_0.25s_ease-out]">
            <style jsx>{`
              @keyframes fadeIn {
                from {
                  opacity: 0.25;
                  transform: translateY(6px);
                }
                to {
                  opacity: 1;
                  transform: translateY(0);
                }
              }
            `}</style>

            {/* Duration Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 text-xs font-bold tracking-wider uppercase mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <span>{currentTour.duration}</span>
            </div>

            {/* Destination Title */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-none drop-shadow-md">
              {currentTour.title}
            </h1>

            {/* Subtitle */}
            <p className="mt-3 text-lg sm:text-2xl font-semibold text-sky-300 tracking-tight">
              {currentTour.subtitle}
            </p>

            {/* Highlights */}
            <p className="mt-2 text-xs sm:text-sm font-medium text-white/85 tracking-wide">
              {currentTour.highlights}
            </p>

            {/* Description */}
            <p className="mt-4 text-sm sm:text-base text-slate-200/95 leading-relaxed max-w-xl">
              {currentTour.description}
            </p>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href={`/tours/${currentTour.slug}`}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#0ea5e9] hover:bg-[#38bdf8] text-slate-950 font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-sky-500/30 transition-all duration-200"
              >
                <span>View Tour Details</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>

              <a
                href={`https://wa.me/923084813513?text=${encodeURIComponent(
                  `Hi Airfare Masters! I'm interested in the ${currentTour.title} tour package.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-200"
              >
                <span>Inquire on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Centered Bottom Destination Switcher Bar — Only Inner Pill Strip Slides */}
        <div className="absolute bottom-6 sm:bottom-8 inset-x-0 z-30 flex flex-col items-center gap-2.5 px-4 sm:px-6">
          <div className="text-[11px] font-medium tracking-widest uppercase text-white/75 text-center">
            {activeIndex === lastIndex
              ? "Scroll Down to Explore More ↓"
              : "Scroll or Tap to Switch Destination"}
          </div>

          <div className="w-full max-w-fit rounded-full bg-neutral-950/75 backdrop-blur-xl border border-white/15 shadow-2xl p-1.5 overflow-hidden">
            <div
              ref={pillScrollContainerRef}
              className="relative flex items-center gap-1.5 sm:gap-2 overflow-x-auto scroll-smooth rounded-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {TOUR_SLIDES.map((tour, index) => {
                const active = index === activeIndex;
                return (
                  <button
                    key={tour.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    type="button"
                    onClick={() => goToSlide(index)}
                    className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold tracking-wider uppercase transition-colors duration-300 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? "bg-white text-slate-950 shadow-md"
                        : "text-white/80 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {tour.title}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. WHY TRAVEL WITH AIRFARE MASTERS?
      ========================================================= */}
      <section className="relative w-full bg-linear-to-b from-[#061326] via-[#0B1E3D] to-[#08172E] py-20 sm:py-24 px-6 sm:px-10 lg:px-14 border-t border-white/10 overflow-hidden">
        <div className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-[#0ea5e9]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-amber-400/10 blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.06] border border-amber-400/25 text-amber-300 text-[11px] font-bold tracking-widest uppercase mb-3.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <span>THE AIRFARE MASTERS DIFFERENCE</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Why Travel With{" "}
              <span className="text-sky-400">Airfare Masters?</span>
            </h2>

            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              We go beyond booking flights and hotels. We craft experiences that
              resonate with you long after you&apos;ve returned home.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_TRAVEL_CARDS.map((card) => (
              <div
                key={card.title}
                className="group rounded-3xl bg-white/[0.04] hover:bg-white/[0.08] backdrop-blur-md border border-white/10 hover:border-sky-400/40 p-7 text-center transition-all duration-300 hover:-translate-y-1.5 shadow-[0_15px_35px_rgba(0,0,0,0.25)]"
              >
                <div className="w-14 h-14 rounded-2xl bg-linear-to-br from-[#0ea5e9]/25 to-[#0284c7]/10 border border-sky-400/30 text-sky-400 group-hover:text-amber-300 group-hover:border-amber-400/40 flex items-center justify-center mx-auto mb-5 transition-colors">
                  {card.icon}
                </div>

                <h3 className="text-lg font-extrabold text-white tracking-tight">
                  {card.title}
                </h3>

                <p className="mt-2.5 text-sm text-slate-300/90 leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          3. YOUR NEXT GREAT STORY BEGINS HERE
      ========================================================= */}
      <section className="relative w-full bg-linear-to-r from-[#09244B] via-[#0D3B7A] to-[#0284C7] py-16 sm:py-20 px-6 sm:px-10 lg:px-14 border-t border-white/10 overflow-hidden">
        <div className="pointer-events-none absolute -right-16 -top-16 w-80 h-80 rounded-full bg-white/10 blur-3xl" />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-amber-300 text-[11px] font-bold tracking-widest uppercase mb-4">
            <span>CUSTOMIZED WORLD TOURS</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Your Next Great Story Begins Here
          </h2>

          <p className="mt-3.5 text-sm sm:text-lg text-blue-100/95 max-w-2xl mx-auto leading-relaxed">
            You bring the dream, we&apos;ll handle the details. Let&apos;s create your
            tailor-made journey today.
          </p>

          <div className="mt-8 flex justify-center">
            <a
              href={`https://wa.me/923084813513?text=${encodeURIComponent(
                "Hi Airfare Masters! I'd like to plan a customized tour package."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#22c55e] hover:bg-[#16a34a] text-white font-extrabold text-sm sm:text-base tracking-wide shadow-[0_12px_32px_rgba(34,197,94,0.35)] hover:scale-[1.02] transition-all duration-200 whitespace-nowrap"
            >
              <svg
                className="w-6 h-6 fill-current shrink-0"
                viewBox="2 2 20 20"
                aria-hidden="true"
              >
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z" />
              </svg>
              <span>Start Planning Now</span>
              <span
                aria-hidden="true"
                className="text-lg leading-none transition-transform duration-200 group-hover:translate-x-1"
              >
                &rarr;
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}