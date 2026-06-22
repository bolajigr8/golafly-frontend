"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  ArrowLeft, Download, Share2, BadgeCheck, Loader2,
  CalendarDays, Ruler, Weight, Footprints, Hash, CircleDot,
  Mail, Phone, MapPin, Star, Trophy, Target, Users, PlayCircle,
  Activity, BarChart3, ClipboardCheck, ShieldCheck, Languages as LanguagesIcon,
} from "lucide-react";
import { CircleFlag } from "react-circle-flags";
import { countries } from "country-data-list";
import { getPlayerById, type ApiPlayer } from "@/services/players";
import { downloadPlayerCv } from "@/lib/player-cv";

// The fixed attribute set shown on every profile (matches the Figma + the
// registration form). Missing values render as 0 rather than hiding the row.
const DEFAULT_ATTRIBUTES = [
  "Pace", "Defending", "Passing", "Crossing", "Dribbling",
  "Vision", "Positioning", "Tackling", "Shooting", "Stamina",
];

// ─── Helpers ────────────────────────────────────────────────────────────────────

function ageFromDob(dob?: string): number | null {
  if (!dob) return null;
  const d = new Date(dob);
  if (Number.isNaN(d.getTime())) return null;
  const now = new Date();
  let age = now.getFullYear() - d.getFullYear();
  const m = now.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < d.getDate())) age--;
  return age;
}

function formatDob(dob?: string): string | null {
  if (!dob) return null;
  const d = new Date(dob);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

function alpha2ForCountry(name?: string): string | null {
  if (!name) return null;
  const match = countries.all.find(
    (c) => c.name?.toLowerCase() === name.toLowerCase() && c.alpha2,
  );
  return match?.alpha2 ? match.alpha2.toLowerCase() : null;
}

// ─── Primitives ───────────────────────────────────────────────────────────────

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-[16px] border border-lp-border bg-lp-bg-card ${className}`}>
      {children}
    </div>
  );
}

function CardHeader({ icon: Icon, title, right }: {
  icon: React.ElementType; title: string; right?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3 px-5 pt-5 pb-3">
      <div className="flex items-center gap-2">
        <Icon className="h-4 w-4 text-brand-gold-main" />
        <h3 className="text-[12px] font-bold uppercase tracking-[0.1em] text-lp-text-heading">
          {title}
        </h3>
      </div>
      {right}
    </div>
  );
}

function InfoRow({ label, value, accent = false }: {
  label: string; value: React.ReactNode; accent?: boolean;
}) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-lp-border last:border-0">
      <span className="text-[13px] text-lp-text-subtle">{label}</span>
      <span className={`text-[13px] font-semibold ${accent ? "text-brand-gold-main" : "text-lp-text-heading"}`}>
        {value}
      </span>
    </div>
  );
}

// A header stat tile (Age, DOB, …) with an icon + label + value.
function StatTile({ icon: Icon, label, value, accent = false }: {
  icon: React.ElementType; label: string; value: React.ReactNode; accent?: boolean;
}) {
  return (
    <div className="flex items-start gap-2.5 rounded-[12px] border border-lp-border bg-lp-bg-alt px-3.5 py-3">
      <Icon className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-gold-main" />
      <div className="min-w-0">
        <p className="text-[10px] uppercase tracking-[0.08em] text-lp-text-subtle">{label}</p>
        <p className={`truncate text-[14px] font-bold ${accent ? "text-brand-gold-main" : "text-lp-text-heading"}`}>
          {value}
        </p>
      </div>
    </div>
  );
}

// 0–10 attribute bar. The track uses a translucent neutral (not lp-bg-alt,
// which is identical to the card colour in dark mode) so it stays visible in
// both themes; a minimum fill width keeps the lime bar legible at low values.
function AttrBar({ label, value }: { label: string; value: number }) {
  const pct = Math.max(0, Math.min(100, (value / 10) * 100));
  return (
    <div className="flex items-center gap-3">
      <span className="w-[88px] flex-shrink-0 text-[12px] text-lp-text-muted">{label}</span>
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-black/10 dark:bg-white/12">
        {pct > 0 && (
          <div
            className="h-full rounded-full bg-brand-gold-main"
            style={{ width: `${Math.max(pct, 4)}%` }}
          />
        )}
      </div>
      <span className="w-5 flex-shrink-0 text-right text-[12px] font-bold text-lp-text-heading">{value}</span>
    </div>
  );
}

function Stars({ value }: { value: number }) {
  return (
    <span className="inline-flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${i <= value ? "text-brand-gold-main" : "text-lp-text-subtle/40"}`}
          fill={i <= value ? "currentColor" : "none"}
        />
      ))}
    </span>
  );
}

