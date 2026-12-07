"use client";

import React, { useState, useRef, useEffect } from "react";

const APPLICANT_COUNTRIES = ["Pakistan"];

const MEDICAL_CITIES = [
  "Bahawalpur",
  "Chakdara",
  "Faisalabad",
  "Gujranwala",
  "Gwadar",
  "Islamabad",
  "Karachi",
  "Khuzdar",
  "Lahore",
  "Multan",
  "Panjgur",
  "Peshawar",
  "Quetta",
  "Rawalpindi",
  "Sahiwal",
  "Sialkot",
  "Turbat",
];

const GCC_COUNTRIES = [
  { name: "Bahrain", flag: "🇧🇭" },
  { name: "Kuwait", flag: "🇰🇼" },
  { name: "Oman", flag: "🇴🇲" },
  { name: "Qatar", flag: "🇶🇦" },
  { name: "Saudi Arabia", flag: "🇸🇦" },
  { name: "UAE", flag: "🇦🇪" },
  { name: "Yemen", flag: "🇾🇪" },
];

const NATIONALITIES = [
  "Pakistani",
  "Bangladeshi",
  "Egyptian",
  "Ethiopian",
  "Indian",
  "Indonesian",
  "Nepalese",
  "Philippine",
  "Sri Lankan",
  "Sudanese",
  "Yemeni",
  "Other",
];

const GENDERS = ["Male", "Female"];
const MARITAL_STATUSES = ["Single", "Married", "Divorced", "Widowed"];
const VISA_TYPES = ["Work Visa", "Family Visa"];

const POSITIONS = [
  "Accountant",
  "Carpenter",
  "Cleaner",
  "Construction Worker",
  "Driver",
  "Electrician",
  "Engineer",
  "Helper",
  "Labourer",
  "Mechanic",
  "Nurse",
  "Plumber",
  "Salesperson",
  "Security Guard",
  "Technician",
  "Other",
];

const PAYMENT_METHODS = [
  "Bank Transfer",
  "JazzCash",
  "Easypaisa",
  "Cash Deposit",
  "Other",
];

interface BankAccount {
  id: "bah" | "ubl";
  bankName: string;
  shortCode: string;
  accentColor: string;
  accountName: string;
  accountNo: string;
  branchCode?: string;
  iban: string;
  qrImage: string;
}

const BANK_ACCOUNTS: BankAccount[] = [
  {
    id: "bah",
    bankName: "Bank AL Habib",
    shortCode: "BAH",
    accentColor: "#006837",
    accountName: "AIRFARE MASTERS",
    accountNo: "02540981022070014",
    iban: "PK82BAHL0254098102207001",
    qrImage: "/BAH-bank.JPG",
  },
  {
    id: "ubl",
    bankName: "United Bank Limited (UBL)",
    shortCode: "UBL",
    accentColor: "#005EB8",
    accountName: "Airfare Masters",
    accountNo: "1192250087734",
    branchCode: "1192",
    iban: "PK92UNIL0109000250087734",
    qrImage: "/UBL-bank.JPG",
  },
];

interface SubmittedApplication {
  referenceNumber: string;
  fullName: string;
  medicalCity: string;
  countryTo: string;
  visaType: string;
  positionApplied: string;
  cnic: string;
  bankName: string;
  paymentMethod: string;
  phone: string;
}

interface CustomSelectProps {
  label: string;
  required?: boolean;
  placeholder: string;
  value: string;
  options: { label: string; value: string; badge?: string }[];
  onChange: (val: string) => void;
  gridCols?: 1 | 2;
}

