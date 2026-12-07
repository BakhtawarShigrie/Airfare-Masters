"use client";

import React, { useState } from "react";
import VisaHeroSection from "./components/VisaHeroSection";
import VisaExplorerSection from "./components/VisaExplorerSection";
import VisaApplyModal from "./components/VisaApplyModal";
import { VisaCountry } from "./data/visaCountries";

export default function VisaPage() {
  const [selectedCountry, setSelectedCountry] = useState<VisaCountry | null>(null);

  const handleExploreClick = () => {
    const el = document.getElementById("visa-countries-section");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="w-full overflow-x-hidden bg-white">
      {/* 1. Hero Section + 23 Popular Destinations Slider */}
      <VisaHeroSection
        onSelectCountry={(country) => setSelectedCountry(country)}
        onExploreClick={handleExploreClick}
      />

      {/* 2. 5 Categories + Slide-Animated Fuzzy Search + Country Cards */}
      <VisaExplorerSection
        onSelectCountry={(country) => setSelectedCountry(country)}
      />

      {/* 3. Visa Consultation / WhatsApp Application Modal */}
      <VisaApplyModal
        country={selectedCountry}
        onClose={() => setSelectedCountry(null)}
      />
    </main>
  );
}