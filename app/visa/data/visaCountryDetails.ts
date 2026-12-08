import { VISA_COUNTRIES, VisaCountry } from "./visaCountries";

export interface VisaCountryDetail {
  slug: string;
  servicePrice: string;
  availableVisaTypes: string[];
  overviewParagraphs: string[];
  feeHighlights?: string[];
  servicesIncluded: string[];
  documentsRequired: string[];
  termsAndConditions: string[];
  refundPolicy: string[];
  quickTips: string[];
}

const DEFAULT_QUICK_TIPS = [
  "Start your application early",
  "Prepare all documents in advance",
  "Keep copies of your documents",
  "Contact us for any clarifications",
];

const SCHENGEN_SERVICES = [
  "Visa Consultation",
  "Document Assessment & Review",
  "Schengen Visa Application Assistance",
  "Professional File Preparation",
  "Cover Letter Assistance",
  "Travel Itinerary Guidance",
  "Hotel Reservation Guidance",
  "Travel Insurance Guidance",
  "Appointment Booking Assistance",
  "Complete File Review Before Submission",
];

const SCHENGEN_DOCS = [
  "Original Passport (Minimum 6 Months Validity)",
  "Copies of Previous Passports (If Available)",
  "CNIC Copy (Front & Back)",
  "Family Registration Certificate (FRC)",
  "Marriage Certificate (If Married)",
  "Two Recent White Background Biometric Photographs",
  "Bank Statement (Last 6 Months)",
  "Account Maintenance Certificate",
  "Employment Letter & Leave Approval (For Employees)",
  "Business Registration Documents (For Business Owners)",
  "Travel Insurance Covering Schengen Countries",
  "Flight Reservation",
  "Hotel Booking / Accommodation Proof",
  "Travel Plan / Itinerary",
];

const buildSchengenTerms = (countryName: string, embassyAdj: string) => [
  `${countryName} Visit Visa is issued under the Schengen Visa category.`,
  "A valid Schengen Visa may allow travel to other Schengen member countries during its validity period.",
  `Visa approval, validity, duration of stay, and number of entries are solely determined by the ${embassyAdj} Embassy.`,
  "Embassy and VFS fees are separate and subject to change without prior notice.",
  "Processing time usually ranges from 15 to 30 working days and may vary depending on embassy workload and applicant circumstances.",
  "Submission of complete and genuine documents is mandatory.",
  "Airfare Masters provides consultancy and application support services only and cannot guarantee visa approval.",
  "Additional supporting documents may be requested by the embassy if required.",
  "All documents must be submitted in clear scanned color copies.",
];

const buildSchengenRefunds = (embassyAdj: string) => [
  "All consultancy fees, file preparation charges, appointment booking fees, and embassy/VFS fees are strictly non-refundable once the application process has started.",
  "Embassy and VFS fees are non-refundable in case of visa refusal, delay, withdrawal, or cancellation.",
  `Visa approval is entirely at the discretion of the ${embassyAdj} Embassy and immigration authorities.`,
  "No refund will be provided for incomplete documentation, applicant ineligibility, or visa refusal.",
  "By proceeding with the application, the applicant agrees to these refund terms and conditions.",
];