function StylishSelect({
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

      {/* Full height dropdown without scrollbar */}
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

interface MedicalTokenFormProps {
  preselectedCity?: string;
  preselectedCountry?: string;
}

const STEPS = [
  { id: 1, title: "Location & Destination" },
  { id: 2, title: "Candidate Information" },
  { id: 3, title: "Passport & Visa" },
  { id: 4, title: "Contact Information" },
  { id: 5, title: "Payment Information" },
];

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

  // Step 5: Payment Information
  const [selectedBankId, setSelectedBankId] = useState<"bah" | "ubl">("bah");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [paymentSlip, setPaymentSlip] = useState<File | null>(null);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Submitted Applications History (Latest first)
  const [applications, setApplications] = useState<SubmittedApplication[]>([]);
  const [showAllApplications, setShowAllApplications] = useState(false);

  const sectionTopRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (preselectedCity) setMedicalCity(preselectedCity);
  }, [preselectedCity]);

  useEffect(() => {
    if (preselectedCountry) setCountryTo(preselectedCountry);
  }, [preselectedCountry]);

  const activeBank =
    BANK_ACCOUNTS.find((b) => b.id === selectedBankId) || BANK_ACCOUNTS[0];

  const handleCopy = (label: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedField(label);
    window.setTimeout(() => setCopiedField(null), 1800);
  };

  const handlePassportFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg("Passport file size must be under 5 MB.");
      return;
    }
    setPassportFile(file);
  };

  const handleSlipFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg("Payment slip file size must be under 5 MB.");
      return;
    }
    setPaymentSlip(file);
  };

  const validateAndNext = () => {
    setErrorMsg(null);

    if (step === 1) {
      if (!applicantCountry) {
        setErrorMsg("Please select Applicant Country.");
        return;
      }
      if (!medicalCity) {
        setErrorMsg("Please select your Medical City.");
        return;
      }
      if (!countryTo) {
        setErrorMsg("Please select the Country Travelling To.");
        return;
      }
      setStep(2);
      return;
    }

    if (step === 2) {
      if (!fullName.trim()) {
        setErrorMsg("Please enter Full Name as per Passport.");
        return;
      }
      if (!dob) {
        setErrorMsg("Please select your Date of Birth.");
        return;
      }
      if (!nationality) {
        setErrorMsg("Please select your Nationality.");
        return;
      }
      if (!gender) {
        setErrorMsg("Please select Gender.");
        return;
      }
      if (!maritalStatus) {
        setErrorMsg("Please select Marital Status.");
        return;
      }
      if (!cnic.trim()) {
        setErrorMsg("Please enter your National CNIC / ID Number.");
        return;
      }
      if (!visaType) {
        setErrorMsg("Please select Visa Type.");
        return;
      }
      if (!positionApplied) {
        setErrorMsg("Please select Position Applied For.");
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
      if (!email.trim() || !email.includes("@")) {
        setErrorMsg("Please enter a valid Email Address.");
        return;
      }
      if (!phone.trim() || phone.trim().length < 8) {
        setErrorMsg("Please enter a valid Mobile / WhatsApp Number.");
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

    const randomHex = Math.random().toString(16).substring(2, 8).toUpperCase();
    const ref = `MT-261205-${randomHex}`;

    const newApp: SubmittedApplication = {
      referenceNumber: ref,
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

    // Add newest application at the top
    setApplications((prev) => [newApp, ...prev]);
    setShowAllApplications(false);

    // Reset candidate-specific fields so the client can immediately submit another person's form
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

  const latestApplication = applications[0] || null;
  const previousApplications = applications.slice(1);

  return (
    <section
      ref={sectionTopRef}
      id="medical-token-form"
      className="w-full bg-linear-to-b from-white via-[#F0F7FF] to-[#E6F1FF]/60 py-14 sm:py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16"
    >
      <div className="max-w-5xl mx-auto">
        {/* Submitted Applications Banner Area (Shows ONLY latest by default + toggle for more) */}
        {latestApplication && (
          <div className="mb-8 space-y-3">
            {/* Latest Application Banner */}
            <div className="px-5 py-4 rounded-2xl bg-[#E8F8EE] border border-emerald-300 text-emerald-900 text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-extrabold">Application received.</span>
                  <span>
                    Your reference number is{" "}
                    <span className="font-mono font-black text-emerald-800">
                      {latestApplication.referenceNumber}
                    </span>
                    . Please keep it for future communication.
                  </span>
                </div>
                <div className="mt-1 text-xs text-emerald-800/80 font-medium">
                  Candidate: <strong>{latestApplication.fullName}</strong> &bull;{" "}
                  {latestApplication.medicalCity} &rarr; {latestApplication.countryTo}
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(latestApplication)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#22c55e] hover:bg-[#16a34a] text-white font-bold text-xs shrink-0 transition shadow-xs"
              >
                <span>Send on WhatsApp</span>
                <span>&rarr;</span>
              </a>
            </div>

            {/* Toggle Button to View Earlier Applications (Appears when > 1 applications exist) */}
            {previousApplications.length > 0 && (
              <div className="flex flex-col items-start space-y-2.5">
                <button
                  type="button"
                  onClick={() => setShowAllApplications((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-blue-50 border border-blue-200 text-[#0B63E5] text-xs font-extrabold shadow-xs transition cursor-pointer"
                >
                  <span>
                    {showAllApplications
                      ? `Hide Previous Applications (${previousApplications.length})`
                      : `View Previous Applications (${previousApplications.length})`}
                  </span>
                  <svg
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      showAllApplications ? "rotate-180" : ""
                    }`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                {/* Expanded Earlier Applications List (Same Banner Style) */}
                {showAllApplications && (
                  <div className="w-full space-y-2.5 pt-1">
                    {previousApplications.map((app) => (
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
                            Candidate: <strong>{app.fullName}</strong> &bull; {app.medicalCity}{" "}
                            &rarr; {app.countryTo}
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
        )}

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

        {/* Main Card Container */}
        <div className="bg-white rounded-3xl shadow-[0_20px_60px_rgba(11,99,229,0.12)] border border-blue-100 overflow-visible">
          {/* Top 5-Step Progress Stepper */}
          <div className="bg-linear-to-r from-[#F8FBFF] to-[#EEF5FF] px-4 sm:px-8 py-5 border-b border-blue-100 rounded-t-3xl">
            <div className="grid grid-cols-5 gap-2 sm:gap-4">
              {STEPS.map((s) => {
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

          {/* Form Body */}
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

            {/* =====================================================
                STEP 1: LOCATION & DESTINATION
            ===================================================== */}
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
                    options={MEDICAL_CITIES.map((city) => ({
                      label: city,
                      value: city,
                    }))}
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

            {/* =====================================================
                STEP 2: CANDIDATE INFORMATION
            ===================================================== */}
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

                {/* Row 1 */}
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

                {/* Row 2 */}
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

                {/* Row 3 */}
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

            {/* =====================================================
                STEP 3: PASSPORT & VISA
            ===================================================== */}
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

                <div className="rounded-2xl border border-slate-200 p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-[#0F2942] mb-4">
                    <svg className="w-4 h-4 text-[#0B63E5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="17 8 12 3 7 8" />
                      <line x1="12" x2="12" y1="3" y2="15" />
                    </svg>
                    <span>Upload passport</span>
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
                          onChange={handlePassportFileChange}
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

                    <p className="mt-2 text-[11px] text-slate-400">
                      Image or PDF &bull; Max 5 MB
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* =====================================================
                STEP 4: CONTACT INFORMATION
            ===================================================== */}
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

            {/* =====================================================
                STEP 5: PAYMENT INFORMATION & SUBMIT
            ===================================================== */}
            {step === 5 && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 pb-2 border-b border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0B63E5] flex items-center justify-center">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="14" x="2" y="5" rx="2" />
                      <line x1="2" x2="22" y1="10" y2="10" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-[#0F2942]">
                      Payment information
                    </h3>
                    <p className="text-xs text-slate-500">
                      Complete the fee payment and attach your deposit receipt
                    </p>
                  </div>
                </div>

                {/* Medical Token Fee Box */}
                <div className="rounded-2xl bg-linear-to-r from-[#F4F9FF] to-[#EBF4FF] border border-blue-200/80 p-4 sm:p-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-full bg-[#0B63E5] text-white flex items-center justify-center shrink-0 shadow-sm">
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                        <rect width="20" height="12" x="2" y="6" rx="2" />
                        <circle cx="12" cy="12" r="2" />
                        <path d="M6 12h.01M18 12h.01" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-sm sm:text-base font-extrabold text-[#0F2942]">
                        Medical Token Fee
                      </div>
                      <div className="text-xs text-slate-500">
                        Pay the full amount through either account below and attach the receipt.
                      </div>
                    </div>
                  </div>
                  <div className="text-lg sm:text-2xl font-black text-[#0B63E5] shrink-0">
                    PKR 4,000
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600">
                  Scan a payment QR or transfer to one of the Airfare Masters bank accounts below.
                </p>

                {/* Bank Switcher */}
                <div className="rounded-2xl bg-[#F8FBFF] border border-blue-100 p-4">
                  <div className="text-xs font-extrabold text-[#0F2942] mb-2">
                    Choose bank for payment
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {BANK_ACCOUNTS.map((bank) => {
                      const active = bank.id === selectedBankId;
                      return (
                        <button
                          key={bank.id}
                          type="button"
                          onClick={() => setSelectedBankId(bank.id)}
                          className={`px-4 py-3 rounded-xl border text-left text-sm font-bold flex items-center justify-between transition cursor-pointer ${
                            active
                              ? "bg-[#0B63E5] text-white border-[#0B63E5] shadow-sm"
                              : "bg-white text-[#0F2942] border-slate-200 hover:border-blue-300"
                          }`}
                        >
                          <span>{bank.bankName}</span>
                          {active && <span className="text-xs">✓</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Selected Bank Account Details + Public Folder QR Image */}
                <div className="rounded-2xl border border-blue-100 bg-white p-5 sm:p-6 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  {/* Account Details */}
                  <div className="lg:col-span-8 space-y-3">
                    <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                      <div
                        className="w-11 h-11 rounded-xl text-white font-black text-xs flex items-center justify-center shrink-0"
                        style={{ backgroundColor: activeBank.accentColor }}
                      >
                        {activeBank.shortCode}
                      </div>
                      <div>
                        <div className="font-extrabold text-[#0F2942] text-base">
                          {activeBank.bankName}
                        </div>
                        <div className="text-xs font-bold text-[#0B63E5]">
                          Transfer PKR 4,000
                        </div>
                      </div>
                    </div>

                    {/* Account Name */}
                    <div className="flex items-center justify-between py-1.5 border-b border-slate-100 text-xs sm:text-sm">
                      <span className="text-slate-400 font-medium w-28 shrink-0">
                        Account Name
                      </span>
                      <span className="font-mono font-bold text-[#0F2942] flex-1">
                        {activeBank.accountName}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy("name", activeBank.accountName)}
                        className="text-xs font-bold text-[#0B63E5] hover:underline ml-2 cursor-pointer"
                      >
                        {copiedField === "name" ? "Copied" : "Copy"}
                      </button>
                    </div>

                    {/* Account No */}
                    <div className="flex items-center justify-between py-1.5 border-b border-slate-100 text-xs sm:text-sm">
                      <span className="text-slate-400 font-medium w-28 shrink-0">
                        Account No.
                      </span>
                      <span className="font-mono font-bold text-[#0F2942] flex-1">
                        {activeBank.accountNo}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy("acc", activeBank.accountNo)}
                        className="text-xs font-bold text-[#0B63E5] hover:underline ml-2 cursor-pointer"
                      >
                        {copiedField === "acc" ? "Copied" : "Copy"}
                      </button>
                    </div>

                    {/* Branch Code (UBL) */}
                    {activeBank.branchCode && (
                      <div className="flex items-center justify-between py-1.5 border-b border-slate-100 text-xs sm:text-sm">
                        <span className="text-slate-400 font-medium w-28 shrink-0">
                          Branch Code
                        </span>
                        <span className="font-mono font-bold text-[#0F2942] flex-1">
                          {activeBank.branchCode}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy("branch", activeBank.branchCode!)}
                          className="text-xs font-bold text-[#0B63E5] hover:underline ml-2 cursor-pointer"
                        >
                          {copiedField === "branch" ? "Copied" : "Copy"}
                        </button>
                      </div>
                    )}

                    {/* IBAN */}
                    <div className="flex items-center justify-between py-1.5 text-xs sm:text-sm">
                      <span className="text-slate-400 font-medium w-28 shrink-0">IBAN</span>
                      <span className="font-mono font-bold text-[#0F2942] flex-1 break-all">
                        {activeBank.iban}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy("iban", activeBank.iban)}
                        className="text-xs font-bold text-[#0B63E5] hover:underline ml-2 shrink-0 cursor-pointer"
                      >
                        {copiedField === "iban" ? "Copied" : "Copy"}
                      </button>
                    </div>
                  </div>

                  {/* QR Code Card from /public/BAH-bank.JPG or /public/UBL-bank.JPG */}
                  <div className="lg:col-span-4 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-[#FAFBFD] p-4">
                    <img
                      src={activeBank.qrImage}
                      alt={`${activeBank.bankName} Payment QR`}
                      className="w-36 h-36 object-contain rounded-xl bg-white p-1.5 border border-slate-100"
                    />
                    <span className="mt-2.5 text-[11px] font-semibold text-slate-500 text-center">
                      Scan with your banking app to pay
                    </span>
                  </div>
                </div>

                {/* Amber Warning Banner */}
                <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs text-amber-900 flex items-center gap-2.5">
                  <span className="text-amber-600 font-bold">⚠</span>
                  <span>
                    Before confirming payment, verify that the recipient name is{" "}
                    <strong>Airfare Masters</strong>. Keep the receipt and attach it below.
                  </span>
                </div>

                {/* Payment Method & Slip Upload */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
                  <StylishSelect
                    label="Payment Method"
                    required
                    placeholder="Select payment method"
                    value={paymentMethod}
                    onChange={setPaymentMethod}
                    options={PAYMENT_METHODS.map((pm) => ({ label: pm, value: pm }))}
                  />

                  <div className="rounded-xl border border-dashed border-slate-300 bg-[#FAFBFD] p-4">
                    <label className="block text-xs font-bold text-[#0F2942] mb-2">
                      Payment Slip Attachment <span className="text-rose-500">*</span>
                    </label>
                    <div className="flex items-center gap-3 border border-slate-200 bg-white rounded-xl p-2">
                      <label className="px-3.5 py-1.5 rounded-lg bg-slate-100 hover:bg-blue-50 text-[#0F2942] hover:text-[#0B63E5] text-xs font-bold transition cursor-pointer shrink-0">
                        Choose File
                        <input
                          type="file"
                          accept="image/*,.pdf"
                          onChange={handleSlipFileChange}
                          className="hidden"
                        />
                      </label>
                      <span className="text-xs text-slate-500 truncate">
                        {paymentSlip ? paymentSlip.name : "No file chosen"}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11px] text-slate-400">
                      Upload a clear payment screenshot or PDF up to 5 MB.
                    </p>
                  </div>
                </div>

                {/* Terms & Conditions Checkbox */}
                <label className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 bg-[#FAFBFD] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={termsAccepted}
                    onChange={(e) => setTermsAccepted(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded border-slate-300 text-[#0B63E5] focus:ring-[#0B63E5]"
                  />
                  <span className="text-xs font-semibold text-[#0F2942]">
                    <span className="text-[#0B63E5] font-bold">Terms &amp; Conditions:</span> I
                    confirm that all information is complete, accurate, and matches the attached
                    passport.
                  </span>
                </label>
              </div>
            )}

            {/* Navigation Footer Buttons */}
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