"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { RegProgress } from "./registration-ui";
import StepPersonal from "./step-personal";
import StepFootball from "./step-football";
import StepPerformance from "./step-performance";
import StepDocuments, { type S3Files } from "./step-documents";
import StepContact from "./step-contact";
import type { S1, S2, S4, SPerf, Achievement, HighlightVideo, Errors } from "./types";
import { ATTRIBUTES } from "./types";
import type { Country } from "@/components/ui/county-dropdown";
import { submitPlayerRegistration } from "@/services/players";

// ─── Validation ───────────────────────────────────────────────────────────────

function validate(step: number, s1: S1, s2: S2, s4: S4, termsAccepted: boolean): Errors {
  const e: Errors = {};
  if (step === 1) {
    if (!s1.firstName.trim()) e.firstName = "Required";
    if (!s1.lastName.trim()) e.lastName = "Required";
    if (!s1.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s1.email)) e.email = "Valid email required";
    if (!s1.phoneNumber.trim()) e.phoneNumber = "Required";
    if (!s1.dateOfBirth) e.dateOfBirth = "Required";
    if (!s1.gender) e.gender = "Required";
    if (!s1.nationality) e.nationality = "Required";
    if (!s1.countryOfResidence) e.countryOfResidence = "Required";
  } else if (step === 2) {
    if (!s2.primaryPosition) e.primaryPosition = "Required";
    if (!s2.preferredFoot) e.preferredFoot = "Required";
    if (!s2.height.trim()) e.height = "Required";
    if (!s2.level) e.level = "Select a level";
  } else if (step === 5) {
    if (!s4.ecName.trim()) e.ecName = "Required";
    if (!s4.ecRel) e.ecRel = "Required";
    if (!s4.ecPhone.trim()) e.ecPhone = "Required";
    if (!termsAccepted) e.terms = "You must accept the terms to continue";
  }
  return e;
}

// Step on which each step's section sits — used to validate on submit and to
// jump to the earliest step with a server-side error.
const LAST_STEP = 5;

// ─── Main component ───────────────────────────────────────────────────────────