// ─── Loading / error ────────────────────────────────────────────────────────────

function LoadingState() {
  return (
    <main className="min-h-screen bg-lp-bg flex items-center justify-center">
      <div className="flex flex-col items-center gap-4 text-lp-text-subtle">
        <Loader2 className="w-8 h-8 animate-spin text-brand-gold-main" />
        <p className="text-sm">Loading profile…</p>
      </div>
    </main>
  );
}

function ErrorState({ message }: { message: string }) {
  return (
    <main className="min-h-screen bg-lp-bg flex items-center justify-center">
      <div className="text-center space-y-4 max-w-sm px-6">
        <p className="text-brand-gold-main text-5xl font-black">404</p>
        <p className="text-lp-text-heading font-bold text-lg">Profile not found</p>
        <p className="text-lp-text-subtle text-sm">{message}</p>
        <Link href="/" className="inline-block mt-4 text-sm text-brand-gold-main hover:underline">
          ← Back to homepage
        </Link>
      </div>
    </main>
  );
}

// ─── Data normalisation ─────────────────────────────────────────────────────────

// The registration POST response uses raw column names (profile_photo, …) while
// the admin GET returns the *_url variants. Accept either so a profile renders
// correctly whether it came from sessionStorage or the API.
function normalizePlayer(raw: Record<string, unknown>): ApiPlayer {
  const pick = (urlKey: string, rawKey: string) =>
    (raw[urlKey] as string | undefined) ?? (raw[rawKey] as string | undefined) ?? undefined;
  return {
    ...(raw as unknown as ApiPlayer),
    profile_photo_url: pick("profile_photo_url", "profile_photo"),
    action_photo_url: pick("action_photo_url", "action_photo"),
    passport_document_url: pick("passport_document_url", "passport_document"),
    medical_certificate_url: pick("medical_certificate_url", "medical_certificate"),
    player_cv_url: pick("player_cv_url", "player_cv"),
    training_club_reference_url: pick("training_club_reference_url", "training_club_reference"),
  };
}

// ─── Main ─────────────────────────────────────────────────────────────────────

