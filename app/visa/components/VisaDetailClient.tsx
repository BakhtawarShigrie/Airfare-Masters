"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "../../../components/Navbar";
import { VisaCountry } from "../data/visaCountries";
import { VisaCountryDetail } from "../data/visaCountryDetails";

interface VisaDetailClientProps {
  country: VisaCountry;
  detail: VisaCountryDetail;
}

type DetailTab = "overview" | "services" | "documents" | "terms" | "refund";

export default function VisaDetailClient({
  country,
  detail,
}: VisaDetailClientProps) {
  const [activeTab, setActiveTab] = useState<DetailTab>("overview");
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [applicantName, setApplicantName] = useState("");
  const [applicantPhone, setApplicantPhone] = useState("");
  const [selectedVisaType, setSelectedVisaType] = useState(
    detail.availableVisaTypes[0] || country.visaType
  );

  const whatsappDirectUrl = `https://wa.me/923084813513?text=${encodeURIComponent(
    `Hello Airfare Masters! I want to apply for a ${country.name} Visa.\n` +
      `• Visa Type: ${selectedVisaType}\n` +
      `• Service Price: PKR ${detail.servicePrice}` +
      (applicantName ? `\n• Applicant Name: ${applicantName}` : "") +
      (applicantPhone ? `\n• Contact: ${applicantPhone}` : "")
  )}`;

  const tabs: { id: DetailTab; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "services", label: "Services Included" },
    { id: "documents", label: "Documents Required" },
    { id: "terms", label: "Terms & Conditions" },
    { id: "refund", label: "Refund Policy" },
  ];

  return (
    <main className="w-full min-h-screen bg-[#F5F9FF] text-[#0F2942] overflow-x-hidden">
      {/* Global Navbar */}
      <Navbar />

      {/* =========================================================
          HERO BANNER FOR COUNTRY DETAIL
      ========================================================= */}
      <section className="relative w-full pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden bg-[#061D49] text-white">
        {/* Background Country Photo */}
        <img
          src={country.imageUrl}
          alt={country.name}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-45 scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#05183D]/95 via-[#07265C]/85 to-[#0B63E5]/55" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          {/* Back to Visas Link */}
          <Link
            href="/visa"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/12 hover:bg-white/22 backdrop-blur-md border border-white/20 text-xs font-bold text-white transition mb-6"
          >
            <span>&larr;</span>
            <span>Back to Visas</span>
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              {/* Region & Processing Pill */}
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="px-3.5 py-1 rounded-full bg-[#0B63E5] text-white text-xs font-extrabold uppercase tracking-wider">
                  {country.region}
                </span>
                <span className="px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-sky-200 text-xs font-semibold">
                  Processing: {country.processingTime}
                </span>
              </div>

              {/* Country Title + Circular Flag */}
              <div className="flex items-center gap-4">
                <img
                  src={`https://flagcdn.com/w80/${country.isoCode}.png`}
                  alt={`${country.name} flag`}
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border-2 border-white shadow-xl shrink-0"
                />
                <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
                  {country.name}
                </h1>
              </div>

              {/* Available Visa Types Badges */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {detail.availableVisaTypes.map((vType) => (
                  <span
                    key={vType}
                    className="px-3 py-1 rounded-xl bg-white/12 border border-white/20 text-xs font-semibold text-blue-100"
                  >
                    {vType}
                  </span>
                ))}
              </div>
            </div>

            {/* Hero Right Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setApplyModalOpen(true)}
                className="px-7 py-3.5 rounded-full bg-linear-to-r from-[#FF2E55] to-[#E11D48] hover:from-[#ff4265] hover:to-[#f43f5e] text-white font-extrabold text-sm shadow-lg shadow-rose-600/35 transition cursor-pointer"
              >
                Apply Now &rarr;
              </button>
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full bg-[#22c55e] hover:bg-[#16a34a] text-white font-extrabold text-sm shadow-lg shadow-emerald-600/30 transition"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          MAIN CONTENT GRID (LEFT DETAILS + RIGHT STICKY SIDEBAR)
      ========================================================= */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT 8 COLUMNS: INTERACTIVE TABS + FULL SECTIONS */}
          <div className="lg:col-span-8 space-y-6">
            {/* Quick Section Jump Tabs */}
            <div className="bg-white p-2 rounded-2xl border border-blue-100 shadow-xs flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition cursor-pointer ${
                    activeTab === tab.id
                      ? "bg-[#0B63E5] text-white shadow-sm"
                      : "text-slate-600 hover:bg-blue-50 hover:text-[#0B63E5]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* 1. OVERVIEW CARD */}
            {(activeTab === "overview" || true) && (
              <div
                className={`bg-white rounded-3xl p-6 sm:p-8 border transition-all ${
                  activeTab === "overview"
                    ? "border-[#0B63E5] shadow-md"
                    : "border-blue-100 shadow-xs"
                }`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-10 h-10 rounded-xl bg-blue-50 text-[#0B63E5] flex items-center justify-center font-black">
                    ✦
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-[#0F2942]">
                    Overview
                  </h2>
                </div>

                <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {detail.overviewParagraphs.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>

                {detail.feeHighlights && detail.feeHighlights.length > 0 && (
                  <div className="mt-6 rounded-2xl bg-linear-to-r from-[#F0F7FF] to-[#E6F1FF] border border-blue-200/80 p-5">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-[#0B63E5] mb-3">
                      Visa Fee &amp; Processing Highlights
                    </div>
                    <ul className="space-y-2">
                      {detail.feeHighlights.map((fee, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm font-bold text-[#0F2942]"
                        >
                          <span className="text-[#0B63E5] mt-0.5">•</span>
                          <span>{fee}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* 2. SERVICES INCLUDED CARD */}
            <div
              className={`bg-white rounded-3xl p-6 sm:p-8 border transition-all ${
                activeTab === "services"
                  ? "border-[#0B63E5] shadow-md"
                  : "border-blue-100 shadow-xs"
              }`}
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-black">
                  ✓
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-[#0F2942]">
                  Services Included
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {detail.servicesIncluded.map((service, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F8FBFF] border border-blue-100/80 hover:border-blue-300 transition"
                  >
                    <span className="w-5 h-5 rounded-full bg-emerald-500 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      ✓
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-[#0F2942]">
                      {service}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. DOCUMENTS REQUIRED CARD */}
            <div
              className={`bg-white rounded-3xl p-6 sm:p-8 border transition-all ${
                activeTab === "documents"
                  ? "border-[#0B63E5] shadow-md"
                  : "border-blue-100 shadow-xs"
              }`}
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="w-10 h-10 rounded-xl bg-blue-50 text-[#0B63E5] flex items-center justify-center">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-[#0F2942]">
                  Documents Required
                </h2>
              </div>

              <ul className="space-y-2.5">
                {detail.documentsRequired.map((doc, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50/80 hover:bg-blue-50/60 transition text-xs sm:text-sm font-medium text-[#0F2942]"
                  >
                    <span className="w-5 h-5 rounded-md bg-[#0B63E5] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      ✓
                    </span>
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 4. TERMS & CONDITIONS CARD */}
            <div
              className={`bg-white rounded-3xl p-6 sm:p-8 border transition-all ${
                activeTab === "terms"
                  ? "border-[#0B63E5] shadow-md"
                  : "border-blue-100 shadow-xs"
              }`}
            >
              <h2 className="text-xl sm:text-2xl font-black text-[#0F2942] mb-4">
                Terms &amp; Conditions
              </h2>
              <ul className="space-y-2.5">
                {detail.termsAndConditions.map((term, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed"
                  >
                    <span className="text-[#0B63E5] font-bold mt-0.5">•</span>
                    <span>{term}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 5. REFUND POLICY CARD */}
            <div
              className={`bg-white rounded-3xl p-6 sm:p-8 border transition-all ${
                activeTab === "refund"
                  ? "border-rose-400 shadow-md"
                  : "border-rose-100 shadow-xs"
              }`}
            >
              <h2 className="text-xl sm:text-2xl font-black text-[#0F2942] mb-4">
                Refund Policy
              </h2>
              <ul className="space-y-2.5">
                {detail.refundPolicy.map((policy, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed"
                  >
                    <span className="text-rose-500 font-bold mt-0.5">•</span>
                    <span>{policy}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* RIGHT 4 COLUMNS: STICKY PRICING, VISA TYPES & QUICK TIPS */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {/* Service Price & CTA Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-blue-200 shadow-xl shadow-blue-600/10">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                Service Price
              </div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-3xl sm:text-4xl font-black text-[#0B63E5]">
                  PKR {detail.servicePrice}
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-500 leading-relaxed">
                For complete pricing details and any additional embassy/VFS fees,
                please contact us.
              </p>

              <div className="mt-5 space-y-2.5">
                <button
                  type="button"
                  onClick={() => setApplyModalOpen(true)}
                  className="w-full py-3.5 px-5 rounded-2xl bg-linear-to-r from-[#0B63E5] to-[#0052CC] hover:from-[#0954C4] hover:to-[#0043A8] text-white font-extrabold text-sm shadow-lg shadow-blue-600/25 transition cursor-pointer"
                >
                  Apply Now &rarr;
                </button>
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 rounded-2xl bg-[#22c55e] hover:bg-[#16a34a] text-white font-extrabold text-sm flex items-center justify-center gap-2 transition"
                >
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Available Visa Types Card */}
            <div className="bg-white rounded-3xl p-6 border border-blue-100 shadow-xs">
              <h3 className="text-base font-black text-[#0F2942] mb-3">
                Available Visa Types
              </h3>
              <div className="flex flex-wrap gap-2">
                {detail.availableVisaTypes.map((type) => (
                  <span
                    key={type}
                    className="px-3.5 py-2 rounded-xl bg-[#F0F7FF] border border-blue-200/80 text-xs font-bold text-[#0B63E5]"
                  >
                    {type}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick Tips Card */}
            <div className="bg-linear-to-br from-[#061E47] to-[#0B3C8A] rounded-3xl p-6 text-white shadow-lg">
              <h3 className="text-base font-black text-white mb-3 flex items-center gap-2">
                <span className="text-[#FFD23F]">⚡</span>
                <span>Quick Tips</span>
              </h3>
              <ul className="space-y-2.5">
                {detail.quickTips.map((tip, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2.5 text-xs sm:text-sm text-blue-100 font-medium"
                  >
                    <span className="w-5 h-5 rounded-full bg-white/15 text-sky-300 text-xs flex items-center justify-center shrink-0">
                      ✓
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Apply Modal */}
      {applyModalOpen && (
        <div
          onClick={() => setApplyModalOpen(false)}
          className="fixed inset-0 z-100 bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-white p-6 sm:p-7 border border-blue-100 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-[#0F2942]">
                Apply for {country.name} Visa
              </h3>
              <button
                type="button"
                onClick={() => setApplyModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 font-bold text-xs cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0F2942] mb-1">
                Select Visa Type
              </label>
              <select
                value={selectedVisaType}
                onChange={(e) => setSelectedVisaType(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-[#0F2942]"
              >
                {detail.availableVisaTypes.map((vt) => (
                  <option key={vt} value={vt}>
                    {vt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0F2942] mb-1">
                Your Full Name
              </label>
              <input
                type="text"
                value={applicantName}
                onChange={(e) => setApplicantName(e.target.value)}
                placeholder="e.g. Muhammad Ahmed"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0F2942] mb-1">
                WhatsApp / Mobile Number
              </label>
              <input
                type="tel"
                value={applicantPhone}
                onChange={(e) => setApplicantPhone(e.target.value)}
                placeholder="+92 308 4813513"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>

            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-5 rounded-xl bg-[#22c55e] hover:bg-[#16a34a] text-white font-extrabold text-sm flex items-center justify-center gap-2 transition"
            >
              <span>Submit &amp; Continue on WhatsApp</span>
              <span>&rarr;</span>
            </a>
          </div>
        </div>
      )}
    </main>
  );
}