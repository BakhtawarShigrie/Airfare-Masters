export type VisaRegion =
  | "Europe"
  | "America & Canada"
  | "Central Asia"
  | "East & Southeast Asia"
  | "Middle East";

export interface VisaCountry {
  id: string;
  name: string;
  shortName: string;
  region: VisaRegion;
  isoCode: string;
  flagEmoji: string;
  imageUrl?: string;
  featuredInHero?: boolean;
  processingTime: string;
  visaType: string;
  keywords: string[];
}

export const VISA_HERO_BG =
  "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796657115/Dreamy_Global_Passport_Journey.png";

export const VISA_REGIONS: VisaRegion[] = [
  "Europe",
  "America & Canada",
  "Central Asia",
  "East & Southeast Asia",
  "Middle East",
];

export const VISA_COUNTRIES: VisaCountry[] = [
  // ================= HERO FEATURED 23 COUNTRIES =================
  {
    id: "usa",
    name: "United States of America (USA)",
    shortName: "USA",
    region: "America & Canada",
    isoCode: "us",
    flagEmoji: "🇺🇸",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796658199/US-visa.jpg",
    featuredInHero: true,
    processingTime: "Appointment Based",
    visaType: "B1/B2 Visit Visa",
    keywords: [
      "usa",
      "us",
      "united states",
      "america",
      "new york",
      "washington",
      "los angeles",
      "chicago",
      "houston",
      "texas",
      "california",
    ],
  },
  {
    id: "uk",
    name: "United Kingdom (UK)",
    shortName: "UK",
    region: "Europe",
    isoCode: "gb",
    flagEmoji: "🇬🇧",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796658198/UK-visa.jpg",
    featuredInHero: true,
    processingTime: "15–20 Working Days",
    visaType: "Standard Visitor Visa",
    keywords: [
      "uk",
      "united kingdom",
      "britain",
      "great britain",
      "england",
      "london",
      "manchester",
      "birmingham",
      "scotland",
      "edinburgh",
    ],
  },
  {
    id: "canada",
    name: "Canada",
    shortName: "Canada",
    region: "America & Canada",
    isoCode: "ca",
    flagEmoji: "🇨🇦",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796658200/canada-visa.jpg",
    featuredInHero: true,
    processingTime: "20–30 Working Days",
    visaType: "Temporary Resident Visa",
    keywords: [
      "canada",
      "toronto",
      "vancouver",
      "ottawa",
      "montreal",
      "calgary",
      "ontario",
    ],
  },
  {
    id: "dubai",
    name: "DUBAI",
    shortName: "Dubai (UAE)",
    region: "Middle East",
    isoCode: "ae",
    flagEmoji: "🇦🇪",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796657583/Dubai-visa.jpg",
    featuredInHero: true,
    processingTime: "2–4 Working Days",
    visaType: "30 / 60 Days Tourist Visa",
    keywords: [
      "dubai",
      "uae",
      "united arab emirates",
      "abu dhabi",
      "sharjah",
      "ajman",
      "emirates",
    ],
  },
  {
    id: "turkey",
    name: "Turkey",
    shortName: "Turkey",
    region: "Middle East",
    isoCode: "tr",
    flagEmoji: "🇹🇷",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796658198/Turkey-visa.jpg",
    featuredInHero: true,
    processingTime: "5–10 Working Days",
    visaType: "Sticker / E-Visa",
    keywords: [
      "turkey",
      "turkiye",
      "istanbul",
      "ankara",
      "antalya",
      "cappadocia",
      "izmir",
    ],
  },
  {
    id: "thailand",
    name: "Thailand",
    shortName: "Thailand",
    region: "East & Southeast Asia",
    isoCode: "th",
    flagEmoji: "🇹🇭",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796658198/Thailand-visa.jpg",
    featuredInHero: true,
    processingTime: "4–7 Working Days",
    visaType: "Tourist E-Visa",
    keywords: [
      "thailand",
      "bangkok",
      "phuket",
      "pattaya",
      "krabi",
      "chiang mai",
    ],
  },
  {
    id: "malaysia",
    name: "Malaysia",
    shortName: "Malaysia",
    region: "East & Southeast Asia",
    isoCode: "my",
    flagEmoji: "🇲🇾",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796657588/Malaysia-visa.jpg",
    featuredInHero: true,
    processingTime: "3–5 Working Days",
    visaType: "E-Visa",
    keywords: [
      "malaysia",
      "kuala lumpur",
      "kl",
      "penang",
      "langkawi",
      "johor",
    ],
  },
  {
    id: "singapore",
    name: "Singapore",
    shortName: "Singapore",
    region: "East & Southeast Asia",
    isoCode: "sg",
    flagEmoji: "🇸🇬",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796657588/Singapure-visa.jpg",
    featuredInHero: true,
    processingTime: "4–6 Working Days",
    visaType: "Tourist E-Visa",
    keywords: ["singapore", "singapure", "marina bay", "sentosa", "changi"],
  },
  {
    id: "japan",
    name: "Japan",
    shortName: "Japan",
    region: "East & Southeast Asia",
    isoCode: "jp",
    flagEmoji: "🇯🇵",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796657588/Japan-visa.jpg",
    featuredInHero: true,
    processingTime: "7–12 Working Days",
    visaType: "Short-Term Visit Visa",
    keywords: ["japan", "tokyo", "osaka", "kyoto", "nagoya", "hiroshima"],
  },
  {
    id: "south-korea",
    name: "South Korea",
    shortName: "South Korea",
    region: "East & Southeast Asia",
    isoCode: "kr",
    flagEmoji: "🇰🇷",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796657648/South-Korea-visa.jpg",
    featuredInHero: true,
    processingTime: "10–15 Working Days",
    visaType: "C-3 Tourist / Business Visa",
    keywords: ["south korea", "korea", "seoul", "busan", "incheon", "jeju"],
  },
  {
    id: "china",
    name: "China",
    shortName: "China",
    region: "East & Southeast Asia",
    isoCode: "cn",
    flagEmoji: "🇨🇳",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796657583/China-visa.jpg",
    featuredInHero: true,
    processingTime: "5–8 Working Days",
    visaType: "L Tourist / M Business Visa",
    keywords: [
      "china",
      "beijing",
      "shanghai",
      "guangzhou",
      "shenzhen",
      "yiwu",
      "canton",
    ],
  },
  {
    id: "indonesia",
    name: "Indonesia",
    shortName: "Indonesia",
    region: "East & Southeast Asia",
    isoCode: "id",
    flagEmoji: "🇮🇩",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796657584/Indonesia-visa.jpg",
    featuredInHero: true,
    processingTime: "3–5 Working Days",
    visaType: "E-VOA / Visit Visa",
    keywords: ["indonesia", "bali", "jakarta", "denpasar", "bandung"],
  },
  {
    id: "vietnam",
    name: "Vietnam",
    shortName: "Vietnam",
    region: "East & Southeast Asia",
    isoCode: "vn",
    flagEmoji: "🇻🇳",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796658198/Vietnam-visa.jpg",
    featuredInHero: true,
    processingTime: "4–6 Working Days",
    visaType: "E-Visa",
    keywords: [
      "vietnam",
      "hanoi",
      "ho chi minh",
      "saigon",
      "da nang",
      "ha long",
    ],
  },
  {
    id: "hong-kong",
    name: "Hong Kong",
    shortName: "Hong Kong",
    region: "East & Southeast Asia",
    isoCode: "hk",
    flagEmoji: "🇭🇰",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796659215/Hong-kong-visa.webp",
    featuredInHero: true,
    processingTime: "7–14 Working Days",
    visaType: "Visit / Entry Permit",
    keywords: ["hong kong", "hongkong", "kowloon", "victoria"],
  },
  {
    id: "cambodia",
    name: "Cambodia",
    shortName: "Cambodia",
    region: "East & Southeast Asia",
    isoCode: "kh",
    flagEmoji: "🇰🇭",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796659380/combodia-visa.webp",
    featuredInHero: true,
    processingTime: "3–4 Working Days",
    visaType: "Tourist E-Visa",
    keywords: ["cambodia", "combodia", "phnom penh", "siem reap", "angkor"],
  },
  {
    id: "philippines",
    name: "Philippines",
    shortName: "Philippines",
    region: "East & Southeast Asia",
    isoCode: "ph",
    flagEmoji: "🇵🇭",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796659557/Philippines-visa.webp",
    featuredInHero: true,
    processingTime: "7–10 Working Days",
    visaType: "9A Tourist Visa",
    keywords: ["philippines", "philippine", "manila", "cebu", "boracay"],
  },
  {
    id: "uzbekistan",
    name: "Uzbekistan",
    shortName: "Uzbekistan",
    region: "Central Asia",
    isoCode: "uz",
    flagEmoji: "🇺🇿",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796658801/Uzbekistan-visa.jpg",
    featuredInHero: true,
    processingTime: "3–5 Working Days",
    visaType: "Official E-Visa",
    keywords: ["uzbekistan", "tashkent", "samarkand", "bukhara", "khiva"],
  },
  {
    id: "azerbaijan",
    name: "Azerbaijan",
    shortName: "Azerbaijan",
    region: "Central Asia",
    isoCode: "az",
    flagEmoji: "🇦🇿",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796659054/Azerbaijan-visa.jpg",
    featuredInHero: true,
    processingTime: "3 Working Days",
    visaType: "ASAN E-Visa",
    keywords: ["azerbaijan", "baku", "gabala", "shahdag"],
  },
  {
    id: "france",
    name: "France",
    shortName: "France",
    region: "Europe",
    isoCode: "fr",
    flagEmoji: "🇫🇷",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796657584/France-visa.jpg",
    featuredInHero: true,
    processingTime: "15 Working Days",
    visaType: "Schengen Visit Visa",
    keywords: ["france", "paris", "lyon", "nice", "marseille", "schengen"],
  },
  {
    id: "germany",
    name: "Germany",
    shortName: "Germany",
    region: "Europe",
    isoCode: "de",
    flagEmoji: "🇩🇪",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796657584/Germany-visa.jpg",
    featuredInHero: true,
    processingTime: "15 Working Days",
    visaType: "Schengen Visit Visa",
    keywords: [
      "germany",
      "berlin",
      "munich",
      "frankfurt",
      "hamburg",
      "schengen",
    ],
  },
  {
    id: "italy",
    name: "Italy",
    shortName: "Italy",
    region: "Europe",
    isoCode: "it",
    flagEmoji: "🇮🇹",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796657584/Italy-visa.jpg",
    featuredInHero: true,
    processingTime: "15 Working Days",
    visaType: "Schengen Visit Visa",
    keywords: ["italy", "rome", "milan", "venice", "florence", "schengen"],
  },
  {
    id: "greece",
    name: "Greece",
    shortName: "Greece",
    region: "Europe",
    isoCode: "gr",
    flagEmoji: "🇬🇷",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796657584/Greece-visa.jpg",
    featuredInHero: true,
    processingTime: "15 Working Days",
    visaType: "Schengen Visit Visa",
    keywords: ["greece", "athens", "santorini", "mykonos", "schengen"],
  },
  {
    id: "austria",
    name: "Austria",
    shortName: "Austria",
    region: "Europe",
    isoCode: "at",
    flagEmoji: "🇦🇹",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796658570/Austria-visa.webp",
    featuredInHero: true,
    processingTime: "15 Working Days",
    visaType: "Schengen Visit Visa",
    keywords: ["austria", "vienna", "salzburg", "innsbruck", "schengen"],
  },

  // ================= ADDITIONAL EUROPE COUNTRIES =================
  {
    id: "ireland",
    name: "Ireland",
    shortName: "Ireland",
    region: "Europe",
    isoCode: "ie",
    flagEmoji: "🇮🇪",
    processingTime: "15–20 Working Days",
    visaType: "Short Stay 'C' Visa",
    keywords: ["ireland", "dublin", "cork", "galway"],
  },
  {
    id: "belgium",
    name: "Belgium",
    shortName: "Belgium",
    region: "Europe",
    isoCode: "be",
    flagEmoji: "🇧🇪",
    processingTime: "15 Working Days",
    visaType: "Schengen Visit Visa",
    keywords: ["belgium", "brussels", "antwerp", "bruges", "schengen"],
  },
  {
    id: "czech-republic",
    name: "Czech Republic",
    shortName: "Czech Republic",
    region: "Europe",
    isoCode: "cz",
    flagEmoji: "🇨🇿",
    processingTime: "15 Working Days",
    visaType: "Schengen Visit Visa",
    keywords: ["czech republic", "czechia", "prague", "brno", "schengen"],
  },
  {
    id: "denmark",
    name: "Denmark",
    shortName: "Denmark",
    region: "Europe",
    isoCode: "dk",
    flagEmoji: "🇩🇰",
    processingTime: "15 Working Days",
    visaType: "Schengen Visit Visa",
    keywords: ["denmark", "copenhagen", "aarhus", "schengen"],
  },
  {
    id: "estonia",
    name: "Estonia",
    shortName: "Estonia",
    region: "Europe",
    isoCode: "ee",
    flagEmoji: "🇪🇪",
    processingTime: "15 Working Days",
    visaType: "Schengen Visit Visa",
    keywords: ["estonia", "tallinn", "tartu", "schengen"],
  },
  {
    id: "finland",
    name: "Finland",
    shortName: "Finland",
    region: "Europe",
    isoCode: "fi",
    flagEmoji: "🇫🇮",
    processingTime: "15 Working Days",
    visaType: "Schengen Visit Visa",
    keywords: ["finland", "helsinki", "lapland", "rovaniemi", "schengen"],
  },
  {
    id: "hungary",
    name: "Hungary",
    shortName: "Hungary",
    region: "Europe",
    isoCode: "hu",
    flagEmoji: "🇭🇺",
    processingTime: "15 Working Days",
    visaType: "Schengen Visit Visa",
    keywords: ["hungary", "budapest", "debrecen", "schengen"],
  },
  {
    id: "lithuania",
    name: "Lithuania",
    shortName: "Lithuania",
    region: "Europe",
    isoCode: "lt",
    flagEmoji: "🇱🇹",
    processingTime: "15 Working Days",
    visaType: "Schengen Visit Visa",
    keywords: ["lithuania", "vilnius", "kaunas", "schengen"],
  },
  {
    id: "luxembourg",
    name: "Luxembourg",
    shortName: "Luxembourg",
    region: "Europe",
    isoCode: "lu",
    flagEmoji: "🇱🇺",
    processingTime: "15 Working Days",
    visaType: "Schengen Visit Visa",
    keywords: ["luxembourg", "schengen"],
  },
  {
    id: "netherlands",
    name: "Netherlands",
    shortName: "Netherlands",
    region: "Europe",
    isoCode: "nl",
    flagEmoji: "🇳🇱",
    processingTime: "15 Working Days",
    visaType: "Schengen Visit Visa",
    keywords: [
      "netherlands",
      "holland",
      "amsterdam",
      "rotterdam",
      "hague",
      "schengen",
    ],
  },

  // ================= ADDITIONAL MIDDLE EAST COUNTRIES =================
  {
    id: "iran",
    name: "Iran",
    shortName: "Iran",
    region: "Middle East",
    isoCode: "ir",
    flagEmoji: "🇮🇷",
    processingTime: "5–7 Working Days",
    visaType: "Tourist / Ziyarat Visa",
    keywords: ["iran", "tehran", "mashhad", "shiraz", "isfahan", "qom"],
  },
  {
    id: "bahrain",
    name: "Bahrain",
    shortName: "Bahrain",
    region: "Middle East",
    isoCode: "bh",
    flagEmoji: "🇧🇭",
    processingTime: "3–5 Working Days",
    visaType: "Visit E-Visa",
    keywords: ["bahrain", "manama", "muharraq"],
  },
];

