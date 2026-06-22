import axiosInstance from "@/services/axios-instance";

// ─── Shared sub-shapes ──────────────────────────────────────────────────────────

/** A rated attribute on the 0–10 scale used across the player profile. */
export interface RatedAttr {
  label: string;
  value: number; // 0–10
}

/** A single highlight clip shown in the Video Highlights section. */
export interface VideoHighlight {
  title: string;
  url: string;
  duration?: string;        // e.g. "04:35"
  thumbnail_url?: string;
  is_main?: boolean;        // the large featured clip
}

/** Per-season career statistics (the dropdown in Career Statistics). */
export interface SeasonStats {
  season: string;           // e.g. "2024/2025"
  appearances?: number;
  goals?: number;
  assists?: number;
  clean_sheets?: number;
  minutes_played?: number;
  yellow_cards?: number;
  red_cards?: number;
}

/** A trophy/award in the Achievements section. */
export interface Achievement {
  title: string;
  year?: string;
}

// ─── Registration payload ───────────────────────────────────────────────────────
//
// Everything the player can self-report at /register/player. Fields the player
// fills about themselves; the admin/scout later curates these and fills the
// scout-only block (see ApiPlayer scout_* fields). Keys here are the snake_case
// names sent to the backend.

export interface PlayerRegistrationPayload {
  // Personal
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  date_of_birth: string;
  gender: string;
  nationality: string;
  country_of_residence: string;
  passport_number?: string;
  city?: string;
  address?: string;
  languages?: string[];

  // Football profile
  primary_position: string;
  secondary_position?: string;
  preferred_foot: string;
  jersey_number?: string;
  height_cm: string;
  weight_kg?: string;
  current_club_academy?: string;
  current_level: string;
  player_status?: string;          // "Available for Trials", …
  goals_with_golafly?: string[];
  highlight_video_url?: string;    // kept for backwards compatibility (main clip)
  highlight_videos?: VideoHighlight[];

  // Physical profile (self-reported)
  top_speed_kmh?: string;
  strength?: string;               // 0–10
  stamina?: string;                // 0–10
  agility?: string;                // 0–10

  // Player attributes (self-reported, 0–10)
  attributes?: RatedAttr[];

  // Career statistics + achievements (self-reported)
  season_stats?: SeasonStats[];
  achievements?: Achievement[];

  // Goal / placement preferences
  preferred_country?: string;
  preferred_league?: string;
  preferred_club_type?: string;
  career_level_goal?: string;

  // Optional file uploads
  profile_photo?: File | null;
  action_photo?: File | null;
  passport_document?: File | null;
  medical_certificate?: File | null;
  player_cv?: File | null;
  training_club_reference?: File | null;

  // Contacts — emergency (kept), plus parent/guardian and agent
  emergency_contact_name: string;
  emergency_contact_relationship: string;
  emergency_contact_phone: string;
  emergency_contact_email?: string;
  guardian_name?: string;
  guardian_phone?: string;
  agent_name?: string;
  agent_phone?: string;
  agent_email?: string;

  additional_notes?: string;
  terms_accepted: "1";
}

