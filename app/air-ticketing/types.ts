export interface Airport {
  code: string;
  city: string;
  country: string;
  name: string;
}

export interface MultiCityLeg {
  id: string;
  from: Airport | null;
  fromQuery: string;
  to: Airport | null;
  toQuery: string;
  date: string;
}

export interface FlightOffer {
  id: string;
  airline: string;
  airlineCode: string;
  flightNo: string;
  depTime: string;
  arrTime: string;
  duration: string;
  stops: string;
  baggage: string;
  basePriceUSD: number;
}

export type TripType = "one-way" | "round-trip" | "multi-city";
export type CabinClass = "Economy" | "Premium Economy" | "Business" | "First Class";

export const AIRPORTS: Airport[] = [
  { code: "LHE", city: "Lahore", country: "Pakistan", name: "Allama Iqbal International Airport" },
  { code: "KHI", city: "Karachi", country: "Pakistan", name: "Jinnah International Airport" },
  { code: "ISB", city: "Islamabad", country: "Pakistan", name: "Islamabad International Airport" },
  { code: "PEW", city: "Peshawar", country: "Pakistan", name: "Bacha Khan International Airport" },
  { code: "MUX", city: "Multan", country: "Pakistan", name: "Multan International Airport" },
  { code: "SKT", city: "Sialkot", country: "Pakistan", name: "Sialkot International Airport" },
  { code: "DXB", city: "Dubai", country: "UAE", name: "Dubai International Airport" },
  { code: "AUH", city: "Abu Dhabi", country: "UAE", name: "Zayed International Airport" },
  { code: "SHJ", city: "Sharjah", country: "UAE", name: "Sharjah International Airport" },
  { code: "JED", city: "Jeddah", country: "Saudi Arabia", name: "King Abdulaziz International Airport" },
  { code: "RUH", city: "Riyadh", country: "Saudi Arabia", name: "King Khalid International Airport" },
  { code: "MED", city: "Madinah", country: "Saudi Arabia", name: "Prince Mohammad Bin Abdulaziz Airport" },
  { code: "DOH", city: "Doha", country: "Qatar", name: "Hamad International Airport" },
  { code: "IST", city: "Istanbul", country: "Turkey", name: "Istanbul Airport" },
  { code: "LHR", city: "London", country: "United Kingdom", name: "Heathrow Airport" },
  { code: "MAN", city: "Manchester", country: "United Kingdom", name: "Manchester Airport" },
  { code: "KUL", city: "Kuala Lumpur", country: "Malaysia", name: "Kuala Lumpur International Airport" },
  { code: "BKK", city: "Bangkok", country: "Thailand", name: "Suvarnabhumi Airport" },
  { code: "TAS", city: "Tashkent", country: "Uzbekistan", name: "Islam Karimov Tashkent International" },
  { code: "GYD", city: "Baku", country: "Azerbaijan", name: "Heydar Aliyev International Airport" },
  { code: "YYZ", city: "Toronto", country: "Canada", name: "Toronto Pearson International Airport" },
  { code: "JFK", city: "New York", country: "United States", name: "John F. Kennedy International Airport" },
];

export const SAMPLE_CARRIERS: Omit<FlightOffer, "id">[] = [
  {
    airline: "Emirates",
    airlineCode: "EK",
    flightNo: "EK 623",
    depTime: "03:15",
    arrTime: "08:40",
    duration: "5h 25m",
    stops: "Direct",
    baggage: "30 kg + 7 kg Cabin",
    basePriceUSD: 420,
  },
  {
    airline: "Qatar Airways",
    airlineCode: "QR",
    flightNo: "QR 629",
    depTime: "09:50",
    arrTime: "16:15",
    duration: "6h 25m",
    stops: "1 Stop (DOH)",
    baggage: "30 kg + 7 kg Cabin",
    basePriceUSD: 395,
  },
  {
    airline: "Turkish Airlines",
    airlineCode: "TK",
    flightNo: "TK 715",
    depTime: "06:10",
    arrTime: "14:05",
    duration: "7h 55m",
    stops: "1 Stop (IST)",
    baggage: "30 kg + 8 kg Cabin",
    basePriceUSD: 460,
  },
  {
    airline: "PIA (Pakistan International)",
    airlineCode: "PK",
    flightNo: "PK 203",
    depTime: "14:30",
    arrTime: "17:45",
    duration: "3h 15m",
    stops: "Direct",
    baggage: "25 kg + 7 kg Cabin",
    basePriceUSD: 285,
  },
];