export default function PlayerRegistrationForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  // Step 1 — Personal
  const [s1, setS1] = useState<S1>({
    firstName: "", lastName: "", email: "", phoneNumber: "",
    dateOfBirth: "", gender: "",
    nationality: "", nationalityCode: "",
    countryOfResidence: "", countryOfResidenceCode: "",
    passportNumber: "", city: "", fullAddress: "",
    languages: [],
  });

  // Step 2 — Football
  const [s2, setS2] = useState<S2>({
    primaryPosition: "", secondaryPosition: "", preferredFoot: "",
    jerseyNumber: "", height: "", weight: "", currentClub: "",
    level: "", playerStatus: "", goals: [], highlightVideo: "",
    preferredCountry: "", preferredLeague: "", preferredClubType: "", careerLevelGoal: "",
  });

  // Step 3 — Performance
  const [sPerf, setSPerf] = useState<SPerf>({
    topSpeed: "", strength: "", stamina: "", agility: "",
    attributes: {},
    season: "", appearances: "", goals: "", assists: "",
    cleanSheets: "", minutesPlayed: "", yellowCards: "", redCards: "",
    achievements: [],
    videos: [],
  });

  // Step 4 — Files (all optional)
  const [s3, setS3] = useState<S3Files>({
    profile_photo: null,
    action_photo: null,
    passport_document: null,
    medical_certificate: null,
    player_cv: null,
    training_club_reference: null,
  });

  // Step 5 — Contacts
  const [s4, setS4] = useState<S4>({
    ecName: "", ecRel: "", ecPhone: "", ecEmail: "",
    guardianName: "", guardianPhone: "",
    agentName: "", agentPhone: "", agentEmail: "",
    notes: "",
  });

  // ── Updaters ────────────────────────────────────────────────────────────────

  const u1 = (k: keyof S1) => (v: string) => setS1(p => ({ ...p, [k]: v }));
  const u2 = (k: keyof S2) => (v: string) => setS2(p => ({ ...p, [k]: v }));
  const uPerf = (k: keyof SPerf) => (v: string) => setSPerf(p => ({ ...p, [k]: v }));
  const u4 = (k: keyof S4) => (v: string) => setS4(p => ({ ...p, [k]: v }));
  const setFile = (key: keyof S3Files, file: File | null) => setS3(p => ({ ...p, [key]: file }));

  const setCountry = (field: "nationality" | "countryOfResidence", country: Country) => {
    if (field === "nationality") {
      setS1(p => ({ ...p, nationality: country.name, nationalityCode: country.alpha3 }));
    } else {
      setS1(p => ({ ...p, countryOfResidence: country.name, countryOfResidenceCode: country.alpha3 }));
    }
    setErrors(e => ({ ...e, [field]: "" }));
  };

  const toggleLanguage = (lang: string) =>
    setS1(p => ({
      ...p,
      languages: p.languages.includes(lang) ? p.languages.filter(x => x !== lang) : [...p.languages, lang],
    }));

  const toggleGoal = (g: string) =>
    setS2(p => ({
      ...p,
      goals: p.goals.includes(g) ? p.goals.filter(x => x !== g) : [...p.goals, g],
    }));

  const setLevel = (l: string) => setS2(p => ({ ...p, level: l }));
  const clearError = (k: string) => setErrors(e => ({ ...e, [k]: "" }));

  // Performance — attribute / achievement / video helpers
  const updateAttribute = (label: string, value: string) =>
    setSPerf(p => ({ ...p, attributes: { ...p.attributes, [label]: value } }));

  const addAchievement = () => setSPerf(p => ({ ...p, achievements: [...p.achievements, { title: "", year: "" }] }));
  const updateAchievement = (i: number, k: keyof Achievement, v: string) =>
    setSPerf(p => ({ ...p, achievements: p.achievements.map((a, idx) => idx === i ? { ...a, [k]: v } : a) }));
  const removeAchievement = (i: number) =>
    setSPerf(p => ({ ...p, achievements: p.achievements.filter((_, idx) => idx !== i) }));

  const addVideo = () => setSPerf(p => ({ ...p, videos: [...p.videos, { title: "", url: "", duration: "" }] }));
  const updateVideo = (i: number, k: keyof HighlightVideo, v: string) =>
    setSPerf(p => ({ ...p, videos: p.videos.map((vid, idx) => idx === i ? { ...vid, [k]: v } : vid) }));
  const removeVideo = (i: number) =>
    setSPerf(p => ({ ...p, videos: p.videos.filter((_, idx) => idx !== i) }));

  // ── Navigation ──────────────────────────────────────────────────────────────

  const goNext = () => {
    const e = validate(step, s1, s2, s4, termsAccepted);
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    setErrors({});
    setStep(s => s + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goBack = () => {
    setErrors({});
    setStep(s => s - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ── Submit — POST /v1/players (multipart/form-data) ─────────────────────────

  const handleSubmit = async () => {
    const e = validate(LAST_STEP, s1, s2, s4, termsAccepted);
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    setSubmitting(true);
    try {
      const num = (v: string) => (v.trim() === "" ? undefined : Number(v));

      // Attributes — only the ones the player rated.
      const attributes = ATTRIBUTES
        .map(label => ({ label, value: num(sPerf.attributes[label] ?? "") }))
        .filter((a): a is { label: string; value: number } => a.value != null);

      // Career stats — include only if anything was entered.
      const seasonValues = [
        sPerf.appearances, sPerf.goals, sPerf.assists, sPerf.cleanSheets,
        sPerf.minutesPlayed, sPerf.yellowCards, sPerf.redCards,
      ];
      const hasSeasonData = sPerf.season.trim() !== "" || seasonValues.some(v => v.trim() !== "");
      const season_stats = hasSeasonData ? [{
        season: sPerf.season.trim() || "Current",
        appearances: num(sPerf.appearances),
        goals: num(sPerf.goals),
        assists: num(sPerf.assists),
        clean_sheets: num(sPerf.cleanSheets),
        minutes_played: num(sPerf.minutesPlayed),
        yellow_cards: num(sPerf.yellowCards),
        red_cards: num(sPerf.redCards),
      }] : undefined;

      const achievements = sPerf.achievements
        .filter(a => a.title.trim() !== "")
        .map(a => ({ title: a.title.trim(), year: a.year.trim() || undefined }));

      // Highlight videos — main reel (from football step) + the extra clips.
      const extraVideos: HighlightVideo[] = sPerf.videos.filter(v => v.url.trim() !== "");
      const highlight_videos = [
        ...(s2.highlightVideo.trim()
          ? [{ title: "Main Highlight Video", url: s2.highlightVideo.trim(), is_main: true }]
          : []),
        ...extraVideos.map(v => ({ title: v.title.trim() || "Highlight", url: v.url.trim(), duration: v.duration.trim() || undefined })),
      ];

      const result = await submitPlayerRegistration({
        first_name: s1.firstName,
        last_name: s1.lastName,
        email: s1.email,
        phone: s1.phoneNumber,
        // HTML date input returns YYYY-MM-DD; convert to MM/DD/YYYY for the API
        date_of_birth: s1.dateOfBirth
          ? (() => {
              const [y, m, d] = s1.dateOfBirth.split("-");
              return `${m}/${d}/${y}`;
            })()
          : s1.dateOfBirth,
        gender: s1.gender,
        nationality: s1.nationality,
        country_of_residence: s1.countryOfResidence,
        passport_number: s1.passportNumber || undefined,
        city: s1.city || undefined,
        address: s1.fullAddress || undefined,
        languages: s1.languages.length > 0 ? s1.languages : undefined,

        primary_position: s2.primaryPosition,
        secondary_position: s2.secondaryPosition || undefined,
        preferred_foot: s2.preferredFoot,
        jersey_number: s2.jerseyNumber || undefined,
        height_cm: s2.height,
        weight_kg: s2.weight || undefined,
        current_club_academy: s2.currentClub || undefined,
        current_level: s2.level,
        player_status: s2.playerStatus || undefined,
        goals_with_golafly: s2.goals.length > 0 ? s2.goals : undefined,
        highlight_video_url: s2.highlightVideo || undefined,
        highlight_videos: highlight_videos.length > 0 ? highlight_videos : undefined,
        preferred_country: s2.preferredCountry || undefined,
        preferred_league: s2.preferredLeague || undefined,
        preferred_club_type: s2.preferredClubType || undefined,
        career_level_goal: s2.careerLevelGoal || undefined,

        top_speed_kmh: sPerf.topSpeed || undefined,
        strength: sPerf.strength || undefined,
        stamina: sPerf.stamina || undefined,
        agility: sPerf.agility || undefined,
        attributes: attributes.length > 0 ? attributes : undefined,
        season_stats,
        achievements: achievements.length > 0 ? achievements : undefined,

        // Files — all optional
        profile_photo: s3.profile_photo,
        action_photo: s3.action_photo,
        passport_document: s3.passport_document,
        medical_certificate: s3.medical_certificate,
        player_cv: s3.player_cv,
        training_club_reference: s3.training_club_reference,

        emergency_contact_name: s4.ecName,
        emergency_contact_relationship: s4.ecRel,
        emergency_contact_phone: s4.ecPhone,
        emergency_contact_email: s4.ecEmail || undefined,
        guardian_name: s4.guardianName || undefined,
        guardian_phone: s4.guardianPhone || undefined,
        agent_name: s4.agentName || undefined,
        agent_phone: s4.agentPhone || undefined,
        agent_email: s4.agentEmail || undefined,
        additional_notes: s4.notes || undefined,
        terms_accepted: "1",
      });

      router.push(`/register/success?id=${result.data?.id ?? ""}`);
    } catch (err: unknown) {
      console.error("Player registration failed", err);

      // Extract field-level validation errors from the API response
      const apiErrors = (err as { response?: { data?: { errors?: Record<string, string[]>; message?: string } } })
        ?.response?.data;

      if (apiErrors?.errors) {
        // Map API field names → form field names + determine which step to jump to
        const fieldMap: Record<string, { key: string; step: number }> = {
          first_name: { key: "firstName", step: 1 },
          last_name: { key: "lastName", step: 1 },
          email: { key: "email", step: 1 },
          phone: { key: "phoneNumber", step: 1 },
          date_of_birth: { key: "dateOfBirth", step: 1 },
          gender: { key: "gender", step: 1 },
          nationality: { key: "nationality", step: 1 },
          country_of_residence: { key: "countryOfResidence", step: 1 },
          passport_number: { key: "passportNumber", step: 1 },
          city: { key: "city", step: 1 },
          address: { key: "fullAddress", step: 1 },
          languages: { key: "languages", step: 1 },
          primary_position: { key: "primaryPosition", step: 2 },
          secondary_position: { key: "secondaryPosition", step: 2 },
          preferred_foot: { key: "preferredFoot", step: 2 },
          jersey_number: { key: "jerseyNumber", step: 2 },
          height_cm: { key: "height", step: 2 },
          weight_kg: { key: "weight", step: 2 },
          current_club_academy: { key: "currentClub", step: 2 },
          current_level: { key: "level", step: 2 },
          player_status: { key: "playerStatus", step: 2 },
          highlight_video_url: { key: "highlightVideo", step: 2 },
          goals_with_golafly: { key: "goals", step: 2 },
          preferred_country: { key: "preferredCountry", step: 2 },
          preferred_league: { key: "preferredLeague", step: 2 },
          preferred_club_type: { key: "preferredClubType", step: 2 },
          career_level_goal: { key: "careerLevelGoal", step: 2 },
          top_speed_kmh: { key: "topSpeed", step: 3 },
          strength: { key: "strength", step: 3 },
          stamina: { key: "stamina", step: 3 },
          agility: { key: "agility", step: 3 },
          attributes: { key: "attributes", step: 3 },
          season_stats: { key: "season", step: 3 },
          achievements: { key: "achievements", step: 3 },
          profile_photo: { key: "profile_photo", step: 4 },
          action_photo: { key: "action_photo", step: 4 },
          passport_document: { key: "passport_document", step: 4 },
          medical_certificate: { key: "medical_certificate", step: 4 },
          player_cv: { key: "player_cv", step: 4 },
          training_club_reference: { key: "training_club_reference", step: 4 },
          emergency_contact_name: { key: "ecName", step: 5 },
          emergency_contact_relationship: { key: "ecRel", step: 5 },
          emergency_contact_phone: { key: "ecPhone", step: 5 },
          emergency_contact_email: { key: "ecEmail", step: 5 },
          guardian_name: { key: "guardianName", step: 5 },
          guardian_phone: { key: "guardianPhone", step: 5 },
          agent_name: { key: "agentName", step: 5 },
          agent_phone: { key: "agentPhone", step: 5 },
          agent_email: { key: "agentEmail", step: 5 },
          additional_notes: { key: "notes", step: 5 },
          terms_accepted: { key: "terms", step: 5 },
        };

        const mapped: Errors = {};
        let earliestStep = LAST_STEP + 1;

        for (const [apiField, messages] of Object.entries(apiErrors.errors)) {
          const mapping = fieldMap[apiField];
          const msg = messages[0]; // first message is enough
          if (mapping) {
            mapped[mapping.key] = msg;
            if (mapping.step < earliestStep) earliestStep = mapping.step;
          } else {
            // Unknown field — surface as a general error
            mapped.submit = msg;
          }
        }

        setErrors(mapped);
        // Navigate to the earliest step that has errors
        if (earliestStep <= LAST_STEP) setStep(earliestStep);
      } else {
        // Generic API error — show the message from the API if available
        setErrors({
          submit: apiErrors?.message ?? "Submission failed. Please try again.",
        });
      }

      setSubmitting(false);
    }
  };

  const navProps = { step, onNext: goNext, onBack: goBack, onSubmit: handleSubmit, submitting, termsAccepted };

  return (
    <div>
      {/* Progress stepper */}
      <RegProgress step={step} />

      {/* Form card */}
      <div className="max-w-[740px] mx-auto px-6 mt-8 pb-4">
        <div className="rounded-[18px] border-[0.8px] px-10 py-14
          bg-[#f4f5f0] border-[rgba(11,13,12,0.08)]
          dark:bg-[#050606] dark:border-[rgba(245,247,243,0.06)]">

          {errors.submit && (
            <div className="mb-6 p-3 rounded-[12px] bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm">
              {errors.submit}
            </div>
          )}

          {step === 1 && (
            <StepPersonal data={s1} update={u1} setCountry={setCountry} toggleLanguage={toggleLanguage} errors={errors} {...navProps} />
          )}
          {step === 2 && (
            <StepFootball data={s2} update={u2} toggleGoal={toggleGoal} setLevel={setLevel} errors={errors} clearError={clearError} {...navProps} />
          )}
          {step === 3 && (
            <StepPerformance
              data={sPerf}
              update={uPerf}
              updateAttribute={updateAttribute}
              updateAchievement={updateAchievement}
              addAchievement={addAchievement}
              removeAchievement={removeAchievement}
              updateVideo={updateVideo}
              addVideo={addVideo}
              removeVideo={removeVideo}
              {...navProps}
            />
          )}
          {step === 4 && (
            <StepDocuments files={s3} setFile={setFile} {...navProps} />
          )}
          {step === 5 && (
            <StepContact data={s4} update={u4} setTermsAccepted={setTermsAccepted} errors={errors} clearError={clearError} {...navProps} />
          )}
        </div>
      </div>
    </div>
  );
}
