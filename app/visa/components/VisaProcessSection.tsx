"use client";

import React from "react";

const PROCESS_STEPS = [
  {
    step: "1",
    title: "Consultation",
    description:
      "We assess your profile and travel goals to advise the best visa strategy.",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    step: "2",
    title: "Documentation",
    description:
      "Our experts help you prepare and verify all required documents accurately.",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <path d="m9 15 2 2 4-4" />
      </svg>
    ),
  },
  {
    step: "3",
    title: "Application",
    description:
      "We handle the submission process, ensuring all protocols are followed.",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
        <path d="m22 2-7 20-4-9-9-4Z" />
        <path d="M22 2 11 13" />
      </svg>
    ),
  },
  {
    step: "4",
    title: "Approval",
    description:
      "We track your application and notify you upon a successful visa grant.",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
];

export default function VisaProcessSection() {
  return (
    <section className="w-full bg-linear-to-b from-[#EEF5FF] via-[#F7FAFF] to-white py-16 sm:py-24 px-5 sm:px-8 lg:px-12 border-t border-blue-100/70">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[#0B63E5] text-xs font-extrabold uppercase tracking-widest mb-3">
            Hassle-Free Workflow
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-black text-[#0F2942] tracking-tight">
            Our Simple <span className="text-[#0B63E5]">4-Step Process</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
            We&apos;ve streamlined the visa application process to make it as smooth
            and transparent as possible for you.
          </p>
        </div>

        {/* 4-Step Cards with Desktop Connector Line */}
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {/* Desktop Connecting Line */}
          <div className="hidden lg:block absolute top-14 left-[12%] right-[12%] h-0.5 bg-linear-to-r from-blue-200 via-[#0B63E5]/50 to-blue-200 z-0" />

          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="group relative z-10 bg-white rounded-3xl p-7 border border-blue-100 hover:border-[#0B63E5] shadow-sm hover:shadow-2xl hover:shadow-blue-600/12 hover:-translate-y-2 transition-all duration-300 text-center flex flex-col items-center"
            >
              {/* Number Badge + Icon */}
              <div className="relative mb-5">
                <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-[#0B63E5] to-[#0052CC] text-white flex items-center justify-center shadow-lg shadow-blue-600/25 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <span className="absolute -top-2.5 -right-2.5 w-7 h-7 rounded-full bg-[#FF2E55] text-white text-xs font-black flex items-center justify-center border-2 border-white shadow-sm">
                  {item.step}
                </span>
              </div>

              <h3 className="text-lg font-extrabold text-[#0F2942] group-hover:text-[#0B63E5] transition-colors">
                {item.title}
              </h3>

              <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}