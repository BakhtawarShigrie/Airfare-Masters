"use client";

import React, { useState, useRef, useEffect } from "react";

interface CustomSelectProps {
  label: string;
  required?: boolean;
  placeholder: string;
  value: string;
  options: { label: string; value: string; badge?: string }[];
  onChange: (val: string) => void;
  gridCols?: 1 | 2;
}

export default function StylishSelect({
  label,
  required,
  placeholder,
  value,
  options,
  onChange,
  gridCols = 1,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const selectedOption = options.find((o) => o.value === value);

  return (
    <div ref={containerRef} className="relative">
      <label className="block text-xs font-bold text-[#0F2942] mb-1.5">
        {label} {required && <span className="text-rose-500">*</span>}
      </label>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border bg-white text-left text-sm transition-all cursor-pointer ${
          open
            ? "border-[#0B63E5] ring-3 ring-[#0B63E5]/15 shadow-xs"
            : "border-slate-200 hover:border-blue-300"
        }`}
      >
        <span
          className={`truncate ${
            selectedOption ? "font-semibold text-[#0F2942]" : "text-slate-400"
          }`}
        >
          {selectedOption ? (
            <span className="inline-flex items-center gap-2">
              {selectedOption.badge && <span>{selectedOption.badge}</span>}
              <span>{selectedOption.label}</span>
            </span>
          ) : (
            placeholder
          )}
        </span>
        <svg
          className={`w-4 h-4 text-slate-500 shrink-0 ml-2 transition-transform duration-200 ${
            open ? "rotate-180 text-[#0B63E5]" : ""
          }`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div
          className={`absolute left-0 right-0 mt-1.5 bg-white rounded-2xl shadow-2xl border border-blue-100 z-50 p-1.5 ${
            gridCols === 2 ? "grid grid-cols-1 sm:grid-cols-2 gap-1 min-w-64" : "space-y-0.5"
          }`}
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`w-full px-3.5 py-2 rounded-xl text-left text-sm flex items-center justify-between transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-[#0B63E5] text-white font-bold"
                    : "text-[#0F2942] hover:bg-blue-50 font-medium"
                }`}
              >
                <span className="inline-flex items-center gap-2 truncate">
                  {opt.badge && <span>{opt.badge}</span>}
                  <span className="truncate">{opt.label}</span>
                </span>
                {isSelected && <span className="text-xs ml-1.5">✓</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}