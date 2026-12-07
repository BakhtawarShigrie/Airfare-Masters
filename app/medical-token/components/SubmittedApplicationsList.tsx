"use client";

import React, { useState } from "react";
import { SubmittedApplication } from "../constants";

function buildWhatsAppUrl(app: SubmittedApplication): string {
  const text = encodeURIComponent(
    `Hello Airfare Masters! I have submitted my Medical Token Application.\n` +
      `• Reference No: ${app.referenceNumber}\n` +
      `• Candidate: ${app.fullName}\n` +
      `• Medical City: ${app.medicalCity}\n` +
      `• Destination: ${app.countryTo}\n` +
      `• Visa / Position: ${app.visaType} (${app.positionApplied})\n` +
      `• CNIC: ${app.cnic}\n` +
      `• Bank Paid To: ${app.bankName} (${app.paymentMethod})\n` +
      `• Contact: ${app.phone}`
  );
  return `https://wa.me/923084813513?text=${text}`;
}

interface SubmittedApplicationsListProps {
  applications: SubmittedApplication[];
}

export default function SubmittedApplicationsList({
  applications,
}: SubmittedApplicationsListProps) {
  const [showAll, setShowAll] = useState(false);

  if (applications.length === 0) return null;

  const latest = applications[0];
  const previous = applications.slice(1);

  return (
    <div className="mb-8 space-y-3">
      {/* Latest Application Banner */}
      <div className="px-5 py-4 rounded-2xl bg-[#E8F8EE] border border-emerald-300 text-emerald-900 text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-extrabold">Application received.</span>
            <span>
              Your reference number is{" "}
              <span className="font-mono font-black text-emerald-800">
                {latest.referenceNumber}
              </span>
              . Please keep it for future communication.
            </span>
          </div>
          <div className="mt-1 text-xs text-emerald-800/80 font-medium">
            Candidate: <strong>{latest.fullName}</strong> &bull; {latest.medicalCity} &rarr;{" "}
            {latest.countryTo}
          </div>
        </div>

        <a
          href={buildWhatsAppUrl(latest)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#22c55e] hover:bg-[#16a34a] text-white font-bold text-xs shrink-0 transition shadow-xs"
        >
          <span>Send on WhatsApp</span>
          <span>&rarr;</span>
        </a>
      </div>

      {/* Expandable Button for Earlier Applications */}
      {previous.length > 0 && (
        <div className="flex flex-col items-start space-y-2.5">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-blue-50 border border-blue-200 text-[#0B63E5] text-xs font-extrabold shadow-xs transition cursor-pointer"
          >
            <span>
              {showAll
                ? `Hide Previous Applications (${previous.length})`
                : `View Previous Applications (${previous.length})`}
            </span>
            <svg
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                showAll ? "rotate-180" : ""
              }`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>

          {showAll && (
            <div className="w-full space-y-2.5 pt-1">
              {previous.map((app) => (
                <div
                  key={app.referenceNumber}
                  className="px-5 py-4 rounded-2xl bg-[#E8F8EE]/85 border border-emerald-200 text-emerald-900 text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-extrabold">Application received.</span>
                      <span>
                        Your reference number is{" "}
                        <span className="font-mono font-black text-emerald-800">
                          {app.referenceNumber}
                        </span>
                        . Please keep it for future communication.
                      </span>
                    </div>
                    <div className="mt-1 text-xs text-emerald-800/80 font-medium">
                      Candidate: <strong>{app.fullName}</strong> &bull; {app.medicalCity} &rarr;{" "}
                      {app.countryTo}
                    </div>
                  </div>

                  <a
                    href={buildWhatsAppUrl(app)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#22c55e] hover:bg-[#16a34a] text-white font-bold text-xs shrink-0 transition"
                  >
                    <span>Send on WhatsApp</span>
                    <span>&rarr;</span>
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}