export async function submitPlayerRegistration(payload: PlayerRegistrationPayload) {
  const fd = new FormData();

  const text = (k: string, v?: string) => {
    if (v != null && v !== "") fd.append(k, v);
  };

  // Personal
  fd.append("first_name", payload.first_name);
  fd.append("last_name", payload.last_name);
  fd.append("email", payload.email);
  fd.append("phone", payload.phone);
  fd.append("date_of_birth", payload.date_of_birth);
  fd.append("gender", payload.gender.toLowerCase());
  fd.append("nationality", payload.nationality);
  fd.append("country_of_residence", payload.country_of_residence);
  text("passport_number", payload.passport_number);
  text("city", payload.city);
  text("address", payload.address);
  payload.languages?.forEach(l => fd.append("languages[]", l));

  // Football profile
  fd.append("primary_position", payload.primary_position);
  text("secondary_position", payload.secondary_position);
  fd.append("preferred_foot", payload.preferred_foot);
  text("jersey_number", payload.jersey_number);
  fd.append("height_cm", payload.height_cm);
  text("weight_kg", payload.weight_kg);
  text("current_club_academy", payload.current_club_academy);
  fd.append("current_level", payload.current_level);
  text("player_status", payload.player_status);
  payload.goals_with_golafly?.forEach(g => fd.append("goals_with_golafly[]", g));
  text("highlight_video_url", payload.highlight_video_url);

  // Highlight videos (array of objects → bracketed indices)
  payload.highlight_videos?.forEach((v, i) => {
    text(`highlight_videos[${i}][title]`, v.title);
    text(`highlight_videos[${i}][url]`, v.url);
    text(`highlight_videos[${i}][duration]`, v.duration);
    if (v.is_main) fd.append(`highlight_videos[${i}][is_main]`, "1");
  });

  // Physical profile
  text("top_speed_kmh", payload.top_speed_kmh);
  text("strength", payload.strength);
  text("stamina", payload.stamina);
  text("agility", payload.agility);

  // Attributes
  payload.attributes?.forEach((a, i) => {
    text(`attributes[${i}][label]`, a.label);
    if (a.value != null) fd.append(`attributes[${i}][value]`, String(a.value));
  });

  // Career stats
  payload.season_stats?.forEach((s, i) => {
    text(`season_stats[${i}][season]`, s.season);
    const nums: (keyof SeasonStats)[] = [
      "appearances", "goals", "assists", "clean_sheets",
      "minutes_played", "yellow_cards", "red_cards",
    ];
    nums.forEach(k => {
      const val = s[k];
      if (val != null) fd.append(`season_stats[${i}][${k}]`, String(val));
    });
  });

  // Achievements
  payload.achievements?.forEach((a, i) => {
    text(`achievements[${i}][title]`, a.title);
    text(`achievements[${i}][year]`, a.year);
  });

  // Preferences
  text("preferred_country", payload.preferred_country);
  text("preferred_league", payload.preferred_league);
  text("preferred_club_type", payload.preferred_club_type);
  text("career_level_goal", payload.career_level_goal);

  // Optional file fields
  if (payload.profile_photo) fd.append("profile_photo", payload.profile_photo);
  if (payload.action_photo) fd.append("action_photo", payload.action_photo);
  if (payload.passport_document) fd.append("passport_document", payload.passport_document);
  if (payload.medical_certificate) fd.append("medical_certificate", payload.medical_certificate);
  if (payload.player_cv) fd.append("player_cv", payload.player_cv);
  if (payload.training_club_reference) fd.append("training_club_reference", payload.training_club_reference);

  // Contacts
  fd.append("emergency_contact_name", payload.emergency_contact_name);
  fd.append("emergency_contact_relationship", payload.emergency_contact_relationship);
  fd.append("emergency_contact_phone", payload.emergency_contact_phone);
  text("emergency_contact_email", payload.emergency_contact_email);
  text("guardian_name", payload.guardian_name);
  text("guardian_phone", payload.guardian_phone);
  text("agent_name", payload.agent_name);
  text("agent_phone", payload.agent_phone);
  text("agent_email", payload.agent_email);

  text("additional_notes", payload.additional_notes);
  fd.append("terms_accepted", "1");

  const response = await axiosInstance.post<{
    success: boolean;
    message: string;
    data: ApiPlayer;
  }>("/v1/players", fd, {
    headers: { Accept: "application/json" },
    // Axios sets Content-Type: multipart/form-data automatically with FormData
  });

  return response.data;
}

// ─── Admin API types ───────────────────────────────────────────────────────────

export interface ApiPlayer {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  date_of_birth: string;
  gender: string;
  nationality: string;
  country_of_residence: string;
  passport_number?: string;
  city?: string;
  address?: string;
  languages?: string[];

  primary_position: string;
  secondary_position?: string;
  preferred_foot: string;
  jersey_number?: string;
  height_cm: number;
  weight_kg?: number;
  current_club_academy?: string;
  current_level: string;
  player_status?: string;             // "Available for Trials"
  goals_with_golafly?: string[];
  highlight_video_url?: string;
  highlight_videos?: VideoHighlight[];

