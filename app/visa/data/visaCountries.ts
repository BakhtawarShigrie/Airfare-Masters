export type VisaRegion =
  | "Europe"
  | "America & Canada"
  | "Central Asia"
  | "East & Southeast Asia"
  | "Middle East";

export interface VisaCountry {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  region: VisaRegion;
  isoCode: string;
  imageUrl: string;
  featuredInHero?: boolean;
  servicePrice: string;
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
  // ================= EUROPE (16 COUNTRIES) =================
  {
    id: "uk",
    slug: "united-kingdom",
    name: "United Kingdom (UK)",
    shortName: "UK",
    region: "Europe",
    isoCode: "gb",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796658198/UK-visa.jpg",
    featuredInHero: true,
    servicePrice: "35,000",
    processingTime: "15–20 Working Days",
    visaType: "Tourist / Family / Business Visa",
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
    id: "austria",
    slug: "austria",
    name: "Austria",
    shortName: "Austria",
    region: "Europe",
    isoCode: "at",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796658570/Austria-visa.webp",
    featuredInHero: true,
    servicePrice: "50,000",
    processingTime: "15 Working Days",
    visaType: "Schengen Short Stay Visa (Type C)",
    keywords: ["austria", "vienna", "salzburg", "innsbruck", "schengen"],
  },
  {
    id: "ireland",
    slug: "ireland",
    name: "Ireland",
    shortName: "Ireland",
    region: "Europe",
    isoCode: "ie",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796715625/ireland-visa.webp",
    servicePrice: "35,000",
    processingTime: "15–20 Working Days",
    visaType: "Tourist / Family / Business Visa",
    keywords: ["ireland", "dublin", "cork", "galway"],
  },
  {
    id: "belgium",
    slug: "belgium",
    name: "Belgium",
    shortName: "Belgium",
    region: "Europe",
    isoCode: "be",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796716642/belgium-visa.jpg",
    servicePrice: "50,000",
    processingTime: "15 Working Days",
    visaType: "Schengen Short Stay Visa (Type C)",
    keywords: ["belgium", "brussels", "antwerp", "bruges", "schengen"],
  },
  {
    id: "czech-republic",
    slug: "czech-republic",
    name: "Czech Republic",
    shortName: "Czech Republic",
    region: "Europe",
    isoCode: "cz",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796732625/Czech-Republic-visa.webp",
    servicePrice: "50,000",
    processingTime: "15 Working Days",
    visaType: "Schengen Short Stay Visa (Type C)",
    keywords: ["czech republic", "czechia", "prague", "brno", "schengen"],
  },
  {
    id: "denmark",
    slug: "denmark",
    name: "Denmark",
    shortName: "Denmark",
    region: "Europe",
    isoCode: "dk",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796739411/denmark-visa.jpg",
    servicePrice: "50,000",
    processingTime: "15 Working Days",
    visaType: "Schengen Short Stay Visa (Type C)",
    keywords: ["denmark", "copenhagen", "aarhus", "schengen"],
  },
  {
    id: "estonia",
    slug: "estonia",
    name: "Estonia",
    shortName: "Estonia",
    region: "Europe",
    isoCode: "ee",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796739386/Estonia.jpg",
    servicePrice: "50,000",
    processingTime: "15 Working Days",
    visaType: "Schengen Short Stay Visa (Type C)",
    keywords: ["estonia", "tallinn", "tartu", "schengen"],
  },
  {
    id: "finland",
    slug: "finland",
    name: "Finland",
    shortName: "Finland",
    region: "Europe",
    isoCode: "fi",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796739649/Finliand-visa.jpg",
    servicePrice: "50,000",
    processingTime: "15 Working Days",
    visaType: "Schengen Short Stay Visa (Type C)",
    keywords: ["finland", "helsinki", "lapland", "rovaniemi", "schengen"],
  },
  {
    id: "france",
    slug: "france",
    name: "France",
    shortName: "France",
    region: "Europe",
    isoCode: "fr",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796657584/France-visa.jpg",
    featuredInHero: true,
    servicePrice: "50,000",
    processingTime: "15 Working Days",
    visaType: "Schengen Short Stay Visa (Type C)",
    keywords: ["france", "paris", "lyon", "nice", "marseille", "schengen"],
  },
  {
    id: "germany",
    slug: "germany",
    name: "Germany",
    shortName: "Germany",
    region: "Europe",
    isoCode: "de",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796657584/Germany-visa.jpg",
    featuredInHero: true,
    servicePrice: "50,000",
    processingTime: "15–30 Working Days",
    visaType: "Schengen Short Stay Visa (Type C)",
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
    id: "greece",
    slug: "greece",
    name: "Greece",
    shortName: "Greece",
    region: "Europe",
    isoCode: "gr",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796657584/Greece-visa.jpg",
    featuredInHero: true,
    servicePrice: "50,000",
    processingTime: "15–30 Working Days",
    visaType: "Schengen Short Stay Visa (Type C)",
    keywords: ["greece", "athens", "santorini", "mykonos", "schengen"],
  },
  {
    id: "hungary",
    slug: "hungary",
    name: "Hungary",
    shortName: "Hungary",
    region: "Europe",
    isoCode: "hu",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796739895/Hungary-visa.webp",
    servicePrice: "50,000",
    processingTime: "15–30 Working Days",
    visaType: "Schengen Short Stay Visa (Type C)",
    keywords: ["hungary", "budapest", "debrecen", "schengen"],
  },
  {
    id: "italy",
    slug: "italy",
    name: "Italy",
    shortName: "Italy",
    region: "Europe",
    isoCode: "it",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796657584/Italy-visa.jpg",
    featuredInHero: true,
    servicePrice: "50,000",
    processingTime: "15–30 Working Days",
    visaType: "Schengen Short Stay Visa (Type C)",
    keywords: ["italy", "rome", "milan", "venice", "florence", "schengen"],
  },
  {
    id: "lithuania",
    slug: "lithuania",
    name: "Lithuania",
    shortName: "Lithuania",
    region: "Europe",
    isoCode: "lt",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796739949/Lithuania-visa.webp",
    servicePrice: "50,000",
    processingTime: "15–30 Working Days",
    visaType: "Schengen Short Stay Visa (Type C)",
    keywords: ["lithuania", "vilnius", "kaunas", "schengen"],
  },
  {
    id: "luxembourg",
    slug: "luxembourg",
    name: "Luxembourg",
    shortName: "Luxembourg",
    region: "Europe",
    isoCode: "lu",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796740080/Luxembourg-visa.jpg",
    servicePrice: "50,000",
    processingTime: "15–30 Working Days",
    visaType: "Schengen Short Stay Visa (Type C)",
    keywords: ["luxembourg", "schengen"],
  },
  {
    id: "netherlands",
    slug: "netherlands",
    name: "Netherlands",
    shortName: "Netherlands",
    region: "Europe",
    isoCode: "nl",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796740198/Neatherland-visa.jpg",
    servicePrice: "50,000",
    processingTime: "15–30 Working Days",
    visaType: "Schengen Short Stay Visa (Type C)",
    keywords: [
      "netherlands",
      "holland",
      "amsterdam",
      "rotterdam",
      "hague",
      "schengen",
    ],
  },