export const VISA_DETAILS_BY_SLUG: Record<string, VisaCountryDetail> = {
  "united-kingdom": {
    slug: "united-kingdom",
    servicePrice: "35,000",
    availableVisaTypes: [
      "Tourist Visa",
      "Family Visit Visa",
      "Business Visitor Visa",
    ],
    overviewParagraphs: [
      "Explore the United Kingdom with a UK Visit Visa from Pakistan. Whether you're planning a family visit, tourism, business trip, or holiday, Airfare Masters provides professional visa consultancy services to help prepare and submit your application. UK visit visas are available for 6 months, 2 years, 5 years, and 10 years with multiple-entry options, subject to embassy approval.",
    ],
    feeHighlights: [
      "6-Month Visitor Visa: £115 - £135 (Approx. PKR 50,220+)",
      "2-Year Visitor Visa: £432 - £506 (Approx. PKR 188,232+)",
      "5-Year Visitor Visa: £771 - £903 (Approx. PKR 335,916+)",
      "10-Year Visitor Visa: £963 - £1,128 (Approx. PKR 419,000+)",
    ],
    servicesIncluded: [
      "Visa Consultation",
      "Document Assessment & Review",
      "Visa Application Form Filling",
      "Professional File Preparation",
      "Supporting Document Guidance",
      "Appointment Booking Assistance",
      "Application Submission Guidance",
      "Travel Itinerary Support",
      "Pre-Submission Review",
    ],
    documentsRequired: [
      "Valid Passport (Current & Previous if available)",
      "CNIC / National ID Card Copy",
      "Family Registration Certificate (FRC)",
      "Marriage Certificate (If Married)",
      "Recent Passport Size Photograph (White Background)",
      "Bank Statement (Latest 6 Months)",
      "Account Maintenance Certificate",
      "Business Profile (For Business Owners) or Employment Letter (For Employees)",
      "Additional Supporting Documents may be requested depending on individual case.",
    ],
    termsAndConditions: [
      "Visa validity options include 6 Months, 2 Years, 5 Years, and 10 Years with multiple entries.",
      "Visa approval and duration are solely determined by the UK Visas and Immigration (UKVI).",
      "Embassy fees are separate from consultancy charges and are subject to change without prior notice.",
      "Processing time may vary depending on embassy workload and applicant circumstances.",
      "Submission of complete and genuine documents is mandatory.",
      "Airfare Masters provides consultancy and application support services only and cannot guarantee visa approval.",
      "All documents must be provided in clear scanned copies.",
    ],
    refundPolicy: [
      "All consultancy charges, application preparation fees, appointment booking fees, and embassy/visa fees are non-refundable once the application process has started.",
      "Embassy fees are non-refundable regardless of visa approval, refusal, delay, or withdrawal.",
      "Visa issuance is entirely at the discretion of the UK Visa Authorities.",
      "No refund will be provided for incomplete documentation, applicant ineligibility, or application rejection.",
      "By proceeding with the application, the applicant agrees to these refund terms.",
    ],
    quickTips: DEFAULT_QUICK_TIPS,
  },

  austria: {
    slug: "austria",
    servicePrice: "50,000",
    availableVisaTypes: [
      "Tourist Visa",
      "Family Visit Visa",
      "Business Visa",
      "Schengen Short Stay Visa (Type C)",
    ],
    overviewParagraphs: [
      "Discover the beauty of Austria with an Austria Schengen Visit Visa from Pakistan. Whether you are planning a holiday, family visit, business trip, or tourism across Europe, Airfare Masters offers complete visa consultancy and application assistance. Austria is part of the Schengen Zone, allowing travelers to visit multiple Schengen countries with a single visa, subject to visa conditions and approval.",
    ],
    feeHighlights: [
      "Schengen Visa Fee (Adults): €90",
      "Children 6–12 Years: €45",
      "VFS Service Charges Apply Separately.",
    ],
    servicesIncluded: SCHENGEN_SERVICES,
    documentsRequired: SCHENGEN_DOCS,
    termsAndConditions: buildSchengenTerms("Austria", "Austrian"),
    refundPolicy: buildSchengenRefunds("Austrian"),
    quickTips: DEFAULT_QUICK_TIPS,
  },

  ireland: {
    slug: "ireland",
    servicePrice: "35,000",
    availableVisaTypes: [
      "Tourist Visa",
      "Family Visit Visa",
      "Business Visit Visa",
    ],
    overviewParagraphs: [
      "Visit the beautiful Republic of Ireland with a Visit Visa from Pakistan. Whether you are planning a holiday, family visit, business trip, or tourism experience, Airfare Masters provides complete visa consultancy and application support. Our experienced team assists with document preparation, application guidance, and appointment procedures to maximize your chances of a successful visa application.",
    ],
    feeHighlights: [
      "Ireland Short Stay (Single Entry) Visa Fee: €60",
      "Ireland Short Stay (Multiple Entry) Visa Fee: €100",
      "Additional VFS service charges may apply.",
    ],
    servicesIncluded: [
      "Visa Consultation",
      "Document Assessment & Review",
      "Visa Application Form Assistance",
      "Professional File Preparation",
      "Cover Letter Assistance",
      "Travel Itinerary Guidance",
      "Accommodation & Travel Booking Guidance",
      "Appointment Booking Assistance",
      "Pre-Submission File Check",
    ],
    documentsRequired: [
      "Original Passport (Current & Previous Passports if available)",
      "CNIC Copy (Front & Back)",
      "Family Registration Certificate (FRC)",
      "Marriage Certificate (If Married)",
      "Two Recent White Background Passport Size Photographs",
      "Recent Bank Statement (Last 6 Months)",
      "Account Maintenance Certificate",
      "Employment Letter & Leave Approval (For Employees)",
      "Business Registration / Business Profile (For Business Owners)",
      "Proof of Accommodation in Ireland",
      "Tentative Travel Itinerary",
      "Any additional supporting documents required by the Embassy",
    ],
    termsAndConditions: [
      "Ireland Visit Visa is generally issued as a Short Stay (C) Visa.",
      "Visa approval and duration are solely determined by Irish Immigration Authorities.",
      "Processing times may vary depending on embassy workload and individual circumstances.",
      "Submission of complete and genuine documents is mandatory.",
      "Embassy/VFS fees are subject to change without prior notice.",
      "Airfare Masters provides consultancy and application assistance only and cannot guarantee visa approval.",
      "All documents must be provided in clear scanned color copies.",
    ],
    refundPolicy: [
      "All consultancy charges, file preparation fees, appointment booking fees, and embassy/VFS fees are non-refundable once the application process has started.",
      "Embassy and VFS charges remain non-refundable in case of refusal, delay, withdrawal, or rejection.",
      "Visa approval is entirely at the discretion of the Irish Immigration Authorities.",
      "No refund will be applicable due to incomplete documents, ineligibility, or visa refusal.",
      "By submitting the application, the applicant accepts these refund terms and conditions.",
    ],
    quickTips: DEFAULT_QUICK_TIPS,
  },

  belgium: {
    slug: "belgium",
    servicePrice: "50,000",
    availableVisaTypes: [
      "Tourist Visa",
      "Family Visit Visa",
      "Business Visa",
      "Schengen Short Stay Visa (Type C)",
    ],
    overviewParagraphs: [
      "Travel to Belgium with a Belgium Schengen Visit Visa from Pakistan. Whether you are planning a holiday, visiting family and friends, attending a business meeting, or exploring Europe, Airfare Masters provides complete visa consultancy and application support. Belgium is part of the Schengen Area, allowing eligible travelers to visit multiple Schengen countries with a single visa.",
    ],
    feeHighlights: [
      "Schengen Visa Fee (Adults): €90",
      "Children 6–12 Years: €45",
      "VFS Service Charges Apply Separately.",
    ],
    servicesIncluded: SCHENGEN_SERVICES,
    documentsRequired: SCHENGEN_DOCS,
    termsAndConditions: buildSchengenTerms("Belgium", "Belgian"),
    refundPolicy: buildSchengenRefunds("Belgian"),
    quickTips: DEFAULT_QUICK_TIPS,
  },

  "czech-republic": {
    slug: "czech-republic",
    servicePrice: "50,000",
    availableVisaTypes: [
      "Tourist Visa",
      "Family Visit Visa",
      "Business Visa",
      "Schengen Short Stay Visa (Type C)",
    ],
    overviewParagraphs: [
      "Visit the beautiful Czech Republic with a Czech Republic Schengen Visit Visa from Pakistan. Whether you are planning a holiday in Prague, visiting family or friends, attending business meetings, or exploring Europe, Airfare Masters provides complete visa consultancy and application support. As a Schengen member country, the Czech Republic allows eligible travelers to visit multiple Schengen countries with a single visa.",
    ],
    feeHighlights: [
      "Schengen Visa Fee (Adults): €90",
      "Children 6–12 Years: €45",
      "VFS Service Charges Apply Separately.",
    ],
    servicesIncluded: SCHENGEN_SERVICES,
    documentsRequired: SCHENGEN_DOCS,
    termsAndConditions: buildSchengenTerms("Czech Republic", "Czech"),
    refundPolicy: buildSchengenRefunds("Czech"),
    quickTips: DEFAULT_QUICK_TIPS,
  },

  denmark: {
    slug: "denmark",
    servicePrice: "50,000",
    availableVisaTypes: [
      "Tourist Visa",
      "Family Visit Visa",
      "Business Visa",
      "Schengen Short Stay Visa (Type C)",
    ],
    overviewParagraphs: [
      "Visit the Kingdom of Denmark with a Denmark Schengen Visit Visa from Pakistan. Whether you are planning a holiday, visiting family and friends, attending business meetings, or exploring Scandinavia and Europe, Airfare Masters provides complete visa consultancy and application support. Denmark is a member of the Schengen Area, allowing eligible travelers to visit multiple Schengen countries with a single visa.",
    ],
    feeHighlights: [
      "Schengen Visa Fee (Adults): €90",
      "Children 6–12 Years: €45",
      "VFS Service Charges Apply Separately.",
    ],
    servicesIncluded: SCHENGEN_SERVICES,
    documentsRequired: SCHENGEN_DOCS,
    termsAndConditions: buildSchengenTerms("Denmark", "Danish"),
    refundPolicy: buildSchengenRefunds("Danish"),
    quickTips: DEFAULT_QUICK_TIPS,
  },

  estonia: {
    slug: "estonia",
    servicePrice: "50,000",
    availableVisaTypes: [
      "Tourist Visa",
      "Family Visit Visa",
      "Business Visa",
      "Schengen Short Stay Visa (Type C)",
    ],
    overviewParagraphs: [
      "Visit Estonia with an Estonia Schengen Visit Visa from Pakistan. Whether you are planning a vacation, visiting family and friends, attending business meetings, or exploring Northern Europe, Airfare Masters provides complete visa consultancy and application support. Estonia is a member of the Schengen Area, allowing eligible travelers to visit multiple Schengen countries with a single visa.",
    ],
    feeHighlights: [
      "Schengen Visa Fee (Adults): €90",
      "Children 6–12 Years: €45",
      "VFS Service Charges Apply Separately.",
    ],
    servicesIncluded: SCHENGEN_SERVICES,
    documentsRequired: SCHENGEN_DOCS,
    termsAndConditions: buildSchengenTerms("Estonia", "Estonian"),
    refundPolicy: buildSchengenRefunds("Estonian"),
    quickTips: DEFAULT_QUICK_TIPS,
  },

  finland: {
    slug: "finland",
    servicePrice: "50,000",
    availableVisaTypes: [
      "Tourist Visa",
      "Family Visit Visa",
      "Business Visa",
      "Schengen Short Stay Visa (Type C)",
    ],
    overviewParagraphs: [
      "Visit Finland with a Finland Schengen Visit Visa from Pakistan. Whether you are planning a holiday, visiting family and friends, attending business meetings, or exploring the breathtaking landscapes of Northern Europe, Airfare Masters provides professional visa consultancy and complete application support. As a Schengen member country, Finland allows eligible travelers to visit multiple Schengen countries with a single visa.",
    ],
    feeHighlights: [
      "Schengen Visa Fee (Adults): €90",
      "Children 6–12 Years: €45",
      "VFS Service Charges Apply Separately.",
    ],
    servicesIncluded: SCHENGEN_SERVICES,
    documentsRequired: SCHENGEN_DOCS,
    termsAndConditions: buildSchengenTerms("Finland", "Finnish"),
    refundPolicy: buildSchengenRefunds("Finnish"),
    quickTips: DEFAULT_QUICK_TIPS,
  },

  france: {
    slug: "france",
    servicePrice: "50,000",
    availableVisaTypes: [
      "Tourist Visa",
      "Family Visit Visa",
      "Business Visa",
      "Schengen Short Stay Visa (Type C)",
    ],
    overviewParagraphs: [
      "Explore the beauty, culture, and history of France with a France Schengen Visit Visa from Pakistan. Whether you are planning a holiday in Paris, visiting family or friends, attending business meetings, or touring Europe, Airfare Masters provides professional visa consultancy and complete application support. France is a member of the Schengen Area, allowing eligible travelers to visit multiple Schengen countries with a single visa.",
    ],
    feeHighlights: [
      "Schengen Visa Fee (Adults): €90",
      "Children 6–12 Years: €45",
      "VFS Service Charges Apply Separately.",
    ],
    servicesIncluded: SCHENGEN_SERVICES,
    documentsRequired: SCHENGEN_DOCS,
    termsAndConditions: buildSchengenTerms("France", "French"),
    refundPolicy: buildSchengenRefunds("French"),
    quickTips: DEFAULT_QUICK_TIPS,
  },

  germany: {
    slug: "germany",
    servicePrice: "50,000",
    availableVisaTypes: [
      "Tourist Visa",
      "Family Visit Visa",
      "Business Visa",
      "Schengen Short Stay Visa (Type C)",
    ],
    overviewParagraphs: [
      "Visit Germany with a Germany Schengen Visit Visa from Pakistan. Whether you are planning a holiday, visiting family and friends, attending business meetings, participating in exhibitions, or exploring Europe, Airfare Masters provides complete visa consultancy and application support. Germany is one of the most popular destinations in Europe and is a member of the Schengen Area, allowing eligible travelers to visit multiple Schengen countries with a single visa.",
    ],
    feeHighlights: [
      "Schengen Visa Fee (Adults): €90",
      "Children 6–12 Years: €45",
      "VFS Service Charges Apply Separately.",
    ],
    servicesIncluded: SCHENGEN_SERVICES,
    documentsRequired: SCHENGEN_DOCS,
    termsAndConditions: buildSchengenTerms("Germany", "German"),
    refundPolicy: buildSchengenRefunds("German"),
    quickTips: DEFAULT_QUICK_TIPS,
  },

  greece: {
    slug: "greece",
    servicePrice: "50,000",
    availableVisaTypes: [
      "Tourist Visa",
      "Family Visit Visa",
      "Business Visa",
      "Schengen Short Stay Visa (Type C)",
    ],
    overviewParagraphs: [
      "Discover the beauty of Greece with a Greece Schengen Visit Visa from Pakistan. Whether you are planning a holiday to Santorini, Mykonos, Athens, visiting family and friends, attending business meetings, or exploring Europe, Airfare Masters provides professional visa consultancy and complete application support. Greece is a member of the Schengen Area, allowing eligible travelers to visit multiple Schengen countries with a single visa.",
    ],
    feeHighlights: [
      "Schengen Visa Fee (Adults): €90",
      "Children 6–12 Years: €45",
      "VFS Service Charges Apply Separately.",
    ],
    servicesIncluded: SCHENGEN_SERVICES,
    documentsRequired: SCHENGEN_DOCS,
    termsAndConditions: buildSchengenTerms("Greece", "Greek"),
    refundPolicy: buildSchengenRefunds("Greek"),
    quickTips: DEFAULT_QUICK_TIPS,
  },

  hungary: {
    slug: "hungary",
    servicePrice: "50,000",
    availableVisaTypes: [
      "Tourist Visa",
      "Family Visit Visa",
      "Business Visa",
      "Schengen Short Stay Visa (Type C)",
    ],
    overviewParagraphs: [
      "Visit Hungary with a Hungary Schengen Visit Visa from Pakistan. Whether you are planning a holiday in Budapest, visiting family and friends, attending business meetings, or exploring Europe, Airfare Masters provides complete visa consultancy and application support. Hungary is a member of the Schengen Area, allowing eligible travelers to visit multiple Schengen countries with a single visa.",
    ],
    feeHighlights: [
      "Schengen Visa Fee (Adults): €90",
      "Children 6–12 Years: €45",
      "VFS Service Charges Apply Separately.",
    ],
    servicesIncluded: SCHENGEN_SERVICES,
    documentsRequired: SCHENGEN_DOCS,
    termsAndConditions: buildSchengenTerms("Hungary", "Hungarian"),
    refundPolicy: buildSchengenRefunds("Hungarian"),
    quickTips: DEFAULT_QUICK_TIPS,
  },

  italy: {
    slug: "italy",
    servicePrice: "50,000",
    availableVisaTypes: [
      "Tourist Visa",
      "Family Visit Visa",
      "Business Visa",
      "Schengen Short Stay Visa (Type C)",
    ],
    overviewParagraphs: [
      "Experience the rich culture, history, and beauty of Italy with an Italy Schengen Visit Visa from Pakistan. Whether you are planning a holiday in Rome, Venice, Milan, or Florence, visiting family and friends, attending business meetings, or exploring Europe, Airfare Masters provides complete visa consultancy and application support. Italy is a member of the Schengen Area, allowing eligible travelers to visit multiple Schengen countries with a single visa.",
    ],
    feeHighlights: [
      "Schengen Visa Fee (Adults): €90",
      "Children 6–12 Years: €45",
      "VFS Service Charges Apply Separately.",
    ],
    servicesIncluded: SCHENGEN_SERVICES,
    documentsRequired: SCHENGEN_DOCS,
    termsAndConditions: buildSchengenTerms("Italy", "Italian"),
    refundPolicy: buildSchengenRefunds("Italian"),
    quickTips: DEFAULT_QUICK_TIPS,
  },

  lithuania: {
    slug: "lithuania",
    servicePrice: "50,000",
    availableVisaTypes: [
      "Tourist Visa",
      "Family Visit Visa",
      "Business Visa",
      "Schengen Short Stay Visa (Type C)",
    ],
    overviewParagraphs: [
      "Visit Lithuania with a Lithuania Schengen Visit Visa from Pakistan. Whether you are planning a holiday, visiting family and friends, attending business meetings, or exploring the beautiful Baltic region of Europe, Airfare Masters provides complete visa consultancy and application support. Lithuania is a member of the Schengen Area, allowing eligible travelers to visit multiple Schengen countries with a single visa.",
    ],
    feeHighlights: [
      "Schengen Visa Fee (Adults): €90",
      "Children 6–12 Years: €45",
      "VFS Service Charges Apply Separately.",
    ],
    servicesIncluded: SCHENGEN_SERVICES,
    documentsRequired: SCHENGEN_DOCS,
    termsAndConditions: buildSchengenTerms("Lithuania", "Lithuanian"),
    refundPolicy: buildSchengenRefunds("Lithuanian"),
    quickTips: DEFAULT_QUICK_TIPS,
  },

  luxembourg: {
    slug: "luxembourg",
    servicePrice: "50,000",
    availableVisaTypes: [
      "Tourist Visa",
      "Family Visit Visa",
      "Business Visa",
      "Schengen Short Stay Visa (Type C)",
    ],
    overviewParagraphs: [
      "Visit Luxembourg with a Luxembourg Schengen Visit Visa from Pakistan. Whether you are planning a holiday, visiting family and friends, attending business meetings, or exploring the heart of Europe, Airfare Masters provides complete visa consultancy and application support. Luxembourg is a member of the Schengen Area, allowing eligible travelers to visit multiple Schengen countries with a single visa.",
    ],
    feeHighlights: [
      "Schengen Visa Fee (Adults): €90",
      "Children 6–12 Years: €45",
      "VFS Service Charges Apply Separately.",
    ],
    servicesIncluded: SCHENGEN_SERVICES,
    documentsRequired: SCHENGEN_DOCS,
    termsAndConditions: buildSchengenTerms("Luxembourg", "Luxembourg"),
    refundPolicy: buildSchengenRefunds("Luxembourg"),
    quickTips: DEFAULT_QUICK_TIPS,
  },

  netherlands: {
    slug: "netherlands",
    servicePrice: "50,000",
    availableVisaTypes: [
      "Tourist Visa",
      "Family Visit Visa",
      "Business Visa",
      "Schengen Short Stay Visa (Type C)",
    ],
    overviewParagraphs: [
      "Visit the Netherlands with a Netherlands Schengen Visit Visa from Pakistan. Whether you are planning a holiday in Amsterdam, Rotterdam, The Hague, visiting family and friends, attending business meetings, or exploring Europe, Airfare Masters provides complete visa consultancy and application support. The Netherlands is a member of the Schengen Area, allowing eligible travelers to visit multiple Schengen countries with a single visa.",
    ],
    feeHighlights: [
      "Schengen Visa Fee (Adults): €90",
      "Children (6–12 Years): €45",
      "VFS Service Charges Apply Separately.",
    ],
    servicesIncluded: SCHENGEN_SERVICES,
    documentsRequired: SCHENGEN_DOCS,
    termsAndConditions: buildSchengenTerms("Netherlands", "Netherlands"),
    refundPolicy: buildSchengenRefunds("Netherlands"),
    quickTips: DEFAULT_QUICK_TIPS,
  },

  turkey: {
    slug: "turkey",
    servicePrice: "7,000",
    availableVisaTypes: [
      "Tourist Visa",
      "Business Visa",
      "Family Visit Visa",
      "Conference Visa",
      "Multiple Entry Visa",
    ],
    overviewParagraphs: [
      "Pakistani citizens intending to travel to Turkey for tourism, family visits, business meetings, exhibitions, or short-term purposes generally require a visa before travel. Turkey is one of the most popular destinations for tourism and business, offering rich history, culture, and modern attractions. Applicants must provide complete documentation, financial proof, and travel plans. Visa approval is subject to the Turkish Embassy/Consulate and relevant authorities.",
    ],
    feeHighlights: [
      "File Preparation Charges: PKR 7,000",
      "Embassy Fee: PKR 52,000",
      "Total Estimated Cost: PKR 59,000",
    ],
    servicesIncluded: [
      "Visa Consultation",
      "Document Review",
      "File Preparation",
      "Visa Application Form Filling",
      "Cover Letter Preparation",
      "Travel Itinerary Preparation",
      "Flight Reservation Assistance",
      "Hotel Reservation Assistance",
      "Appointment Guidance",
      "Application Submission Support",
      "Visa Follow-Up Assistance",
    ],
    documentsRequired: [
      "Original Passport (Minimum 6 Months Validity)",
      "Old Passports (If Available)",
      "2 Recent Biometric Photographs",
      "Valid CNIC Copy",
      "Family Registration Certificate (FRC)",
      "Bank Statement (Last 6 Months)",
      "Bank Maintenance Certificate",
      "Employment Letter & No Objection Certificate (NOC)",
      "Last 3 Months Salary Slips",
      "Business Registration Documents (For Business Owners)",
      "NTN Certificate & Company Cover Letter (If Applicable)",
      "Hotel Booking Confirmation & Round Trip Flight Reservation",
      "Travel Itinerary & Personal Cover Letter",
      "Proof of Residence & Travel History (If Available)",
      "Travel Insurance & Additional Supporting Documents (If Requested)",
    ],
    termsAndConditions: [
      "Visa approval is solely at the discretion of the Turkish Embassy and relevant authorities.",
      "Submission of complete documents does not guarantee visa approval.",
      "Additional documents may be requested during the processing stage.",
      "Processing times may vary depending on embassy workload and applicant profile.",
      "Applicants must submit genuine and verifiable documents.",
      "Visa fees and service charges are non-refundable after submission.",
      "The embassy may call applicants for an interview if required.",
      "Travel arrangements should be confirmed only after visa approval.",
    ],
    refundPolicy: ["No refund will be provided in case of visa refusal."],
    quickTips: DEFAULT_QUICK_TIPS,
  },

  iran: {
    slug: "iran",
    servicePrice: "30,000",
    availableVisaTypes: ["Entry Visa", "Pilgrim Visa"],
    overviewParagraphs: [
      "Pakistani citizens planning to visit Iran for tourism, family visits, religious travel, business meetings, or short-term visits can apply for an Iran Visit Visa. The process is simple and requires only a few basic documents. Applicants must provide clear copies of their passport, CNIC, and a recent photograph. Visa approval is subject to Iranian immigration authorities.",
    ],
    servicesIncluded: [
      "Visa Consultation",
      "Application Processing",
      "Document Verification",
      "File Preparation",
      "Visa Submission Assistance",
      "Visa Status Updates",
      "Customer Support",
    ],
    documentsRequired: [
      "Passport First Page Copy",
      "Passport Second Page Copy",
      "Recent White Background Picture",
      "CNIC Front Side Copy",
      "CNIC Back Side Copy",
    ],
    termsAndConditions: [
      "Visa approval is subject to the decision of Iranian immigration authorities.",
      "Submission of required documents does not guarantee visa approval.",
      "Additional documents may be requested if required by immigration authorities.",
      "Applicants must provide clear and genuine documents.",
      "Visa charges are non-refundable once processing has started.",
      "Processing times may vary in special circumstances.",
    ],
    refundPolicy: [
      "Visa processing charges are non-refundable after application submission.",
      "No refund will be provided in case of visa refusal.",
      "Cancellation requests before processing starts may be considered after administrative deductions.",
      "Approved refunds will be processed within 7–14 business days.",
    ],
    quickTips: DEFAULT_QUICK_TIPS,
  },

  bahrain: {
    slug: "bahrain",
    servicePrice: "18,000",
    availableVisaTypes: [
      "14 Days Single Entry Visa",
      "30 Days Multiple Entry Visa",
      "90 Days Multiple Entry Visa",
    ],
    overviewParagraphs: [
      "Experience smooth and reliable Bahrain visa processing with Airfare Masters. We offer 14-day, 30-day, and 90-day visit visas for Pakistani travelers — perfect for tourism, family visits, or short business stays.",
    ],
    feeHighlights: [
      "14 Days Single Entry Visa: 18,000 PKR (Short trips & quick visits)",
      "30 Days Multiple Entry Visa (3-Month Validity): 35,000 PKR",
      "90 Days Multiple Entry Visa (1-Year Validity): 70,000 PKR",
      "Processing Time: Standard 3 Working Days (Urgent available on request)",
    ],
    servicesIncluded: [
      "Professional Visa Guidance and Consultancy",
      "Complete File Preparation & Online Visa Apply",
    ],
    documentsRequired: [
      "Valid Passport (first and second page scan)",
      "CNIC (front and back)",
      "Recent Photograph (white background)",
    ],
    termsAndConditions: [
      "Airfare Masters acts as a consultancy and processing partner for Bahrain visit visas. We are not the visa-issuing authority.",
      "Applicants must ensure all documents and details are accurate. Incorrect or incomplete information may cause delays or rejection.",
      "Visa approval is at the discretion of Bahrain Immigration Authorities. Airfare Masters cannot guarantee approval or influence embassy decisions.",
    ],
    refundPolicy: [
      "All visa processing fees are non-refundable once the application is submitted.",
    ],
    quickTips: DEFAULT_QUICK_TIPS,
  },

  dubai: {
    slug: "dubai",
    servicePrice: "26,000",
    availableVisaTypes: [
      "30 Days Tourist Visa",
      "60 Days Tourist Visa",
      "Multiple Entry Tourist Visa",
    ],
    overviewParagraphs: [
      "Plan your Dubai and UAE trip from Pakistan with fast, hassle-free tourist visa processing by Airfare Masters. Whether visiting for holidays, family reunions, shopping festivals, or business meetings, we provide complete online e-Visa submission and tracking.",
    ],
    feeHighlights: [
      "30 Days Single Entry Tourist Visa: PKR 26,000",
      "60 Days Single Entry Tourist Visa: PKR 46,000",
      "Processing Time: 2 to 4 Working Days",
    ],
    servicesIncluded: [
      "Visa Consultation & Eligibility Check",
      "Online UAE Immigration Portal Submission",
      "Document Verification & Review",
      "Status Tracking & E-Visa Delivery on WhatsApp/Email",
    ],
    documentsRequired: [
      "Valid Passport Bio Page Scan (Minimum 6 Months Validity)",
      "CNIC Copy (Front & Back)",
      "Recent Passport Size Photograph (White Background)",
      "Confirmed Return Ticket & Hotel Booking (If Requested)",
    ],
    termsAndConditions: [
      "Visa approval is solely at the discretion of UAE Immigration Authorities (ICP / GDRFA).",
      "Overstaying beyond visa validity incurs daily immigration fines payable by the traveler.",
      "All documents must be clear colored scans.",
    ],
    refundPolicy: [
      "All UAE visa processing fees are non-refundable once submitted to immigration.",
    ],
    quickTips: DEFAULT_QUICK_TIPS,
  },

  "hong-kong": {
    slug: "hong-kong",
    servicePrice: "35,000",
    availableVisaTypes: ["Visit Visa"],
    overviewParagraphs: [
      "Pakistani citizens planning to visit Hong Kong for tourism, family visits, business meetings, exhibitions, or short-term purposes must obtain a Hong Kong Visit Visa before travel. The application is generally processed through the Hong Kong Immigration Department. Applicants are required to provide complete documentation, financial proof, travel history, and purpose of visit. Strong documentation significantly improves the chances of visa approval.",
    ],
    feeHighlights: [
      "Processing Time: 10 to 15 days (Subject to Hong Kong Immigration Department Approval)",
    ],
    servicesIncluded: [
      "Visa Consultation",
      "Document Review & Verification",
      "Complete File Preparation",
      "Cover Letter Drafting",
      "Travel Itinerary Preparation",
      "Flight Reservation Assistance",
      "Hotel Reservation Assistance",
      "Application Form Filling",
      "Submission Guidance",
      "Case Assessment & Visa Support Follow-up",
    ],
    documentsRequired: [
      "Original Passport (Minimum 6 Months Validity) & Old Passports (If Available)",
      "2 Recent Passport Size Photographs",
      "Valid CNIC Copy & Family Registration Certificate (FRC)",
      "Bank Statement (Last 6 Months) & Bank Maintenance Certificate",
      "Employment Letter, NOC From Employer & Last 3 Months Salary Slips (For Employees)",
      "Business Registration Documents, NTN Certificate & Chamber Membership (For Business Owners)",
      "Invitation Letter & Sponsor Documents (If Applicable)",
      "Hotel Booking, Round Trip Flight Reservation & Detailed Travel Itinerary",
      "Cover Letter Explaining Purpose of Visit, Proof of Residence & Travel History",
    ],
    termsAndConditions: [
      "Visa approval is solely at the discretion of the Hong Kong Immigration Department.",
      "Submission of complete documents does not guarantee visa approval.",
      "Additional documents may be requested at any stage of processing.",
      "Processing times may vary depending on the applicant's profile and immigration review.",
      "All documents must be genuine and verifiable.",
      "Applicants may be asked to provide further information or attend an interview if required.",
      "Travel bookings should not be finalized until visa approval is received.",
      "File preparation charges are non-refundable once processing has started.",
    ],
    refundPolicy: ["No refund will be provided in case of visa refusal."],
    quickTips: DEFAULT_QUICK_TIPS,
  },

  "south-korea": {
    slug: "south-korea",
    servicePrice: "35,000",
    availableVisaTypes: ["Tourist Visa"],
    overviewParagraphs: [
      "Pakistani citizens planning to visit South Korea for tourism, business meetings, family visits, exhibitions, conferences, or short-term travel purposes are required to obtain a visa before entering South Korea. Applicants must submit complete supporting documents including financial proof, travel plans, accommodation details, and purpose of travel. A strong travel history and proper documentation can significantly improve visa approval chances.",
    ],
    servicesIncluded: [
      "Visa Consultation",
      "Document Assessment",
      "Complete File Preparation",
      "Application Form Filling",
      "Cover Letter Preparation",
      "Travel Itinerary Preparation",
      "Flight Reservation Assistance",
      "Hotel Reservation Assistance",
      "Document Review & Verification",
      "Submission Guidance & Visa Follow-Up Support",
    ],
    documentsRequired: [
      "Original Passport (Minimum 6 Months Validity) & Old Passports (If Available)",
      "2 Recent Passport Size Photographs",
      "Valid CNIC Copy & Family Registration Certificate (FRC)",
      "Bank Statement (Last 6 Months) & Bank Maintenance Certificate",
      "Employment Letter, No Objection Certificate (NOC) & Last 3 Months Salary Slips",
      "Business Registration Documents, NTN Certificate & Company Covering Letter (For Business Owners)",
      "Invitation Letter (For Business/Family Visit)",
      "Hotel Booking Confirmation, Round Trip Flight Reservation & Travel Itinerary",
      "Personal Cover Letter, Proof of Residence & Travel History (If Available)",
    ],
    termsAndConditions: [
      "Visa approval is solely at the discretion of the South Korea Embassy.",
      "Submission of complete documents does not guarantee visa approval.",
      "Additional documents may be requested during the assessment process.",
      "Processing times may vary depending on embassy workload and applicant profile.",
      "All documents submitted must be genuine and verifiable.",
      "Applicants may be required to attend an interview if requested by the embassy.",
      "Visa fees and service charges are non-refundable after submission.",
      "Travel arrangements should not be finalized until visa approval is received.",
      "File preparation charges are non-refundable once file preparation has commenced.",
    ],
    refundPolicy: ["No refund will be provided in case of visa refusal."],
    quickTips: DEFAULT_QUICK_TIPS,
  },

  china: {
    slug: "china",
    servicePrice: "35,000",
    availableVisaTypes: ["Tourist Visa"],
    overviewParagraphs: [
      "Pakistani citizens planning to visit China for tourism, business, trade, family visits, studies, or work purposes must obtain a visa before traveling. China offers multiple visa categories based on the purpose of travel. Applicants are required to submit supporting documents, financial proof, travel plans, and other relevant records. Visa approval is subject to the decision of the Chinese Embassy or Consulate.",
    ],
    servicesIncluded: [
      "Visa Consultation",
      "Document Checking",
      "Application Form Filling",
      "Appointment Booking Assistance",
      "Travel Itinerary Guidance",
      "Cover Letter Preparation",
      "Hotel Reservation Assistance",
      "Flight Reservation Assistance",
      "Document Review & Application Submission Guidance",
      "Visa Status Support",
    ],
    documentsRequired: [
      "Original Passport (Minimum 6 Months Validity)",
      "Recent Passport Size Photographs & CNIC Copy",
      "China Visa Application Form",
      "Bank Statement (Last 6 Months) & Bank Maintenance Certificate",
      "Employment Letter, NOC from Employer & Salary Slips (Last 3 Months)",
      "Business Registration Documents & NTN Certificate (For Business Owners)",
      "Invitation Letter (If Applicable)",
      "Hotel Booking, Flight Reservation & Travel Itinerary",
      "Cover Letter, Family Registration Certificate (If Required) & Previous Passports",
    ],
    termsAndConditions: [
      "Visa approval is subject to the decision of the Chinese Embassy.",
      "Submission of complete documents does not guarantee visa approval.",
      "Additional documents may be requested by the embassy at any stage.",
      "Processing times may vary depending on embassy workload and security checks.",
      "Applicants are responsible for providing genuine and accurate documents.",
      "Visa fees and service charges are non-refundable after submission.",
      "Applicants should not purchase non-refundable tickets before visa approval.",
      "The embassy may request an interview if required.",
    ],
    refundPolicy: [
      "All visa processing fees and service charges are non-refundable after application submission.",
      "No refund will be issued in case of visa refusal.",
    ],
    quickTips: DEFAULT_QUICK_TIPS,
  },

  cambodia: {
    slug: "cambodia",
    servicePrice: "18,000",
    availableVisaTypes: ["Cambodia Tourist e-Visa Single Entry"],
    overviewParagraphs: [
      "Planning to visit Cambodia? Airfare Masters provides professional assistance for obtaining a Cambodia eVisa for Pakistani passport holders. Whether you're traveling for tourism, sightseeing, family visits, or leisure, our experienced visa consultants make the application process simple and hassle-free.",
      "Cambodia is famous for its rich cultural heritage, stunning temples, beautiful landscapes, and world-renowned attractions such as Angkor Wat. Our team assists applicants with document preparation, application review, and submission guidance to maximize the chances of a smooth visa process.",
    ],
    feeHighlights: [
      "Processing Time: 7 to 10 Working Days",
      "Visa Fee: PKR 18,000",
    ],
    servicesIncluded: [
      "Visa Consultation & Guidance",
      "Online Visa Application Assistance",
      "Document Verification",
      "Application Submission Support",
      "Status Tracking Assistance",
      "Travel Guidance & Customer Support Throughout the Process",
    ],
    documentsRequired: [
      "Scanned Copy of Valid Passport first page & second page",
      "Clear CNIC Copy front & back",
      "Recent Passport Size Photograph with White Background",
    ],
    termsAndConditions: [
      "Standard processing time is approximately 7 to 10 working days.",
      "Visa approval or rejection remains the sole decision of the Cambodian immigration authorities.",
      "Submission of complete documents does not guarantee visa issuance.",
      "Additional documents may be requested by the authorities if required.",
      "Visa fees and service charges are non-refundable once the application has been submitted.",
      "Passport must be valid for at least six months from the intended travel date.",
      "Airfare Masters acts as a visa consultant and application facilitator only and is not responsible for visa decisions made by the relevant authorities.",
    ],
    refundPolicy: [
      "All visa processing fees are non-refundable once the application is submitted.",
    ],
    quickTips: DEFAULT_QUICK_TIPS,
  },

  indonesia: {
    slug: "indonesia",
    servicePrice: "35,000",
    availableVisaTypes: ["Visit Visa", "Business Visa Single Entry"],
    overviewParagraphs: [
      "Are you ready to explore Indonesia, a land of breathtaking volcanoes, golden beaches, and vibrant traditions? With Airfare Masters by your side, your journey begins with a hassle-free Indonesia visit visa from Pakistan.",
      "Whether you dream of Bali's serene shores, Jakarta's cosmopolitan vibe, or Sumatra's lush jungles, Airfare Masters ensures smooth processing, expert guidance, and reliable support for Pakistani travelers. We make your travel simple, fast, and stress-free – connecting you with the world!",
    ],
    servicesIncluded: [
      "Professional Visa Consultancy & File Preparation",
      "Document Assessment & Accuracy Review",
      "Online Immigration Submission Assistance",
      "Travel Itinerary & Accommodation Guidance",
      "Dedicated Status Tracking & Support",
    ],
    documentsRequired: [
      "Original passport with at least 6 months validity",
      "Completed visa application form",
      "Two recent passport-sized photographs",
      "Bank statement for the last 3–6 months",
      "Flight itinerary (return/onward) & Hotel booking or accommodation proof",
      "Letter of invitation (for business/social visas) & Cover letter explaining purpose of visit",
      "CNIC copy and B-Form (if traveling with children)",
      "Travel insurance (recommended) & Police character certificate (may be requested)",
    ],
    termsAndConditions: [
      "Airfare Masters acts as a consultancy and processing partner for Indonesia visit visas. We are not the visa-issuing authority.",
      "Applicants must ensure all documents and personal details are accurate. Incorrect or incomplete information may cause delays or rejection.",
      "Visa approval is at the discretion of Indonesia Immigration Authorities. Airfare Masters cannot guarantee approval or influence embassy decisions.",
      "The visa is valid for 30 days. Overstaying or misuse may result in fines or penalties by Indonesia authorities.",
      "Applicants must comply with Indonesia's immigration laws and respect local regulations during their stay.",
    ],
    refundPolicy: [
      "All visa processing fees are non-refundable once the application is submitted.",
    ],
    quickTips: DEFAULT_QUICK_TIPS,
  },

  malaysia: {
    slug: "malaysia",
    servicePrice: "14,000",
    availableVisaTypes: ["Visit Visa"],
    overviewParagraphs: [
      "Airfare Masters offers fast and reliable 30-day Malaysia visit visas for Pakistani travelers. Whether you need urgent approval or standard processing, we ensure a smooth experience.",
    ],
    feeHighlights: [
      "30 Days Visit Visa: 14,000 PKR (Normal Processing with all documents)",
      "Urgent Processing: Same-Day Approval (Additional fee applies)",
      "Normal Processing Time: 7–10 Working Days",
    ],
    servicesIncluded: [
      "Visa Application Processing – Submission of your documents to Malaysia immigration",
      "Consultancy & Guidance – Step-by-step support on preparing documents correctly",
      "Document Verification – Checking passport, CNIC, photo, and bank statement for accuracy",
      "Urgent Processing Option – Same-day approval available for urgent cases",
      "Normal Processing Option – Standard approval within 7–10 working days",
      "Status Updates & Customer Support – Regular updates before and after visa issuance",
    ],
    documentsRequired: [
      "Valid Passport (first and second page)",
      "CNIC (front and back)",
      "Recent Photograph (white background)",
      "6-Month Bank Statement (mandatory for Malaysia visa)",
    ],
    termsAndConditions: [
      "Airfare Masters acts as a consultancy and processing partner for Malaysia visit visas. We are not the visa-issuing authority.",
      "Applicants must ensure all documents and details are accurate. Incorrect or incomplete information may cause delays or rejection.",
      "Visa approval is at the discretion of Malaysia Immigration Authorities. Airfare Masters cannot guarantee approval or influence embassy decisions.",
    ],
    refundPolicy: [
      "All visa processing fees are non-refundable once the application is submitted.",
    ],
    quickTips: DEFAULT_QUICK_TIPS,
  },

  singapore: {
    slug: "singapore",
    servicePrice: "25,000",
    availableVisaTypes: ["Singapore Visit Visa"],
    overviewParagraphs: [
      "Discover the beauty of Singapore with professional visa assistance from Airfare Masters. Whether you're planning a family vacation, sightseeing trip, business visit, or short holiday, our expert team provides complete support for your Singapore Visit Visa application.",
      "Singapore is renowned for its modern skyline, world-class attractions, clean environment, vibrant culture, and excellent shopping experiences. Our visa specialists guide you through the application process, verify your documents, and ensure a smooth and hassle-free experience.",
    ],
    servicesIncluded: [
      "Professional Visa Consultation",
      "Document Review & Verification",
      "Visa Application Assistance",
      "Complete File Preparation",
      "Application Submission Guidance",
      "Travel Consultation & Status Update Support",
      "Customer Support Throughout the Process",
    ],
    documentsRequired: [
      "CNIC (National Identity Card) - Colored Scanned Copy",
      "Original Passport & All Previous Passports (if available)",
      "One Recent Colored Photograph (35mm x 45mm) with White Background",
      "FRC (Family Registration Certificate) issued by NADRA",
    ],
    termsAndConditions: [
      "Visa approval or rejection is solely at the discretion of the Singapore Immigration Authorities.",
      "Submission of complete documents does not guarantee visa approval.",
      "Additional supporting documents may be requested by the authorities when required.",
      "Visa fees and service charges are non-refundable once the application process has started.",
      "Passport must be valid for at least six months beyond the intended travel date.",
      "Processing time may vary depending on the applicant's profile and immigration requirements.",
      "All submitted documents must be genuine and accurate.",
      "Airfare Masters provides visa consultancy and application assistance services only and is not responsible for the final visa decision.",
    ],
    refundPolicy: [
      "All visa processing fees are non-refundable once the application is submitted.",
    ],
    quickTips: DEFAULT_QUICK_TIPS,
  },

  thailand: {
    slug: "thailand",
    servicePrice: "20,000",
    availableVisaTypes: ["Thailand Tourist Visa"],
    overviewParagraphs: [
      "Experience the beauty of Thailand with professional visa assistance from Airfare Masters. Whether you're planning a holiday, family trip, honeymoon, business visit, or leisure travel, our expert visa consultants provide complete guidance throughout the Thailand visa application process.",
      "Thailand is one of Asia's most popular travel destinations, famous for its beautiful beaches, vibrant cities, rich culture, shopping centers, and world-class tourist attractions. Our team assists Pakistani travelers with document preparation, application review, and submission support to ensure a smooth and hassle-free visa experience.",
    ],
    servicesIncluded: [
      "Visa Consultation & Guidance",
      "Document Review & Verification",
      "Visa Application Assistance",
      "Travel Plan Review",
      "Application Submission Support",
      "Status Update Assistance",
      "Dedicated Customer Support & Travel Consultation",
    ],
    documentsRequired: [
      "Original Passport (Minimum 6 Months Validity)",
      "Copy of CNIC & Recent Passport Size Photograph with White Background",
      "Bank Statement (Last 6 Months) & Bank Maintenance Certificate",
      "Employment Letter / Business Documents (If Applicable)",
      "Hotel Reservation & Return Air Ticket Reservation",
      "FRC (Family Registration Certificate) from NADRA",
      "Proof of Financial Means & Any Additional Documents Required by the Embassy",
    ],
    termsAndConditions: [
      "Visa approval or rejection is solely at the discretion of the Royal Thai Embassy or relevant immigration authorities.",
      "Submission of complete documents does not guarantee visa approval.",
      "Additional documents may be requested by the embassy at any stage of processing.",
      "Processing times may vary depending on embassy requirements and individual applicant circumstances.",
      "All applicants must provide genuine and accurate documentation.",
      "Passport validity must be at least six months from the intended travel date.",
      "Airfare Masters provides visa consultation and application assistance services only and is not responsible for embassy decisions.",
    ],
    refundPolicy: [
      "All visa processing fees are non-refundable once the application is submitted.",
    ],
    quickTips: DEFAULT_QUICK_TIPS,
  },

  japan: {
    slug: "japan",
    servicePrice: "35,000",
    availableVisaTypes: ["Japan Visit Visa"],
    overviewParagraphs: [
      "Dreaming of visiting Japan? Airfare Masters provides professional Japan Visit Visa Services for Pakistani passport holders. Whether you are planning a holiday, family visit, business trip, cultural tour, or sightseeing journey, our experienced visa consultants assist you throughout the complete application process.",
      "Japan is one of the world's most fascinating destinations, known for its advanced technology, rich cultural heritage, beautiful landscapes, cherry blossom season, historic temples, and vibrant cities like Tokyo, Osaka, and Kyoto.",
    ],
    feeHighlights: [
      "File Preparation: 3 Working Days",
      "Embassy Appointment Booking: Approximately 15 Days",
      "Embassy Processing Time: Approximately 7 Working Days After Submission",
    ],
    servicesIncluded: [
      "Professional Visa Consultation",
      "Complete File Preparation & Document Review & Verification",
      "Visa Application Form Filling",
      "Embassy Appointment Booking",
      "Application Submission Guidance",
      "Travel Itinerary Assistance",
      "Customer Support & Visa Status Follow-Up Support",
    ],
    documentsRequired: [
      "Original Passport (Minimum 6 Months Validity) & All Previous Passports (if available)",
      "Colored Copy of CNIC & Two Recent Passport Size Photographs with White Background",
      "Family Registration Certificate (FRC) from NADRA",
      "Personal Bank Statement (Last 6 Months), Bank Maintenance Certificate & Proof of Regular Income",
      "For Employees: Employment Letter, Salary Slips (if available) & Leave Approval Letter",
      "For Business Owners: Business Registration Documents, Chamber Membership, NTN Certificate & Business Bank Statement",
      "Tentative Round-Trip Flight Reservation, Hotel Booking Reservation & Detailed Travel Itinerary",
    ],
    termsAndConditions: [
      "Visa approval or rejection is solely at the discretion of the Embassy of Japan.",
      "Submission of complete documents does not guarantee visa approval.",
      "Additional documents may be requested by the embassy at any stage of the application process.",
      "Processing timelines may vary depending on embassy workload and applicant profile.",
      "Applicants must provide genuine and accurate information.",
      "Passport must remain valid for at least six months from the intended travel date.",
      "Airfare Masters provides consultancy, documentation, and appointment assistance services only and is not responsible for the final visa decision.",
    ],
    refundPolicy: [
      "All visa processing and documentation fees are non-refundable once the file preparation process has started or the application has been submitted to the embassy.",
    ],
    quickTips: DEFAULT_QUICK_TIPS,
  },

  philippines: {
    slug: "philippines",
    servicePrice: "45,000",
    availableVisaTypes: ["Tourist Visa (9A Temporary Visitor Visa)"],
    overviewParagraphs: [
      "Pakistani passport holders require a visa before traveling to the Philippines. The Philippines Tourist Visa (9A Temporary Visitor Visa) allows travelers to visit the country for tourism, family visits, and short business meetings. Applicants must submit the required documents, financial proof, travel itinerary, and accommodation details.",
      "The Philippines is known for its beautiful islands, beaches, natural attractions, and vibrant culture, making it a popular destination for Pakistani travelers.",
    ],
    servicesIncluded: [
      "Visa Consultation & Document Verification",
      "Visa Application Assistance",
      "Travel Itinerary Guidance",
      "Embassy Appointment Assistance",
      "Cover Letter Preparation",
      "Hotel & Flight Reservation Assistance",
      "Application Submission Guidance & Status Follow-up Support",
    ],
    documentsRequired: [
      "Original Passport (minimum 6 months validity)",
      "Two Recent Passport Size Photographs (White Background)",
      "Completed Philippines Visa Application Form & CNIC Copy",
      "Bank Statement (Last 6 Months) & Bank Maintenance Certificate",
      "Employment Letter / NOC & Salary Slips (Last 3 Months) - For Employees",
      "Business Registration Documents - For Business Owners",
      "Hotel Booking Confirmation, Round Trip Flight Reservation & Travel Itinerary",
      "Cover Letter Explaining Purpose of Visit & Family Registration Certificate (If Required)",
      "Invitation Letter and Host Documents (If Visiting Family/Friends) & Previous Passports",
    ],
    termsAndConditions: [
      "Visa approval is subject to the decision of the Philippines Embassy and Immigration Authorities.",
      "Submission of complete documents does not guarantee visa approval.",
      "Processing time may vary depending on security clearances and embassy requirements.",
      "Applicants may be requested to provide additional documents if required.",
      "Visa fees and service charges are non-refundable once the application has been submitted.",
      "Applicants must ensure all information and documents provided are accurate and genuine.",
      "The embassy reserves the right to interview applicants.",
      "Passport must remain valid for at least 6 months from the planned travel date.",
    ],
    refundPolicy: [
      "All visa consultancy, processing, embassy, and service fees are non-refundable after application submission.",
      "No refund will be provided in case of visa refusal by the embassy.",
      "Refund requests made before application processing begins may be considered after deducting administrative charges.",
    ],
    quickTips: DEFAULT_QUICK_TIPS,
  },

  vietnam: {
    slug: "vietnam",
    servicePrice: "35,000",
    availableVisaTypes: ["Vietnam Tourist Visa"],
    overviewParagraphs: [
      "Planning a trip to Vietnam? Airfare Masters provides professional assistance for obtaining a Vietnam Visit Visa for Pakistani passport holders. Whether you're traveling for tourism, family visits, business meetings, or leisure purposes, our experienced visa consultants help ensure a smooth and hassle-free application process.",
      "Vietnam is known for its breathtaking landscapes, vibrant cities, rich cultural heritage, beautiful beaches, and delicious cuisine. From the bustling streets of Ho Chi Minh City to the scenic beauty of Ha Long Bay, Vietnam offers unforgettable travel experiences for every visitor.",
    ],
    servicesIncluded: [
      "Professional Visa Consultation",
      "Complete Document Review",
      "Visa Application Assistance",
      "File Preparation & Verification",
      "Application Submission Support",
      "Travel Guidance & Status Update Assistance",
      "Dedicated Customer Support",
    ],
    documentsRequired: [
      "Original Passport (Minimum 6 Months Validity)",
      "Colored Copy of CNIC & Recent Passport Size Photograph with White Background",
      "Bank Statement (Last 6 Months) & Bank Maintenance Certificate",
      "Employer Letter / Business Proof (if applicable)",
      "Hotel Booking Reservation & Return Air Ticket Reservation",
      "FRC (Family Registration Certificate) from NADRA",
      "Proof of Sufficient Funds & Any Additional Documents Required by Vietnam Immigration Authorities",
    ],
    termsAndConditions: [
      "Visa approval or rejection is solely at the discretion of the Vietnam Immigration Authorities.",
      "Submission of complete documents does not guarantee visa approval.",
      "Additional supporting documents may be requested during processing.",
      "Processing times may vary depending on immigration requirements and individual applicant circumstances.",
      "All applicants must provide genuine and accurate documents.",
      "Passport must be valid for at least six months from the intended date of travel.",
      "Airfare Masters provides visa consultancy and application assistance services only and is not responsible for the final visa decision.",
    ],
    refundPolicy: [
      "All visa processing fees are non-refundable once the application is submitted.",
    ],
    quickTips: DEFAULT_QUICK_TIPS,
  },

  uzbekistan: {
    slug: "uzbekistan",
    servicePrice: "60,000",
    availableVisaTypes: [
      "Tourist Visa (30 Days Sticker Visa)",
      "Tourist Visa (90 Days Sticker Visa)",
    ],
    overviewParagraphs: [
      "Explore the rich history, stunning architecture, and vibrant culture of Uzbekistan with professional visa assistance from Airfare Masters. We provide complete support for obtaining 30-Day and 90-Day Uzbekistan Sticker Visas for Pakistani passport holders.",
      "Our experienced visa consultants guide you through every step of the application process, ensuring your documents are properly prepared and submitted. Whether you are traveling for tourism, family visits, or business purposes, we help make your visa application process simple, smooth, and hassle-free.",
    ],
    feeHighlights: [
      "Tourist Visa (30 Days Sticker Visa): PKR 60,000",
      "Tourist Visa (90 Days Sticker Visa): PKR 150,000",
    ],
    servicesIncluded: [
      "Visa Consultation & Guidance",
      "Document Review & Verification",
      "Visa Application Preparation",
      "Appointment Assistance (if required)",
      "Application Submission Support",
      "Status Updates & Customer Support",
      "Travel Consultation",
    ],
    documentsRequired: [
      "CNIC (National Identity Card) - Colored Scanned Copy",
      "Original Passport & All Previous Passports (if available)",
      "Three Recent Colored Photographs (35mm x 45mm) with White Background",
      "FRC (Family Registration Certificate) issued by NADRA",
    ],
    termsAndConditions: [
      "Visa approval or rejection is solely at the discretion of the Embassy of Uzbekistan.",
      "Submission of complete documents does not guarantee visa approval.",
      "Processing times may vary depending on embassy requirements and individual cases.",
      "Applicants may be requested to provide additional documents if required by the embassy.",
      "Visa fees and service charges are non-refundable once the application process has begun.",
      "Applicants must ensure that all submitted information and documents are genuine and accurate.",
      "Passport validity should be at least six months from the date of travel.",
      "Airfare Masters provides consultancy and processing assistance only and is not responsible for embassy decisions.",
    ],
    refundPolicy: [
      "All visa processing fees are non-refundable once the application is submitted.",
    ],
    quickTips: DEFAULT_QUICK_TIPS,
  },

  azerbaijan: {
    slug: "azerbaijan",
    servicePrice: "14,000",
    availableVisaTypes: ["30 Days Tourist & Business Visit Visa"],
    overviewParagraphs: [
      "From Pakistan, Airfare Masters offers 30-day tourist and business visas for Azerbaijan with fast and reliable processing.",
    ],
    feeHighlights: [
      "Urgent Processing (Approx. 3 Hours): PKR 25,000",
      "Normal Processing (Approx. 3 Days): PKR 14,000",
    ],
    servicesIncluded: ["File Preparation & Online Visa Processing"],
    documentsRequired: [
      "Valid Passport (first page scan)",
      "Recent Picture (white background)",
      "CNIC (front & back copy)",
    ],
    termsAndConditions: [
      "Airfare Masters facilitates Azerbaijan 30-day tourist and business visas for applicants from Pakistan. We act as a consultancy and processing partner, not as the issuing authority.",
      "Processing times (Urgent ~3 hours, Normal ~3 days) are subject to embassy/consulate workload and may vary.",
      "Applicants are responsible for ensuring all documents and personal details are accurate. Airfare Masters will not be liable for delays or rejections caused by incorrect or incomplete information.",
      "Visa approval is solely at the discretion of Azerbaijan's immigration authorities. Airfare Masters cannot guarantee approval.",
      "The visa is valid for 30 days and must be used within the stipulated period. Overstaying or misuse may result in penalties by Azerbaijan authorities.",
    ],
    refundPolicy: [
      "All visa processing fees are non-refundable once the application is submitted.",
    ],
    quickTips: DEFAULT_QUICK_TIPS,
  },

  "united-states": {
    slug: "united-states",
    servicePrice: "70,000",
    availableVisaTypes: [
      "B1 Business Visa",
      "B2 Tourist Visa",
      "B1/B2 Visit Visa",
    ],
    overviewParagraphs: [
      "Pakistani citizens planning to visit the United States for tourism, family visits, business meetings, conferences, or medical treatment are required to obtain a US Visa before travel. The most common category is the B1/B2 Visit Visa.",
      "Our service includes complete DS-160 online visa application form filling, profile creation, fee guidance, appointment scheduling, and file preparation. Visa approval is entirely based on the applicant's interview performance and the decision of the US Consular Officer. Applicants must personally visit the US Embassy or Consulate for biometric verification and visa interview.",
    ],
    feeHighlights: [
      "File Preparation & DS-160 Completion: Up to 7 Working Days",
      "Interview Appointment Availability: Approximately 6 Months (Subject to Embassy Availability)",
      "Post-Interview Embassy Processing: 15 to 20 Working Days (Subject to Administrative Processing)",
    ],
    servicesIncluded: [
      "DS-160 Online Form Filling & Profile Creation",
      "MRV Fee Payment Guidance",
      "Visa Consultation & Complete File Preparation",
      "Document Review & Cover Letter Assistance",
      "Travel Plan Guidance",
      "Appointment Booking",
      "Interview Preparation Guidance & Application Support",
    ],
    documentsRequired: [
      "Original Passport & Old Passports (If Available)",
      "Valid CNIC Copy & Family Registration Certificate (FRC)",
      "Recent Photograph (As Per US Visa Specifications)",
      "Bank Statement (Last 6 Months) & Bank Maintenance Certificate",
      "Employment Letter, NOC from Employer & Salary Slips (Last 3 Months)",
      "Business Documents & NTN Certificate (For Business Owners)",
      "Property Documents, Travel History & Invitation Letter (If Applicable)",
      "Supporting Documents According To Applicant Profile",
    ],
    termsAndConditions: [
      "Visa approval is solely based on the interview conducted by the US Embassy or Consulate.",
      "Submission of documents and appointment booking does not guarantee visa approval.",
      "Applicants must personally attend the interview at the US Embassy or Consulate. The final decision rests with the Consular Officer.",
      "Additional documents may be requested during the visa process.",
      "Appointment availability depends on the US Embassy schedule.",
      "Applicants are responsible for providing accurate and genuine information.",
      "Service charges are non-refundable once the DS-160 form has been submitted or appointment has been booked.",
    ],
    refundPolicy: [
      "The service charge of PKR 70,000 is non-refundable once the DS-160 form has been completed or appointment has been booked.",
      "US Visa Fee is non-refundable as per US Government policy.",
      "No refund will be issued in case of visa refusal.",
      "Cancellation requests before processing may be considered after administrative deductions.",
    ],
    quickTips: DEFAULT_QUICK_TIPS,
  },

  canada: {
    slug: "canada",
    servicePrice: "35,000",
    availableVisaTypes: [
      "Visit Visa (V1 Category)",
      "Tourist Visa",
      "Family Visit Visa",
      "Business Visitor Visa",
    ],
    overviewParagraphs: [
      "Pakistani citizens wishing to travel to Canada for tourism, family visits, business visits, or short-term purposes can apply for a Canada Temporary Resident Visa (TRV). The Canada Visit Visa (V1 Category) generally allows multiple entries and may be issued up to the validity of the applicant's passport, subject to the decision of Immigration, Refugees and Citizenship Canada (IRCC).",
      "Applicants are required to provide scanned copies of all required documents. Biometrics may be required as per Canadian immigration regulations.",
    ],
    feeHighlights: [
      "Consultancy Fee (Single Applicant): PKR 35,000",
      "Consultancy Fee (Family Application): PKR 100,000",
      "Embassy Fee: 185 CAD / 100 CAD (Paid Directly by Applicant)",
    ],
    servicesIncluded: [
      "Visa Consultation & Document Assessment",
      "File Preparation",
      "Online Application Submission Assistance",
      "Cover Letter Guidance & Travel Plan Guidance",
      "Document Review",
      "Application Support & Visa Follow-up Assistance",
    ],
    documentsRequired: [
      "Passport & CNIC / ID Card",
      "Family Registration Certificate (FRC) & Marriage Certificate (If Married)",
      "White Background Passport Size Photograph",
      "Bank Statement & Bank Maintenance Certificate",
      "Business Profile (For Business Owners) or Job Profile / Employment Documents (For Employees)",
    ],
    termsAndConditions: [
      "Visa approval is solely at the discretion of Canadian immigration authorities.",
      "Submission of complete documents does not guarantee visa approval.",
      "Additional documents may be requested during the application process.",
      "Applicants may be required to provide biometrics as per immigration requirements.",
      "Consultancy fees are non-refundable once the application process has started.",
      "Embassy fees are paid directly by the applicant and are non-refundable.",
      "All information and documents provided must be genuine and accurate.",
    ],
    refundPolicy: [
      "Consultancy fees are non-refundable after file preparation has started.",
      "No refund will be provided in case of visa refusal.",
      "Embassy and biometric fees are non-refundable.",
      "Any approved refund request will be subject to administrative deductions.",
    ],
    quickTips: DEFAULT_QUICK_TIPS,
  },
};

export function getVisaCountryBySlug(slug: string): {
  country: VisaCountry;
  detail: VisaCountryDetail;
} | null {
  const country = VISA_COUNTRIES.find((c) => c.slug === slug);
  if (!country) return null;

  const detail = VISA_DETAILS_BY_SLUG[slug] || {
    slug: country.slug,
    servicePrice: country.servicePrice,
    availableVisaTypes: [country.visaType],
    overviewParagraphs: [
      `Apply for your ${country.name} Visa from Pakistan with complete consultancy and document preparation support from Airfare Masters.`,
    ],
    servicesIncluded: [
      "Visa Consultation",
      "Document Assessment & Review",
      "File Preparation & Submission Support",
    ],
    documentsRequired: [
      "Valid Passport (Minimum 6 Months Validity)",
      "CNIC Copy (Front & Back)",
      "Recent White Background Photographs",
      "Bank Statement (Last 6 Months)",
    ],
    termsAndConditions: [
      "Visa approval is solely at the discretion of the respective embassy or immigration authority.",
    ],
    refundPolicy: [
      "All consultancy and visa processing fees are non-refundable once submitted.",
    ],
    quickTips: DEFAULT_QUICK_TIPS,
  };

  return { country, detail };
}