export const APPLICANT_COUNTRIES = ["Pakistan"];

export const MEDICAL_CITIES = [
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

export const GCC_COUNTRIES = [
  { name: "Bahrain", flag: "🇧🇭" },
  { name: "Kuwait", flag: "🇰🇼" },
  { name: "Oman", flag: "🇴🇲" },
  { name: "Qatar", flag: "🇶🇦" },
  { name: "Saudi Arabia", flag: "🇸🇦" },
  { name: "UAE", flag: "🇦🇪" },
  { name: "Yemen", flag: "🇾🇪" },
];

export const NATIONALITIES = [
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

export const GENDERS = ["Male", "Female"];
export const MARITAL_STATUSES = ["Single", "Married", "Divorced", "Widowed"];
export const VISA_TYPES = ["Work Visa", "Family Visa"];

export const POSITIONS = [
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

export const PAYMENT_METHODS = [
  "Bank Transfer",
  "JazzCash",
  "Easypaisa",
  "Cash Deposit",
  "Other",
];

export interface BankAccount {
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

export const BANK_ACCOUNTS: BankAccount[] = [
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

export interface SubmittedApplication {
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

export const FORM_STEPS = [
  { id: 1, title: "Location & Destination" },
  { id: 2, title: "Candidate Information" },
  { id: 3, title: "Passport & Visa" },
  { id: 4, title: "Contact Information" },
  { id: 5, title: "Payment Information" },
];