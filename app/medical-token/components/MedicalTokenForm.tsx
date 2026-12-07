"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  APPLICANT_COUNTRIES,
  BANK_ACCOUNTS,
  FORM_STEPS,
  GCC_COUNTRIES,
  GENDERS,
  MARITAL_STATUSES,
  MEDICAL_CITIES,
  NATIONALITIES,
  POSITIONS,
  SubmittedApplication,
  VISA_TYPES,
} from "../constants";
import StylishSelect from "./StylishSelect";
import SubmittedApplicationsList from "./SubmittedApplicationsList";
import PaymentStep from "./PaymentStep";

interface MedicalTokenFormProps {
  preselectedCity?: string;
  preselectedCountry?: string;
}

export default function MedicalTokenForm({
  preselectedCity = "",
  preselectedCountry = "",
}: MedicalTokenFormProps) {
  const [step, setStep] = useState(1);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Step 1
  const [applicantCountry, setApplicantCountry] = useState("Pakistan");
  const [medicalCity, setMedicalCity] = useState(preselectedCity);
  const [countryTo, setCountryTo] = useState(preselectedCountry);

  // Step 2
  const [fullName, setFullName] = useState("");
  const [dob, setDob] = useState("");
  const [nationality, setNationality] = useState("Pakistani");
  const [gender, setGender] = useState("");
  const [maritalStatus, setMaritalStatus] = useState("");
  const [cnic, setCnic] = useState("");
  const [visaType, setVisaType] = useState("");
  const [positionApplied, setPositionApplied] = useState("");

  // Step 3
  const [passportFile, setPassportFile] = useState<File | null>(null);

  // Step 4
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  // Step 5
  const [selectedBankId, setSelectedBankId] = useState<"bah" | "ubl">("bah");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [paymentSlip, setPaymentSlip] = useState<File | null>(null);
  const [termsAccepted, setTermsAccepted] = useState(false);

  // Submitted Applications
  const [applications, setApplications] = useState<SubmittedApplication[]>([]);
  const sectionTopRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (preselectedCity) setMedicalCity(preselectedCity);
  }, [preselectedCity]);

  useEffect(() => {
    if (preselectedCountry) setCountryTo(preselectedCountry);
  }, [preselectedCountry]);

  const handleFileValidation = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (file: File | null) => void,
    label: string
  ) => {
    setErrorMsg(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg(`${label} file size must be under 5 MB.`);
      return;
    }
    setter(file);
  };

  const validateAndNext = () => {
    setErrorMsg(null);

    if (step === 1) {
      if (!applicantCountry || !medicalCity || !countryTo) {
        setErrorMsg("Please select Applicant Country, Medical City, and Destination Country.");
        return;
      }
      setStep(2);
      return;
    }

    if (step === 2) {
      if (
        !fullName.trim() ||
        !dob ||
        !nationality ||
        !gender ||
        !maritalStatus ||
        !cnic.trim() ||
        !visaType ||
        !positionApplied
      ) {
        setErrorMsg("Please fill in all required candidate fields.");
        return;
      }
      setStep(3);
      return;
    }

    if (step === 3) {
      if (!passportFile) {
        setErrorMsg("Please upload your Passport Attachment (Image or PDF, max 5 MB).");
        return;
      }
      setStep(4);
      return;
    }

    if (step === 4) {
      if (!email.trim() || !email.includes("@") || phone.trim().length < 8) {
        setErrorMsg("Please enter a valid Email Address and Mobile / WhatsApp Number.");
        return;
      }
      setStep(5);
    }
  };

  const handleSubmitApplication = () => {
    setErrorMsg(null);
    if (!paymentMethod) {
      setErrorMsg("Please select your Payment Method.");
      return;
    }
    if (!paymentSlip) {
      setErrorMsg("Please attach your Payment Slip screenshot or PDF.");
      return;
    }
    if (!termsAccepted) {
      setErrorMsg("Please accept the Terms & Conditions before submitting.");
      return;
    }

    const activeBank =
      BANK_ACCOUNTS.find((b) => b.id === selectedBankId) || BANK_ACCOUNTS[0];
    const randomHex = Math.random().toString(16).substring(2, 8).toUpperCase();

    const newApp: SubmittedApplication = {
      referenceNumber: `MT-261205-${randomHex}`,
      fullName: fullName.trim(),
      medicalCity,
      countryTo,
      visaType,
      positionApplied,
      cnic: cnic.trim(),
      bankName: activeBank.bankName,
      paymentMethod,
      phone: phone.trim(),
    };

    setApplications((prev) => [newApp, ...prev]);

    // Reset candidate fields for next companion application
    setFullName("");
    setDob("");
    setGender("");
    setMaritalStatus("");
    setCnic("");
    setVisaType("");
    setPositionApplied("");
    setPassportFile(null);
    setPaymentMethod("");
    setPaymentSlip(null);
    setTermsAccepted(false);
    setStep(1);

    sectionTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      ref={sectionTopRef}
      id="medical-token-form"
      className="w-full bg-linear-to-b from-white via-[#F0F7FF] to-[#E6F1FF]/60 py-14 sm:py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16"
    >
      <div className="max-w-5xl mx-auto">
        <SubmittedApplicationsList applications={applications} />

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[#0B63E5] text-xs font-extrabold uppercase tracking-widest mb-3">
            <span className="w-2 h-2 rounded-full bg-[#0B63E5] animate-pulse" />
            Medical Token
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F2942] tracking-tight">
            {applications.length > 0 ? (
              <>
                Add Another <span className="text-[#0B63E5]">Medical Token</span>
              </>
            ) : (
              <>
                Medical Token <span className="text-[#0B63E5]">Application</span>
              </>
            )}
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-500">
            Fields marked with <span className="text-rose-500 font-bold">*</span> are required.
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-[0_20px_60px_rgba(11,99,229,0.12)] border border-blue-100 overflow-visible">
          {/* 5-Step Progress Header */}
          <div className="bg-linear-to-r from-[#F8FBFF] to-[#EEF5FF] px-4 sm:px-8 py-5 border-b border-blue-100 rounded-t-3xl">
            <div className="grid grid-cols-5 gap-2 sm:gap-4">
              {FORM_STEPS.map((s) => {
                const isCompleted = step > s.id;
                const isActive = step === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      if (s.id < step) {
                        setErrorMsg(null);
                        setStep(s.id);
                      }
                    }}
                    className={`flex flex-col sm:flex-row items-center gap-1.5 sm:gap-2.5 pb-2.5 border-b-2 transition-all text-left ${
                      isActive
                        ? "border-[#0B63E5] cursor-default"
                        : isCompleted
                        ? "border-emerald-500 cursor-pointer"
                        : "border-transparent opacity-60 cursor-default"
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-full text-xs font-extrabold flex items-center justify-center shrink-0 transition-colors ${
                        isCompleted
                          ? "bg-emerald-500 text-white"
                          : isActive
                          ? "bg-[#0B63E5] text-white shadow-sm shadow-blue-600/30"
                          : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {isCompleted ? "✓" : s.id}
                    </span>
                    <span
                      className={`text-[10px] sm:text-xs font-bold leading-tight text-center sm:text-left ${
                        isActive
                          ? "text-[#0B63E5]"
                          : isCompleted
                          ? "text-emerald-700"
                          : "text-slate-500"
                      }`}
                    >
                      {s.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-6 sm:p-8 lg:p-10">
            {errorMsg && (
              <div className="mb-6 px-4 py-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm font-semibold flex items-center justify-between">
                <span>{errorMsg}</span>
                <button
                  type="button"
                  onClick={() => setErrorMsg(null)}
                  className="text-rose-500 hover:text-rose-700 font-bold ml-3 cursor-pointer"
                >
                  ✕
                </button>
              </div>
            )}

            {/* STEP 1 */}
            {step === 1 && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 pb-2 border-b border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0B63E5] flex items-center justify-center">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-[#0F2942]">
                      Location and destination
                    </h3>
                    <p className="text-xs text-slate-500">
                      Choose your medical examination city and destination country
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <StylishSelect
                    label="Applicant Country"
                    required
                    placeholder="Select country"
                    value={applicantCountry}
                    onChange={setApplicantCountry}
                    options={APPLICANT_COUNTRIES.map((c) => ({
                      label: c,
                      value: c,
                      badge: "🇵🇰",
                    }))}
                  />

                  <StylishSelect
                    label="Medical City"
                    required
                    gridCols={2}
                    placeholder="Select city"
                    value={medicalCity}
                    onChange={setMedicalCity}
                    options={MEDICAL_CITIES.map((city) => ({ label: city, value: city }))}
                  />

                  <StylishSelect
                    label="Country Travelling To"
                    required
                    placeholder="Select destination"
                    value={countryTo}
                    onChange={setCountryTo}
                    options={GCC_COUNTRIES.map((c) => ({
                      label: c.name,
                      value: c.name,
                      badge: c.flag,
                    }))}
                  />
                </div>
              </div>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 pb-2 border-b border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0B63E5] flex items-center justify-center">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-[#0F2942]">
                      Candidate information
                    </h3>
                    <p className="text-xs text-slate-500">
                      Enter details exactly as printed on your passport and CNIC
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-[#0F2942] mb-1.5">
                      Full Name as per Passport <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Muhammad Ahmed"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 hover:border-blue-300 focus:border-[#0B63E5] focus:ring-3 focus:ring-[#0B63E5]/15 focus:outline-none text-sm font-medium text-[#0F2942]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0F2942] mb-1.5">
                      Date of Birth <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 hover:border-blue-300 focus:border-[#0B63E5] focus:ring-3 focus:ring-[#0B63E5]/15 focus:outline-none text-sm font-medium text-[#0F2942] cursor-pointer"
                    />
                  </div>

                  <StylishSelect
                    label="Nationality"
                    required
                    gridCols={2}
                    placeholder="Select nationality"
                    value={nationality}
                    onChange={setNationality}
                    options={NATIONALITIES.map((n) => ({ label: n, value: n }))}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <StylishSelect
                    label="Gender"
                    required
                    placeholder="Select gender"
                    value={gender}
                    onChange={setGender}
                    options={GENDERS.map((g) => ({ label: g, value: g }))}
                  />

                  <StylishSelect
                    label="Marital Status"
                    required
                    placeholder="Select status"
                    value={maritalStatus}
                    onChange={setMaritalStatus}
                    options={MARITAL_STATUSES.map((m) => ({ label: m, value: m }))}
                  />

                  <div>
                    <label className="block text-xs font-bold text-[#0F2942] mb-1.5">
                      National CNIC / ID Number <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={cnic}
                      onChange={(e) => setCnic(e.target.value)}
                      placeholder="e.g. 35202-1234567-1"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 hover:border-blue-300 focus:border-[#0B63E5] focus:ring-3 focus:ring-[#0B63E5]/15 focus:outline-none text-sm font-medium text-[#0F2942]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <StylishSelect
                    label="Visa Type"
                    required
                    placeholder="Select visa type"
                    value={visaType}
                    onChange={setVisaType}
                    options={VISA_TYPES.map((v) => ({ label: v, value: v }))}
                  />

                  <StylishSelect
                    label="Position Applied For"
                    required
                    gridCols={2}
                    placeholder="Select position"
                    value={positionApplied}
                    onChange={setPositionApplied}
                    options={POSITIONS.map((p) => ({ label: p, value: p }))}
                  />
                </div>
              </div>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 pb-2 border-b border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0B63E5] flex items-center justify-center">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="16" height="20" x="4" y="2" rx="2" />
                      <circle cx="12" cy="10" r="3" />
                      <path d="M8 17h8" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-[#0F2942]">
                      Passport and visa information
                    </h3>
                    <p className="text-xs text-slate-500">
                      Upload a clear scan or photo of your passport bio page
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-dashed border-slate-300 bg-[#FAFBFD] p-5">
                  <label className="block text-xs font-bold text-[#0F2942] mb-2">
                    Passport Attachment <span className="text-rose-500">*</span>
                  </label>
                  <div className="flex flex-wrap items-center gap-3 border border-slate-200 bg-white rounded-xl p-2">
                    <label className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-blue-50 text-[#0F2942] hover:text-[#0B63E5] text-xs font-bold transition cursor-pointer">
                      Choose File
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        onChange={(e) => handleFileValidation(e, setPassportFile, "Passport")}
                        className="hidden"
                      />
                    </label>
                    <span className="text-xs text-slate-500 truncate">
                      {passportFile ? passportFile.name : "No file chosen"}
                    </span>
                    {passportFile && (
                      <button
                        type="button"
                        onClick={() => setPassportFile(null)}
                        className="ml-auto text-xs text-rose-500 hover:text-rose-700 font-bold px-2 cursor-pointer"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                  <p className="mt-2 text-[11px] text-slate-400">Image or PDF &bull; Max 5 MB</p>
                </div>
              </div>
            )}

            {/* STEP 4 */}
            {step === 4 && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 pb-2 border-b border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0B63E5] flex items-center justify-center">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-[#0F2942]">
                      Contact information
                    </h3>
                    <p className="text-xs text-slate-500">
                      Your official Medical Token PDF &amp; center details will be sent here
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-[#0F2942] mb-1.5">
                      Email Address <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 hover:border-blue-300 focus:border-[#0B63E5] focus:ring-3 focus:ring-[#0B63E5]/15 focus:outline-none text-sm font-medium text-[#0F2942]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0F2942] mb-1.5">
                      Mobile / WhatsApp Number <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+923001234567"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 hover:border-blue-300 focus:border-[#0B63E5] focus:ring-3 focus:ring-[#0B63E5]/15 focus:outline-none text-sm font-medium text-[#0F2942]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 5 */}
            {step === 5 && (
              <PaymentStep
                selectedBankId={selectedBankId}
                setSelectedBankId={setSelectedBankId}
                paymentMethod={paymentMethod}
                setPaymentMethod={setPaymentMethod}
                paymentSlip={paymentSlip}
                onSlipChange={(e) => handleFileValidation(e, setPaymentSlip, "Payment slip")}
                termsAccepted={termsAccepted}
                setTermsAccepted={setTermsAccepted}
              />
            )}

            {/* Footer Controls */}
            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between gap-3">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg(null);
                    setStep((prev) => prev - 1);
                  }}
                  className="px-6 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-sm transition cursor-pointer"
                >
                  &larr; Back
                </button>
              ) : (
                <div />
              )}

              {step < 5 ? (
                <button
                  type="button"
                  onClick={validateAndNext}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-linear-to-r from-[#0B63E5] to-[#0052CC] hover:from-[#0954C4] hover:to-[#0043A8] text-white font-bold text-sm shadow-lg shadow-blue-600/25 transition cursor-pointer"
                >
                  <span>Next</span>
                  <span>&rarr;</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmitApplication}
                  className="inline-flex items-center gap-2 px-6 sm:px-8 py-3.5 rounded-xl bg-linear-to-r from-[#0B63E5] to-[#0052CC] hover:from-[#0954C4] hover:to-[#0043A8] text-white font-extrabold text-sm shadow-lg shadow-blue-600/30 transition cursor-pointer"
                >
                  <span className="sm:hidden">Confirm ✓</span>
                  <span className="hidden sm:inline">Submit Application ✓</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}