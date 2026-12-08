"use client";

import React from "react";
import VisaHeroSection from "./components/VisaHeroSection";
import VisaExplorerSection from "./components/VisaExplorerSection";
import VisaProcessSection from "./components/VisaProcessSection";

export default function VisaPage() {
  const handleExploreClick = () => {
    const el = document.getElementById("visa-countries-section");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="w-full overflow-x-hidden bg-white">
      {/* 1. 100vh Hero Section + Popular Destinations Slider */}
      <VisaHeroSection onExploreClick={handleExploreClick} />

      {/* 2. 5 Region Categories + Slide Search + 360° Shimmer Flip-In Country Cards */}
      <VisaExplorerSection />

      {/* 3. Our Simple 4-Step Process */}
      <VisaProcessSection />
    </main>
  );
}