  // ================= AMERICA & CANADA (2 COUNTRIES) =================
  {
    id: "usa",
    slug: "united-states",
    name: "United States of America (USA)",
    shortName: "USA",
    region: "America & Canada",
    isoCode: "us",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796658199/US-visa.jpg",
    featuredInHero: true,
    servicePrice: "70,000",
    processingTime: "Interview Based",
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
    id: "canada",
    slug: "canada",
    name: "Canada",
    shortName: "Canada",
    region: "America & Canada",
    isoCode: "ca",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796658200/canada-visa.jpg",
    featuredInHero: true,
    servicePrice: "35,000",
    processingTime: "20–30 Working Days",
    visaType: "Visit Visa (V1 Category)",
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

  // ================= CENTRAL ASIA (2 COUNTRIES) =================
  {
    id: "uzbekistan",
    slug: "uzbekistan",
    name: "Uzbekistan",
    shortName: "Uzbekistan",
    region: "Central Asia",
    isoCode: "uz",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796658801/Uzbekistan-visa.jpg",
    featuredInHero: true,
    servicePrice: "60,000",
    processingTime: "5–7 Working Days",
    visaType: "30 / 90 Days Sticker Visa",
    keywords: ["uzbekistan", "tashkent", "samarkand", "bukhara", "khiva"],
  },
  {
    id: "azerbaijan",
    slug: "azerbaijan",
    name: "Azerbaijan",
    shortName: "Azerbaijan",
    region: "Central Asia",
    isoCode: "az",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796659054/Azerbaijan-visa.jpg",
    featuredInHero: true,
    servicePrice: "14,000",
    processingTime: "3 Hours Urgent / 3 Days",
    visaType: "30 Days Tourist & Business",
    keywords: ["azerbaijan", "baku", "gabala", "shahdag"],
  },

  // ================= EAST & SOUTHEAST ASIA (11 COUNTRIES) =================
  {
    id: "hong-kong",
    slug: "hong-kong",
    name: "Hong Kong",
    shortName: "Hong Kong",
    region: "East & Southeast Asia",
    isoCode: "hk",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796659215/Hong-kong-visa.webp",
    featuredInHero: true,
    servicePrice: "35,000",
    processingTime: "10–15 Working Days",
    visaType: "Visit Visa",
    keywords: ["hong kong", "hongkong", "kowloon", "victoria"],
  },
  {
    id: "south-korea",
    slug: "south-korea",
    name: "South Korea",
    shortName: "South Korea",
    region: "East & Southeast Asia",
    isoCode: "kr",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796657648/South-Korea-visa.jpg",
    featuredInHero: true,
    servicePrice: "35,000",
    processingTime: "10–15 Working Days",
    visaType: "Tourist Visa",
    keywords: ["south korea", "korea", "seoul", "busan", "incheon", "jeju"],
  },
  {
    id: "china",
    slug: "china",
    name: "China",
    shortName: "China",
    region: "East & Southeast Asia",
    isoCode: "cn",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796657583/China-visa.jpg",
    featuredInHero: true,
    servicePrice: "35,000",
    processingTime: "5–8 Working Days",
    visaType: "Tourist Visa",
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
    id: "cambodia",
    slug: "cambodia",
    name: "Cambodia",
    shortName: "Cambodia",
    region: "East & Southeast Asia",
    isoCode: "kh",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796659380/combodia-visa.webp",
    featuredInHero: true,
    servicePrice: "18,000",
    processingTime: "7–10 Working Days",
    visaType: "Tourist e-Visa Single Entry",
    keywords: ["cambodia", "combodia", "phnom penh", "siem reap", "angkor"],
  },
  {
    id: "indonesia",
    slug: "indonesia",
    name: "Indonesia",
    shortName: "Indonesia",
    region: "East & Southeast Asia",
    isoCode: "id",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796657584/Indonesia-visa.jpg",
    featuredInHero: true,
    servicePrice: "35,000",
    processingTime: "5–7 Working Days",
    visaType: "Visit & Business Single Entry",
    keywords: ["indonesia", "bali", "jakarta", "denpasar", "bandung"],
  },
  {
    id: "malaysia",
    slug: "malaysia",
    name: "Malaysia",
    shortName: "Malaysia",
    region: "East & Southeast Asia",
    isoCode: "my",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796657588/Malaysia-visa.jpg",
    featuredInHero: true,
    servicePrice: "14,000",
    processingTime: "Same Day Urgent / 7–10 Days",
    visaType: "30 Days Visit Visa",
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
    slug: "singapore",
    name: "Singapore",
    shortName: "Singapore",
    region: "East & Southeast Asia",
    isoCode: "sg",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796657588/Singapure-visa.jpg",
    featuredInHero: true,
    servicePrice: "25,000",
    processingTime: "4–6 Working Days",
    visaType: "Singapore Visit Visa",
    keywords: ["singapore", "singapure", "marina bay", "sentosa", "changi"],
  },
  {
    id: "thailand",
    slug: "thailand",
    name: "Thailand",
    shortName: "Thailand",
    region: "East & Southeast Asia",
    isoCode: "th",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796658198/Thailand-visa.jpg",
    featuredInHero: true,
    servicePrice: "20,000",
    processingTime: "4–7 Working Days",
    visaType: "Thailand Tourist Visa",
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
    id: "japan",
    slug: "japan",
    name: "Japan",
    shortName: "Japan",
    region: "East & Southeast Asia",
    isoCode: "jp",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796657588/Japan-visa.jpg",
    featuredInHero: true,
    servicePrice: "35,000",
    processingTime: "7 Working Days Post-Appt",
    visaType: "Japan Visit Visa",
    keywords: ["japan", "tokyo", "osaka", "kyoto", "nagoya", "hiroshima"],
  },
  {
    id: "philippines",
    slug: "philippines",
    name: "Philippines",
    shortName: "Philippines",
    region: "East & Southeast Asia",
    isoCode: "ph",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796659557/Philippines-visa.webp",
    featuredInHero: true,
    servicePrice: "45,000",
    processingTime: "7–10 Working Days",
    visaType: "9A Tourist Visa",
    keywords: ["philippines", "philippine", "manila", "cebu", "boracay"],
  },
  {
    id: "vietnam",
    slug: "vietnam",
    name: "Vietnam",
    shortName: "Vietnam",
    region: "East & Southeast Asia",
    isoCode: "vn",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796658198/Vietnam-visa.jpg",
    featuredInHero: true,
    servicePrice: "35,000",
    processingTime: "4–6 Working Days",
    visaType: "Vietnam Tourist Visa",
    keywords: [
      "vietnam",
      "hanoi",
      "ho chi minh",
      "saigon",
      "da nang",
      "ha long",
    ],
  },

  // ================= MIDDLE EAST (4 COUNTRIES) =================
  {
    id: "turkey",
    slug: "turkey",
    name: "Turkey",
    shortName: "Turkey",
    region: "Middle East",
    isoCode: "tr",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796658198/Turkey-visa.jpg",
    featuredInHero: true,
    servicePrice: "7,000",
    processingTime: "5–10 Working Days",
    visaType: "Tourist / Business / Family Visa",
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
    id: "iran",
    slug: "iran",
    name: "Iran",
    shortName: "Iran",
    region: "Middle East",
    isoCode: "ir",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796740241/Iran-visa.avif",
    servicePrice: "30,000",
    processingTime: "5–7 Working Days",
    visaType: "Entry Visa or Pilgrim Visa",
    keywords: ["iran", "tehran", "mashhad", "shiraz", "isfahan", "qom"],
  },
  {
    id: "bahrain",
    slug: "bahrain",
    name: "Bahrain",
    shortName: "Bahrain",
    region: "Middle East",
    isoCode: "bh",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796740314/Bahrain-visa.webp",
    servicePrice: "18,000",
    processingTime: "3 Working Days",
    visaType: "14 / 30 / 90 Days Visit Visa",
    keywords: ["bahrain", "manama", "muharraq"],
  },
  {
    id: "dubai",
    slug: "dubai",
    name: "DUBAI",
    shortName: "Dubai (UAE)",
    region: "Middle East",
    isoCode: "ae",
    imageUrl:
      "https://res.cloudinary.com/tjoy4drq/image/upload/f_auto,q_auto/v1796657583/Dubai-visa.jpg",
    featuredInHero: true,
    servicePrice: "26,000",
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
];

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

      if (candidates.some((term) => term.includes(q) || q.includes(term))) {
        return { country, score: 100 };
      }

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