  // Physical profile
  top_speed_kmh?: number;
  strength?: number;                  // 0–10
  stamina?: number;                   // 0–10
  agility?: number;                   // 0–10

  // Player attributes (0–10)
  attributes?: RatedAttr[];

  // Career statistics + achievements
  season_stats?: SeasonStats[];
  achievements?: Achievement[];

  // Goal / placement preferences
  preferred_country?: string;
  preferred_league?: string;
  preferred_club_type?: string;
  career_level_goal?: string;

  // Uploaded asset URLs
  profile_photo_url?: string;
  action_photo_url?: string;
  passport_document_url?: string;
  medical_certificate_url?: string;
  player_cv_url?: string;
  training_club_reference_url?: string;

  // Contacts
  emergency_contact_name: string;
  emergency_contact_relationship: string;
  emergency_contact_phone: string;
  emergency_contact_email?: string;
  guardian_name?: string;
  guardian_phone?: string;
  agent_name?: string;
  agent_phone?: string;
  agent_email?: string;

  additional_notes?: string;
  created_at: string;
  updated_at: string;

  // ── Scout-only block (populated by admin/scout, never the player) ───────────
  verified?: boolean;
  scout_technical_rating?: number;    // 0–5
  scout_tactical_rating?: number;     // 0–5
  scout_physical_rating?: number;     // 0–5
  scout_mental_rating?: number;       // 0–5
  scout_notes?: string;
  overall_recommendation?: string;    // "Strongly Recommended", …
}

// ─── Admin API calls ───────────────────────────────────────────────────────────

export async function getPlayerById(id: string | number): Promise<ApiPlayer> {
  const res = await axiosInstance.get<{ success: boolean; data: ApiPlayer }>(
    `/v1/players/${id}`,
    { headers: { Accept: "application/json" } },
  );
  return res.data.data;
}

export async function getPlayers(): Promise<ApiPlayer[]> {
  const res = await axiosInstance.get<{ success: boolean; data: ApiPlayer[] }>(
    "/v1/players",
    { headers: { Accept: "application/json" } },
  );
  return res.data.data;
}

export async function deletePlayer(id: number): Promise<void> {
  await axiosInstance.delete(`/v1/players/${id}`, {
    headers: { Accept: "application/json" },
  });
}

// ─── Scout assessment (admin-only) ───────────────────────────────────────────
// The scout block on the player profile is edited from the admin "Assessment"
// tab. Sent as JSON; backend should accept a PATCH/PUT on the player record.

export interface PlayerAssessmentPayload {
  scout_technical_rating?: number;  // 0–5
  scout_tactical_rating?: number;   // 0–5
  scout_physical_rating?: number;   // 0–5
  scout_mental_rating?: number;     // 0–5
  scout_notes?: string;
  overall_recommendation?: string;
  verified?: boolean;
}

export async function updatePlayerAssessment(
  id: number,
  payload: PlayerAssessmentPayload,
): Promise<ApiPlayer> {
  const res = await axiosInstance.patch<{ success: boolean; data: ApiPlayer }>(
    `/v1/players/${id}`,
    payload,
    { headers: { Accept: "application/json", "Content-Type": "application/json" } },
  );
  return res.data.data;
}

// Downloads the generated profile file (the backend returns a binary, e.g. a
// .docx/.zip — "PK" magic bytes) and saves it via the browser. Used by the
// admin dashboard. The public profile page generates its CV on the frontend
// instead — see lib/player-cv.ts.
export async function downloadPlayerProfile(
  id: number,
  fallbackName = `player-${id}-profile`,
): Promise<void> {
  const res = await axiosInstance.get<Blob>(`/v1/players/${id}/profile/download`, {
    responseType: "blob",
    headers: { Accept: "*/*" },
  });

  // Prefer the server-provided filename from Content-Disposition.
  const disposition = String(res.headers?.["content-disposition"] ?? "");
  const match = /filename\*?=(?:UTF-8'')?["']?([^"';]+)/i.exec(disposition);
  const fileName = match ? decodeURIComponent(match[1]) : fallbackName;

  const blob = res.data instanceof Blob ? res.data : new Blob([res.data]);
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