export default function PlayerProfileClient({ id }: { id: string }) {
  const router = useRouter();
  const [player, setPlayer] = useState<ApiPlayer | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);
  const [seasonIdx, setSeasonIdx] = useState(0);
  const [photoError, setPhotoError] = useState(false);

  useEffect(() => {
    getPlayerById(id)
      .then((p) => setPlayer(normalizePlayer(p as unknown as Record<string, unknown>)))
      .catch(() => setError("This player profile could not be loaded."))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDownloadCv = async () => {
    if (!player) return;
    setDownloading(true);
    try {
      await downloadPlayerCv(player);
    } catch (err) {
      console.error("CV download failed", err);
      toast.error("Could not generate CV. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const name = player ? `${player.first_name} ${player.last_name}`.trim() : "Player";
    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({ title: `${name} · Golafly`, url });
      } else {
        await navigator.clipboard.writeText(url);
        toast.success("Profile link copied to clipboard");
      }
    } catch {
      /* user dismissed the share sheet — ignore */
    }
  };

  const flag = useMemo(() => alpha2ForCountry(player?.nationality), [player?.nationality]);

  if (loading) return <LoadingState />;
  if (error || !player) return <ErrorState message={error ?? "Player not found."} />;

  const fullName = `${player.first_name} ${player.last_name}`.trim();
  const initials = `${player.first_name?.[0] ?? ""}${player.last_name?.[0] ?? ""}`;
  const age = ageFromDob(player.date_of_birth);
  const positions = [player.primary_position, player.secondary_position].filter(Boolean) as string[];
  const playerStatus = player.player_status ?? "Available for Trials";

  // Video highlights — featured clip + the rest as thumbnails.
  const videos = player.highlight_videos?.length
    ? player.highlight_videos
    : player.highlight_video_url
      ? [{ title: "Main Highlight Video", url: player.highlight_video_url, is_main: true }]
      : [];
  const mainVideo = videos.find((v) => v.is_main) ?? videos[0]; // may be undefined
  const thumbVideos = videos.filter((v) => v !== mainVideo);

  // Career statistics — always render the section; default every stat to 0.
  const season = player.season_stats?.[seasonIdx];
  const seasonLabel = season?.season ?? "Current Season";
  const careerRows: [string, React.ReactNode][] = [
    ["Appearances", season?.appearances ?? 0],
    ["Goals", season?.goals ?? 0],
    ["Assists", season?.assists ?? 0],
    ["Clean Sheets", season?.clean_sheets ?? 0],
    ["Minutes Played", (season?.minutes_played ?? 0).toLocaleString()],
    ["Yellow Cards", season?.yellow_cards ?? 0],
    ["Red Cards", season?.red_cards ?? 0],
  ];

  // Physical bars — always shown, default 0.
  const physBars = [
    { label: "Strength", value: player.strength ?? 0 },
    { label: "Stamina", value: player.stamina ?? 0 },
    { label: "Agility", value: player.agility ?? 0 },
  ];

  // Attributes — fixed set in a fixed order; missing → 0. Any extra attributes
  // the backend sends that aren't in the default set are appended.
  const attrMap = new Map((player.attributes ?? []).map((a) => [a.label, a.value]));
  const attributes = [
    ...DEFAULT_ATTRIBUTES.map((label) => ({ label, value: attrMap.get(label) ?? 0 })),
    ...(player.attributes ?? []).filter((a) => !DEFAULT_ATTRIBUTES.includes(a.label)),
  ];

  const achievements = player.achievements ?? [];

  return (
    <main className="bg-lp-bg text-lp-text min-h-screen pb-16">
      <div className="container-custom px-custom pt-28 md:pt-32">

        {/* ── Top action bar ───────────────────────────────────────────── */}
        <div className="mb-5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 text-[13px] font-medium text-lp-text-muted transition hover:text-lp-text-heading"
          >
            <ArrowLeft className="h-4 w-4" /> Back to players
          </button>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleDownloadCv}
              disabled={downloading}
              className="inline-flex items-center gap-2 rounded-[10px] border border-lp-border bg-lp-bg-card px-4 py-2 text-[12px] font-bold text-lp-text-heading transition hover:border-brand-gold-main/40 disabled:opacity-60"
            >
              {downloading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Download className="h-3.5 w-3.5" />}
              {downloading ? "Preparing…" : "Download CV"}
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 rounded-[10px] bg-brand-gold-main px-4 py-2 text-[12px] font-bold text-black transition hover:brightness-95"
            >
              <Share2 className="h-3.5 w-3.5" /> Share Profile
            </button>
          </div>
        </div>

        {/* ── Header card ──────────────────────────────────────────────── */}
        <Card className="overflow-hidden p-5 md:p-6">
          <div className="flex flex-col gap-6 lg:flex-row">
            {/* Photo */}
            <div className="relative h-[150px] w-[150px] flex-shrink-0 overflow-hidden rounded-[14px] border-2 border-brand-gold-main bg-lp-bg-alt">
              {player.profile_photo_url && !photoError ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={player.profile_photo_url}
                  alt={fullName}
                  className="h-full w-full object-cover"
                  onError={() => setPhotoError(true)}
                />
              ) : (
                <span className="flex h-full w-full items-center justify-center text-4xl font-black text-brand-gold-main/70 select-none">
                  {initials}
                </span>
              )}
            </div>

            {/* Identity + stats */}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight text-lp-text-heading md:text-[32px]">
                  {fullName}
                </h1>
                {player.verified !== false && (
                  <BadgeCheck className="h-6 w-6 flex-shrink-0 text-brand-gold-main" />
                )}
              </div>

              {positions.length > 0 && (
                <p className="mt-1 text-[15px] font-semibold text-brand-gold-main">
                  {positions.join("  •  ")}
                </p>
              )}

              <div className="mt-2 flex items-center gap-2 text-[13px] text-lp-text-muted">
                {flag && <CircleFlag countryCode={flag} className="h-4 w-4" />}
                <span>{player.nationality}</span>
              </div>

              {/* Stat grid — the single source of truth for these values. */}
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                <StatTile icon={CalendarDays} label="Age" value={age != null ? age : "—"} />
                <StatTile icon={CalendarDays} label="Date of Birth" value={formatDob(player.date_of_birth) ?? "—"} />
                <StatTile icon={Ruler} label="Height" value={player.height_cm != null ? `${player.height_cm} cm` : "—"} />
                <StatTile icon={Weight} label="Weight" value={player.weight_kg != null ? `${player.weight_kg} kg` : "—"} />
                <StatTile icon={Footprints} label="Preferred Foot" value={player.preferred_foot || "—"} />
                <StatTile icon={Hash} label="Jersey Number" value={player.jersey_number ? player.jersey_number : "—"} />
                <StatTile icon={CircleDot} label="Player Status" value={playerStatus} accent />
                <StatTile icon={BarChart3} label="Level" value={player.current_level || "—"} />
              </div>
            </div>
          </div>
        </Card>

        {/* ── Body grid ───────────────────────────────────────────────── */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">

          {/* Left column */}
          <div className="space-y-6">

            {/* Football Profile — repeated values (foot/jersey/level/status)
                live in the header strip above, so they're intentionally
                omitted here to avoid duplication. */}
            <Card>
              <CardHeader icon={ShieldCheck} title="Football Profile" />
              <div className="px-5 pb-5">
                {player.current_club_academy && <InfoRow label="Current Club" value={player.current_club_academy} />}
                {player.primary_position && <InfoRow label="Primary Position" value={<span className="rounded-md border border-brand-gold-main/30 bg-brand-gold-main/10 px-2 py-0.5 text-brand-gold-main">{player.primary_position}</span>} />}
                {player.secondary_position && <InfoRow label="Secondary Position" value={<span className="rounded-md border border-brand-gold-main/30 bg-brand-gold-main/10 px-2 py-0.5 text-brand-gold-main">{player.secondary_position}</span>} />}
                {player.passport_number && <InfoRow label="Passport" value={player.passport_number} />}
                {player.nationality && <InfoRow label="Nationality" value={player.nationality} />}
                {player.languages?.length ? <InfoRow label="Languages" value={player.languages.join(", ")} /> : null}
              </div>
            </Card>

            {/* Physical Profile */}
            <Card>
              <CardHeader icon={Activity} title="Physical Profile" />
              <div className="space-y-2.5 px-5 pb-5">
                <InfoRow label="Height" value={player.height_cm != null ? `${player.height_cm} cm` : "—"} />
                <InfoRow label="Weight" value={player.weight_kg != null ? `${player.weight_kg} kg` : "—"} />
                <InfoRow label="Top Speed" value={player.top_speed_kmh != null ? `${player.top_speed_kmh} km/h` : "—"} />
                <div className="space-y-2.5 pt-2">
                  {physBars.map((b) => <AttrBar key={b.label} label={b.label} value={b.value} />)}
                </div>
              </div>
            </Card>

            {/* Career Statistics */}
            <Card>
              <CardHeader
                icon={BarChart3}
                title="Career Statistics"
                right={
                  player.season_stats && player.season_stats.length > 1 ? (
                    <select
                      value={seasonIdx}
                      onChange={(e) => setSeasonIdx(Number(e.target.value))}
                      className="rounded-md border border-lp-border bg-lp-bg-alt px-2 py-1 text-[12px] text-lp-text-heading outline-none"
                    >
                      {player.season_stats.map((s, i) => (
                        <option key={s.season} value={i}>{s.season} Season</option>
                      ))}
                    </select>
                  ) : (
                    <span className="text-[12px] text-lp-text-subtle">{seasonLabel} Season</span>
                  )
                }
              />
              <div className="grid grid-cols-3 items-stretch gap-2.5 px-5 pb-5 sm:grid-cols-4">
                {careerRows.map(([label, v]) => (
                  <div key={label} className="flex flex-col items-center rounded-[12px] border border-lp-border bg-lp-bg-alt px-3 py-3 text-center">
                    {/* Fixed-height number row keeps every value on the same baseline,
                        even when a two-word label wraps to a second line below. */}
                    <p className="flex h-8 items-center text-[22px] font-bold leading-none text-lp-text-heading">{v}</p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.06em] text-lp-text-subtle">{label}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Goals with Golafly */}
            <Card>
              <CardHeader icon={Target} title="Goals with Golafly" />
              <div className="grid grid-cols-1 gap-4 px-5 pb-5 sm:grid-cols-2">
                {player.goals_with_golafly?.length ? (
                  <ul className="space-y-2">
                    {player.goals_with_golafly.map((g) => (
                      <li key={g} className="flex items-start gap-2 text-[13px] text-lp-text-muted">
                        <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-gold-main" />
                        {g}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[13px] text-lp-text-subtle">No goals added yet.</p>
                )}
                <div className="rounded-[12px] border border-lp-border bg-lp-bg-alt p-3.5">
                  <InfoRow label="Preferred Country" value={player.preferred_country || "—"} />
                  <InfoRow label="Preferred League" value={player.preferred_league || "—"} />
                  <InfoRow label="Preferred Club Type" value={player.preferred_club_type || "—"} />
                  <InfoRow label="Career Level Goal" value={player.career_level_goal || "—"} />
                </div>
              </div>
            </Card>
          </div>

          {/* Right column */}
          <div className="space-y-6">

            {/* Video Highlights */}
            <Card>
              <CardHeader icon={PlayCircle} title="Video Highlights" />
              <div className="px-5 pb-5">
                {mainVideo ? (
                  <a
                    href={mainVideo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-[12px] border border-lp-border bg-lp-bg-alt"
                  >
                    {(mainVideo.thumbnail_url || player.action_photo_url) && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={mainVideo.thumbnail_url || player.action_photo_url}
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    )}
                    <div className="absolute inset-0 bg-black/30" />
                    <div className="relative rounded-full border border-brand-gold-main/50 bg-black/50 p-4 backdrop-blur-sm transition group-hover:scale-110">
                      <PlayCircle className="h-9 w-9 text-brand-gold-main" />
                    </div>
                    <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[12px] font-semibold text-white">
                      <span className="truncate">{mainVideo.title}</span>
                      {mainVideo.duration && <span>{mainVideo.duration}</span>}
                    </div>
                  </a>
                ) : (
                  <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-[12px] border border-dashed border-lp-border bg-lp-bg-alt text-lp-text-subtle">
                    <PlayCircle className="h-9 w-9 opacity-40" />
                    <span className="text-[13px]">No highlight video yet</span>
                  </div>
                )}

                {thumbVideos.length > 0 && (
                  <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {thumbVideos.slice(0, 4).map((v) => (
                      <a
                        key={v.url + v.title}
                        href={v.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group relative flex aspect-video items-end overflow-hidden rounded-[10px] border border-lp-border bg-lp-bg-alt p-2"
                      >
                        {v.thumbnail_url && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={v.thumbnail_url} alt="" className="absolute inset-0 h-full w-full object-cover" />
                        )}
                        <div className="absolute inset-0 bg-black/35 transition group-hover:bg-black/20" />
                        <div className="relative flex w-full items-center justify-between text-[10px] font-semibold text-white">
                          <span className="truncate">{v.title}</span>
                          {v.duration && <span className="flex-shrink-0">{v.duration}</span>}
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </Card>

            {/* Player Attributes */}
            <Card>
              <CardHeader icon={BarChart3} title="Player Attributes" />
              <div className="grid grid-cols-1 gap-x-8 gap-y-3 px-5 pb-5 sm:grid-cols-2">
                {attributes.map((a) => <AttrBar key={a.label} label={a.label} value={a.value} />)}
              </div>
            </Card>

            {/* Achievements */}
            <Card>
              <CardHeader icon={Trophy} title="Achievements" />
              <div className="px-5 pb-5">
                {achievements.length ? (
                  achievements.map((a) => (
                    <div key={a.title + (a.year ?? "")} className="flex items-center justify-between border-b border-lp-border py-2.5 last:border-0">
                      <span className="flex items-center gap-2.5 text-[13px] text-lp-text-heading">
                        <Trophy className="h-4 w-4 text-brand-gold-main" /> {a.title}
                      </span>
                      {a.year && <span className="text-[12px] font-semibold text-lp-text-subtle">{a.year}</span>}
                    </div>
                  ))
                ) : (
                  <p className="text-[13px] text-lp-text-subtle">No achievements added yet.</p>
                )}
              </div>
            </Card>

            {/* Contact Information */}
            <Card>
              <CardHeader icon={Users} title="Contact Information" />
              <div className="grid grid-cols-1 gap-5 px-5 pb-5 sm:grid-cols-2">
                {/* Player */}
                <div className="space-y-2.5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-lp-text-subtle">Player</p>
                  {player.email && (
                    <a href={`mailto:${player.email}`} className="flex items-center gap-2.5 text-[13px] text-lp-text-muted hover:text-lp-text-heading">
                      <Mail className="h-4 w-4 flex-shrink-0 text-brand-gold-main" />
                      <span className="break-all">{player.email}</span>
                    </a>
                  )}
                  {player.phone && (
                    <div className="flex items-center gap-2.5 text-[13px] text-lp-text-muted">
                      <Phone className="h-4 w-4 flex-shrink-0 text-brand-gold-main" /> {player.phone}
                    </div>
                  )}
                  {(player.city || player.country_of_residence) && (
                    <div className="flex items-center gap-2.5 text-[13px] text-lp-text-muted">
                      <MapPin className="h-4 w-4 flex-shrink-0 text-brand-gold-main" />
                      {[player.city, player.country_of_residence].filter(Boolean).join(", ")}
                    </div>
                  )}
                </div>

                {/* Parent / Agent */}
                <div className="space-y-4">
                  {(player.guardian_name || player.guardian_phone) && (
                    <div className="space-y-2.5">
                      <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-lp-text-subtle">Parent / Guardian</p>
                      {player.guardian_name && (
                        <div className="flex items-center gap-2.5 text-[13px] text-lp-text-muted">
                          <Users className="h-4 w-4 flex-shrink-0 text-brand-gold-main" /> {player.guardian_name}
                        </div>
                      )}
                      {player.guardian_phone && (
                        <div className="flex items-center gap-2.5 text-[13px] text-lp-text-muted">
                          <Phone className="h-4 w-4 flex-shrink-0 text-brand-gold-main" /> {player.guardian_phone}
                        </div>
                      )}
                    </div>
                  )}
                  {(player.agent_name || player.agent_phone || player.agent_email) && (
                    <div className="space-y-2.5">
                      <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-lp-text-subtle">Agent (if any)</p>
                      {player.agent_name && (
                        <div className="flex items-center gap-2.5 text-[13px] text-lp-text-muted">
                          <Users className="h-4 w-4 flex-shrink-0 text-brand-gold-main" /> {player.agent_name}
                        </div>
                      )}
                      {player.agent_phone && (
                        <div className="flex items-center gap-2.5 text-[13px] text-lp-text-muted">
                          <Phone className="h-4 w-4 flex-shrink-0 text-brand-gold-main" /> {player.agent_phone}
                        </div>
                      )}
                      {player.agent_email && (
                        <a href={`mailto:${player.agent_email}`} className="flex items-center gap-2.5 text-[13px] text-lp-text-muted hover:text-lp-text-heading">
                          <Mail className="h-4 w-4 flex-shrink-0 text-brand-gold-main" />
                          <span className="break-all">{player.agent_email}</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* ── About ───────────────────────────────────────────────────── */}
        {player.additional_notes && (
          <Card className="mt-6">
            <CardHeader icon={LanguagesIcon} title="About" />
            <p className="px-5 pb-5 text-[14px] leading-[24px] text-lp-text-muted whitespace-pre-wrap">
              {player.additional_notes}
            </p>
          </Card>
        )}

        {/* ── Scout Notes (admin/scout-populated) ─────────────────────── */}
        <Card className="mt-6 border-brand-gold-main/20">
          <CardHeader
            icon={ClipboardCheck}
            title="Scout Notes (For Scouts Only)"
            right={
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-gold-main/30 bg-brand-gold-main/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-brand-gold-main">
                <ShieldCheck className="h-3.5 w-3.5" /> {player.overall_recommendation ?? "Pending Review"}
              </span>
            }
          />
          <div className="grid grid-cols-1 gap-5 px-5 pb-5 lg:grid-cols-[auto_1fr]">
            <div className="grid grid-cols-2 gap-x-8 gap-y-2.5">
              {([
                ["Technical Rating", player.scout_technical_rating ?? 0],
                ["Tactical Rating", player.scout_tactical_rating ?? 0],
                ["Physical Rating", player.scout_physical_rating ?? 0],
                ["Mental Rating", player.scout_mental_rating ?? 0],
              ] as const).map(([label, v]) => (
                <div key={label} className="flex items-center justify-between gap-4">
                  <span className="text-[12px] text-lp-text-subtle">{label}</span>
                  <Stars value={v} />
                </div>
              ))}
            </div>
            <p className="rounded-[12px] border border-lp-border bg-lp-bg-alt p-3.5 text-[13px] leading-[22px] text-lp-text-muted">
              {player.scout_notes || "No scout notes yet. Our scouting team will add an assessment after evaluating this player."}
            </p>
          </div>
        </Card>
      </div>
    </main>
  );
}