// Levenshtein distance for typo-tolerant search
function levenshteinDistance(a: string, b: string): number {
  const matrix: number[][] = Array.from({ length: a.length + 1 }, () =>
    Array(b.length + 1).fill(0)
  );
  for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= b.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }
  return matrix[a.length][b.length];
}

export function smartSearchVisaCountries(
  countries: VisaCountry[],
  rawQuery: string
): VisaCountry[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return countries;

  const scored = countries
    .map((country) => {
      const candidates = [
        country.name.toLowerCase(),
        country.shortName.toLowerCase(),
        country.region.toLowerCase(),
        ...country.keywords,
      ];

      // 1. Direct substring match
      if (candidates.some((term) => term.includes(q) || q.includes(term))) {
        return { country, score: 100 };
      }

      // 2. Fuzzy typo tolerance against individual words/terms
      let bestDistance = Infinity;
      for (const term of candidates) {
        const words = term.split(/[\s()-]+/).filter(Boolean);
        for (const word of [term, ...words]) {
          if (word.length < 3) continue;
          const dist = levenshteinDistance(q, word);
          if (dist < bestDistance) bestDistance = dist;
        }
      }

      const maxAllowedTypos = q.length <= 4 ? 1 : q.length <= 7 ? 2 : 3;
      if (bestDistance <= maxAllowedTypos) {
        return { country, score: 70 - bestDistance * 15 };
      }

      return { country, score: 0 };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.map((item) => item.country);
}