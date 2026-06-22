// Player roster types + mock data for the admin dashboard.
// Mirrors the public player registration schema (schema/player-registration.ts)
// plus admin-only fields (id, status, registeredAt). Replace MOCK_PLAYERS with a
// real data source (HubSpot CRM / backend API) once player records are persisted.

export type PlayerStatus =
  | "pending"
  | "under_review"
  | "shortlisted"
  | "accepted"
  | "rejected";

export interface PlayerRecord {
  id: string;
  status: PlayerStatus;
  registeredAt: string; // ISO date

  // Personal
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: string;
  gender: string;
  nationality: string;
  countryOfResidence: string;
  passportNumber?: string;
  city?: string;
  fullAddress?: string;

  // Football
  primaryPosition: string;
  secondaryPosition?: string;
  preferredFoot: string;
  jerseyNumber?: string;
  height: string;
  weight?: string;
  currentClub?: string;
  levelPlayed: string;
  goals?: string[];
  highlightVideo?: string;

  // Emergency contact
  emergencyContactName: string;
  emergencyContactRelationship: string;
  emergencyContactPhone: string;
  emergencyContactEmail?: string;
  additionalNotes?: string;
}

export const PLAYER_STATUSES: PlayerStatus[] = [
  "pending",
  "under_review",
  "shortlisted",
  "accepted",
  "rejected",
];

export const MOCK_PLAYERS: PlayerRecord[] = [
  {
    id: "PL-1024",
    status: "pending",
    registeredAt: "2026-05-28T10:15:00.000Z",
    firstName: "David",
    lastName: "Sánchez",
    email: "david.sanchez@example.com",
    phoneNumber: "+34 612 345 678",
    dateOfBirth: "2005-03-12",
    gender: "Male",
    nationality: "Spain",
    countryOfResidence: "Spain",
    passportNumber: "ESP9921047",
    city: "Barcelona",
    fullAddress: "Carrer de Mallorca 401, Barcelona",
    primaryPosition: "Centre Forward",
    secondaryPosition: "Left Winger",
    preferredFoot: "Right",
    jerseyNumber: "9",
    height: "182 cm",
    weight: "75 kg",
    currentClub: "FC Barcelona U19",
    levelPlayed: "Youth Academy",
    goals: ["Professional contract", "Scout trials"],
    highlightVideo: "https://youtu.be/dQw4w9WgXcQ",
    emergencyContactName: "María Sánchez",
    emergencyContactRelationship: "Mother",
    emergencyContactPhone: "+34 600 111 222",
    emergencyContactEmail: "maria.sanchez@example.com",
    additionalNotes: "Available for trials from July onwards.",
  },
  {
    id: "PL-1025",
    status: "under_review",
    registeredAt: "2026-05-29T14:42:00.000Z",
    firstName: "Kwame",
    lastName: "Mensah",
    email: "kwame.mensah@example.com",
    phoneNumber: "+233 24 555 0192",
    dateOfBirth: "2003-09-01",
    gender: "Male",
    nationality: "Ghana",
    countryOfResidence: "Ghana",
    passportNumber: "GHA5532109",
    city: "Accra",
    primaryPosition: "Central Midfielder",
    secondaryPosition: "Defensive Midfielder",
    preferredFoot: "Both",
    jerseyNumber: "8",
    height: "178 cm",
    weight: "72 kg",
    currentClub: "Accra Lions",
    levelPlayed: "Semi-Professional",
    goals: ["Join a club abroad"],
    emergencyContactName: "Abena Mensah",
    emergencyContactRelationship: "Sister",
    emergencyContactPhone: "+233 20 333 4455",
  },
  {
    id: "PL-1026",
    status: "shortlisted",
    registeredAt: "2026-05-30T08:05:00.000Z",
    firstName: "Lucas",
    lastName: "Almeida",
    email: "lucas.almeida@example.com",
    phoneNumber: "+55 11 98888 7766",
    dateOfBirth: "2004-11-23",
    gender: "Male",
    nationality: "Brazil",
    countryOfResidence: "Portugal",
    city: "Lisbon",
    primaryPosition: "Left Winger",
    preferredFoot: "Right",
    jerseyNumber: "11",
    height: "175 cm",
    weight: "68 kg",
    currentClub: "Benfica B",
    levelPlayed: "Professional",
    goals: ["Professional contract", "Academy programme"],
    highlightVideo: "https://youtu.be/dQw4w9WgXcQ",
    emergencyContactName: "Sofia Almeida",
    emergencyContactRelationship: "Mother",
    emergencyContactPhone: "+351 912 000 111",
    emergencyContactEmail: "sofia.almeida@example.com",
    additionalNotes: "Dual nationality (BR/PT), no visa restrictions in EU.",
  },
  {
    id: "PL-1027",
    status: "accepted",
    registeredAt: "2026-05-31T16:20:00.000Z",
    firstName: "Amara",
    lastName: "Okafor",
    email: "amara.okafor@example.com",
    phoneNumber: "+44 7700 900123",
    dateOfBirth: "2006-01-08",
    gender: "Female",
    nationality: "Nigeria",
    countryOfResidence: "United Kingdom",
    city: "London",
    primaryPosition: "Attacking Midfielder",
    secondaryPosition: "Second Striker",
    preferredFoot: "Left",
    jerseyNumber: "10",
    height: "168 cm",
    weight: "60 kg",
    currentClub: "Arsenal WFC Academy",
    levelPlayed: "Youth Academy",
    goals: ["Scout trials", "Professional contract"],
    emergencyContactName: "Ngozi Okafor",
    emergencyContactRelationship: "Mother",
    emergencyContactPhone: "+44 7700 900456",
  },
  {
    id: "PL-1028",
    status: "rejected",
    registeredAt: "2026-06-01T09:50:00.000Z",
    firstName: "Marco",
    lastName: "Rossi",
    email: "marco.rossi@example.com",
    phoneNumber: "+39 320 111 2233",
    dateOfBirth: "2002-07-19",
    gender: "Male",
    nationality: "Italy",
    countryOfResidence: "Italy",
    city: "Milan",
    primaryPosition: "Centre Back",
    preferredFoot: "Right",
    height: "188 cm",
    weight: "82 kg",
    currentClub: "Local amateur side",
    levelPlayed: "Grassroots",
    emergencyContactName: "Giulia Rossi",
    emergencyContactRelationship: "Spouse",
    emergencyContactPhone: "+39 320 444 5566",
    additionalNotes: "Did not meet current level requirements.",
  },
];
