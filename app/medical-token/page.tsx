"use client";

import React, { useState } from "react";
import Navbar from "../../components/Navbar";
import MedicalTokenHero from "./components/MedicalTokenHero";
import MedicalTokenForm from "./components/MedicalTokenForm";

export default function MedicalTokenPage() {
  const [selectedCity, setSelectedCity] = useState("Lahore");
  const [selectedCountry, setSelectedCountry] = useState("");

  const scrollToForm = () => {
    const el = document.getElementById("medical-token-form");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="w-full overflow-x-hidden bg-white text-[#0F2942]">
      <Navbar />

      <MedicalTokenHero
        selectedCity={selectedCity}
        setSelectedCity={setSelectedCity}
        selectedCountry={selectedCountry}
        setSelectedCountry={setSelectedCountry}
        onScrollToForm={scrollToForm}
      />

      <MedicalTokenForm
        preselectedCity={selectedCity}
        preselectedCountry={selectedCountry}
      />
    </main>
  );
}