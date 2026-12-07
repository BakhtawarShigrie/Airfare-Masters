"use client";

import React, { useState } from "react";
import { VisaCountry } from "../data/visaCountries";

interface VisaApplyModalProps {
  country: VisaCountry | null;
  onClose: () => void;
}

export default function VisaApplyModal({
  country,
  onClose,
}: VisaApplyModalProps) {
  const [applicantName, setApplicantName] = useState("");
  const [applicantPhone, setApplicantPhone] = useState("");
  const [travelMonth, setTravelMonth] = useState("");

  if (!country) return null;

  const whatsappUrl = `https://wa.me/923084813513?text=${encodeURIComponent(
    `Hello Airfare Masters! I want to apply for a ${country.name} Visa.\n` +
      `• Visa Type: ${country.visaType}\n` +
      (applicantName ? `• Name: ${applicantName}\n` : "") +
      (applicantPhone ? `• Phone: ${applicantPhone}\n` : "") +
      (travelMonth ? `• Planned Travel: ${travelMonth}` : "")
  )}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      className="fixed inset-0 z-100 bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-3xl bg-white border border-blue-100 shadow-2xl overflow-hidden text-[#0F2942]"
      >
        {/* Top Banner */}
        <div className="relative h-32 bg-linear-to-r from-[#061E47] via-[#0B3C8A] to-[#0B63E5] p-6 flex items-end text-white">
          {country.imageUrl && (
            <img
              src={country.imageUrl}
              alt={country.name}
              className="absolute inset-0 w-full h-full object-cover opacity-35"
            />
          )}
          <div className="absolute inset-0 bg-linear-to-t from-[#061E47]/95 via-[#061E47]/50 to-transparent" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center text-xs font-bold cursor-pointer"
          >
            ✕
          </button>

          <div className="relative z-10 flex items-center gap-3">
            <img
              src={`https://flagcdn.com/w80/${country.isoCode}.png`}
              alt={country.name}
              className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-md"
            />
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                {country.region}
              </div>
              <h3 className="text-lg font-black leading-tight">{country.name}</h3>
            </div>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-3 p-3 rounded-2xl bg-[#F4F8FF] border border-blue-100 text-xs">
            <div>
              <span className="text-slate-400 block">Visa Category</span>
              <span className="font-extrabold text-[#0F2942]">{country.visaType}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Est. Processing</span>
              <span className="font-extrabold text-emerald-600">
                {country.processingTime}
              </span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0F2942] mb-1">
              Full Name
            </label>
            <input
              type="text"
              value={applicantName}
              onChange={(e) => setApplicantName(e.target.value)}
              placeholder="e.g. Muhammad Ahmed"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#0B63E5] focus:outline-none text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#0F2942] mb-1">
                WhatsApp Number
              </label>
              <input
                type="tel"
                value={applicantPhone}
                onChange={(e) => setApplicantPhone(e.target.value)}
                placeholder="+92 308 4813513"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#0B63E5] focus:outline-none text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0F2942] mb-1">
                Planned Travel
              </label>
              <input
                type="month"
                value={travelMonth}
                onChange={(e) => setTravelMonth(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-[#0B63E5] focus:outline-none text-sm"
              />
            </div>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 px-5 rounded-xl bg-[#22c55e] hover:bg-[#16a34a] text-white font-extrabold text-sm flex items-center justify-center gap-2.5 shadow-lg shadow-emerald-500/25 transition"
          >
            <span>Start Visa Application on WhatsApp</span>
            <span>&rarr;</span>
          </a>
        </div>
      </div>
    </div>
  );
}