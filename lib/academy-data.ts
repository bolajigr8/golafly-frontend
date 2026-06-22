export interface Academy {
  slug: string;
  name: string;
  location: string;
  image: string;
  duration: string;
  ageRange: string;
  features: string[];
  price: string;
  flagGradient: string;
}

export const ACADEMIES: Academy[] = [
  {
    slug: "barcelona-elite-football-academy",
    name: "Barcelona Elite Football Academy",
    location: "Barcelona, Spain",
    image: "/golafly/2a0b1ce8b87b543a6ba04c8ede98ba9760767e77.png",
    duration: "2 weeks - 3 Months",
    ageRange: "15 - 21",
    features: [
      "Professional coaching",
      "Friendly matches",
      "Accommodations meals",
      "Performance analysis",
    ],
    price: "€1,850",
    flagGradient:
      "linear-gradient(rgb(198, 11, 30) 33%, rgb(255, 196, 0) 33%, rgb(255, 196, 0) 66%, rgb(198, 11, 30) 66%)",
  },
  {
    slug: "madrid-professional-football-academy",
    name: "Madrid Professional Football Academy",
    location: "Madrid, Spain",
    image: "/golafly/9c1b4a176b10d71639d4ddc4112b86a6546879e5.png",
    duration: "1 week - 6 Weeks",
    ageRange: "13 - 19",
    features: [
      "UEFA-licensed coaches",
      "Competitive matches",
      "Gym & fitness facilities",
      "Performance analysis",
    ],
    price: "€1,200",
    flagGradient:
      "linear-gradient(rgb(198, 11, 30) 33%, rgb(255, 196, 0) 33%, rgb(255, 196, 0) 66%, rgb(198, 11, 30) 66%)",
  },
  {
    slug: "valencia-international-soccer-academy",
    name: "Valencia International Soccer Academy",
    location: "Valencia, Spain",
    image: "/golafly/2e372b893e79ab12ff64c09c90145de75df0cd25.png",
    duration: "2 weeks - 3 Months",
    ageRange: "14 - 19",
    features: [
      "Elite teaching program",
      "Friendly matches",
      "Accommodation & meals",
    ],
    price: "€1,650",
    flagGradient:
      "linear-gradient(90deg, rgb(0, 146, 70) 33%, rgb(255, 255, 255) 33%, rgb(255, 255, 255) 66%, rgb(206, 43, 55) 66%)",
  },
  {
    slug: "lisbon-football-development-academy",
    name: "Lisbon Football Development Academy",
    location: "Lisbon, Portugal",
    image: "/golafly/ff24aaea917d0f09cdba379c178969e34e32da40.png",
    duration: "1 month - 6 Months",
    ageRange: "12 - 20",
    features: [
      "Professional coaching",
      "Sports science support",
      "Portuguese language classes",
    ],
    price: "€2,300",
    flagGradient:
      "linear-gradient(90deg, rgb(0, 102, 0) 40%, rgb(255, 0, 0) 40%)",
  },
];

export function getAcademyBySlug(slug: string): Academy | undefined {
  return ACADEMIES.find((a) => a.slug === slug);
}

export function getAllAcademySlugs(): string[] {
  return ACADEMIES.map((a) => a.slug);
}
