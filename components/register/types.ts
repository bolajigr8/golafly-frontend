export type Errors = Record<string, string>;

export type S1 = {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: string;
  gender: string;
  // country name stored for submission; alpha3 stored for CountryDropdown defaultValue
  nationality: string;
  nationalityCode: string;
  countryOfResidence: string;
  countryOfResidenceCode: string;
  passportNumber: string;
  city: string;
  fullAddress: string;
  languages: string[];
};

export type S2 = {
  primaryPosition: string;
  secondaryPosition: string;
  preferredFoot: string;
  jerseyNumber: string;
  height: string;
  weight: string;
  currentClub: string;
  level: string;
  playerStatus: string;
  goals: string[];
  highlightVideo: string;
  // placement preferences
  preferredCountry: string;
  preferredLeague: string;
  preferredClubType: string;
  careerLevelGoal: string;
};

// Step 3 — Performance (self-reported)
export type Achievement = { title: string; year: string };
export type HighlightVideo = { title: string; url: string; duration: string };

export type SPerf = {
  // physical
  topSpeed: string;
  strength: string;   // 0–10
  stamina: string;    // 0–10
  agility: string;    // 0–10
  // attributes (0–10), keyed by ATTRIBUTES label
  attributes: Record<string, string>;
  // current-season statistics
  season: string;
  appearances: string;
  goals: string;
  assists: string;
  cleanSheets: string;
  minutesPlayed: string;
  yellowCards: string;
  redCards: string;
  // repeatable lists
  achievements: Achievement[];
  videos: HighlightVideo[];
};

export type S4 = {
  ecName: string;
  ecRel: string;
  ecPhone: string;
  ecEmail: string;
  guardianName: string;
  guardianPhone: string;
  agentName: string;
  agentPhone: string;
  agentEmail: string;
  notes: string;
};

export const POSITIONS = [
  "Goalkeeper", "Right Back", "Centre Back", "Left Back",
  "Defensive Midfielder", "Central Midfielder", "Attacking Midfielder",
  "Right Winger", "Left Winger", "Second Striker", "Centre Forward",
];

export const LEVELS = [
  "Grassroots", "Youth Academy", "Semi-Professional", "Professional", "International",
];

export const PLAYER_STATUSES = [
  "Available for Trials", "Open to Opportunities", "Under Contract", "Free Agent", "Not Available",
];

export const CLUB_TYPES = [
  "Development Club", "Professional Club", "Academy", "Semi-Professional Club", "Any",
];

export const GOALS = [
  "Join a club abroad", "Scout trials", "Football tourism",
  "Professional contract", "Academy programme",
];

export const LANGUAGE_OPTIONS = [
  "English", "Spanish", "French", "Portuguese", "Italian",
  "German", "Arabic", "Dutch",
];

// Player attributes shown on the profile (0–10 each).
export const ATTRIBUTES = [
  "Pace", "Defending", "Passing", "Crossing", "Dribbling",
  "Vision", "Positioning", "Tackling", "Shooting", "Stamina",
];

export const STEPS = ["Personal", "Football", "Performance", "Documents", "Contact"];
export const TOTAL_STEPS = STEPS.length;
