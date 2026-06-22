import { jsPDF } from "jspdf";
import type { ApiPlayer } from "@/services/players";

// ─── Brand palette ──────────────────────────────────────────────────────────────
const LIME: [number, number, number] = [183, 255, 0];
const INK: [number, number, number] = [11, 13, 12];
const DARK: [number, number, number] = [26, 30, 27];
const MUTED: [number, number, number] = [108, 118, 104];
const LINE: [number, number, number] = [225, 228, 220];
const TRACK: [number, number, number] = [233, 236, 228];
const WHITE: [number, number, number] = [255, 255, 255];
const PANEL: [number, number, number] = [246, 247, 242];

const LOGO_URL = "/golafly/logo.png";

// Matches the profile page + registration so the CV is never empty.
const DEFAULT_ATTRIBUTES = [
  "Pace", "Defending", "Passing", "Crossing", "Dribbling",
  "Vision", "Positioning", "Tackling", "Shooting", "Stamina",
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Fetch an image and return a data URL + natural dimensions. Cross-origin
 *  images are routed through our own /api/image-proxy so the browser can read
 *  their bytes even when the remote host omits CORS headers. */
async function loadImage(
  url: string,
): Promise<{ dataUrl: string; fmt: "PNG" | "JPEG" } | null> {
  const sameOrigin =
    url.startsWith("/") ||
    (typeof window !== "undefined" && url.startsWith(window.location.origin));
  const fetchUrl = sameOrigin ? url : `/api/image-proxy?url=${encodeURIComponent(url)}`;
  try {
    const res = await fetch(fetchUrl, { mode: "cors" });
    if (!res.ok) return null;
    const blob = await res.blob();
    if (!blob.type.startsWith("image/")) return null;
    const dataUrl: string = await new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(r.result as string);
      r.onerror = reject;
      r.readAsDataURL(blob);
    });
    const fmt = /image\/jpe?g/.test(blob.type) ? "JPEG" : "PNG";
    return { dataUrl, fmt };
  } catch {
    return null;
  }
}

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

function fmtDate(dob?: string): string {
  if (!dob) return "—";
  const d = new Date(dob);
  if (Number.isNaN(d.getTime())) return dob;
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

// ─── Generator ──────────────────────────────────────────────────────────────────

/**
 * Build and download a branded player CV PDF entirely on the frontend, from the
 * data we already have — no backend round-trip. Renders every section even when
 * empty (bars/stats default to 0) so the document always reads as a full CV.
 */
export async function downloadPlayerCv(player: ApiPlayer): Promise<void> {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const PW = doc.internal.pageSize.getWidth(); // 210
  const PH = doc.internal.pageSize.getHeight(); // 297
  const MX = 14;
  const CW = PW - MX * 2;

  const fullName = `${player.first_name} ${player.last_name}`.trim();
  const [logo, photo] = await Promise.all([
    loadImage(LOGO_URL),
    player.profile_photo_url ? loadImage(player.profile_photo_url) : Promise.resolve(null),
  ]);

  let y = 0;

  // ── Header band ───────────────────────────────────────────────────────────
  const HEADER_H = 52;
  doc.setFillColor(...INK);
  doc.rect(0, 0, PW, HEADER_H, "F");
  doc.setFillColor(...LIME);
  doc.rect(0, HEADER_H, PW, 1.4, "F");

  const photoSize = 32;
  if (photo) {
    const px = PW - MX - photoSize;
    doc.setFillColor(...LIME);
    doc.roundedRect(px - 1, 9, photoSize + 2, photoSize + 2, 2.6, 2.6, "F");
    doc.addImage(photo.dataUrl, photo.fmt, px, 10, photoSize, photoSize, undefined, "FAST");
  }

  if (logo) {
    const lw = 26;
    doc.addImage(logo.dataUrl, logo.fmt, MX, 9, lw, 9, undefined, "FAST");
  } else {
    doc.setTextColor(...LIME);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(15);
    doc.text("GOLAFLY", MX, 16);
  }

  doc.setTextColor(...WHITE);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(21);
  doc.text(fullName.toUpperCase(), MX, 31);

  const positions = [player.primary_position, player.secondary_position].filter(Boolean).join("   •   ");
  doc.setTextColor(...LIME);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  if (positions) doc.text(positions, MX, 39);

  doc.setTextColor(195, 200, 192);
  doc.setFontSize(8.5);
  const subline = [player.nationality, player.current_club_academy].filter(Boolean).join("    |    ");
  if (subline) doc.text(subline, MX, 45);

  // ── Quick-fact chips strip ──────────────────────────────────────────────────
  y = HEADER_H + 8;
  const age = ageFromDob(player.date_of_birth);
  const chips: [string, string][] = [
    ["AGE", age != null ? String(age) : "—"],
    ["STATUS", player.player_status ?? "Available for Trials"],
    ["LEVEL", player.current_level || "—"],
    ["FOOT", player.preferred_foot || "—"],
  ];
  const chipGap = 3;
  const chipW = (CW - chipGap * (chips.length - 1)) / chips.length;
  chips.forEach(([label, val], i) => {
    const x = MX + i * (chipW + chipGap);
    doc.setFillColor(...PANEL);
    doc.setDrawColor(...LINE);
    doc.roundedRect(x, y, chipW, 13, 2, 2, "FD");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.5);
    doc.setTextColor(...MUTED);
    doc.text(label, x + 3, y + 4.6);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...INK);
    doc.text(doc.splitTextToSize(val, chipW - 6)[0], x + 3, y + 9.8);
  });
  y += 13 + 9;

  // ── Layout helpers ──────────────────────────────────────────────────────────
  const ensure = (need: number) => {
    if (y + need > PH - 14) { doc.addPage(); y = 16; }
  };

  const sectionTitle = (label: string) => {
    ensure(12);
    doc.setFillColor(...LIME);
    doc.rect(MX, y - 3.4, 3, 4.6, "F");
    doc.setTextColor(...INK);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text(label.toUpperCase(), MX + 5, y);
    doc.setDrawColor(...LINE);
    doc.setLineWidth(0.3);
    doc.line(MX, y + 2.6, PW - MX, y + 2.6);
    y += 9;
  };

  const kvGrid = (rows: [string, string | undefined][]) => {
    const clean = rows.filter(([, v]) => v != null && v !== "");
    const colW = CW / 2;
    for (let i = 0; i < clean.length; i += 2) {
      ensure(10);
      for (let c = 0; c < 2; c++) {
        const item = clean[i + c];
        if (!item) continue;
        const x = MX + c * colW;
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);
        doc.setTextColor(...MUTED);
        doc.text(item[0], x, y);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(9.5);
        doc.setTextColor(...DARK);
        doc.text(doc.splitTextToSize(String(item[1]), colW - 6)[0], x, y + 4.4);
      }
      y += 10;
    }
    y += 2;
  };

  // Bars laid out in two columns (label | track | value).
  const barGrid = (rows: { label: string; value: number }[], max = 10) => {
    const colW = CW / 2;
    const labelW = 26;
    const valW = 8;
    const half = Math.ceil(rows.length / 2);
    for (let i = 0; i < half; i++) {
      ensure(7);
      for (let c = 0; c < 2; c++) {
        const r = rows[i + c * half];
        if (!r) continue;
        const x0 = MX + c * colW;
        const barX = x0 + labelW;
        const barW = colW - labelW - valW - 4;
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);
        doc.setTextColor(...DARK);
        doc.text(doc.splitTextToSize(r.label, labelW - 1)[0], x0, y + 1.4);
        doc.setFillColor(...TRACK);
        doc.roundedRect(barX, y - 0.6, barW, 2.2, 1.1, 1.1, "F");
        const pct = Math.max(0, Math.min(1, r.value / max));
        if (pct > 0) {
          doc.setFillColor(...LIME);
          doc.roundedRect(barX, y - 0.6, Math.max(barW * pct, 2.2), 2.2, 1.1, 1.1, "F");
        }
        doc.setFont("helvetica", "bold");
        doc.setFontSize(8);
        doc.setTextColor(...INK);
        doc.text(`${r.value}`, x0 + colW - 4, y + 1.4, { align: "right" });
      }
      y += 7;
    }
    y += 2;
  };

  // Row(s) of stat cards (big number + caption).
  const statCards = (rows: [string, string | number][], perRow = 4) => {
    const gap = 3;
    const cardW = (CW - gap * (perRow - 1)) / perRow;
    const cardH = 17;
    for (let i = 0; i < rows.length; i += perRow) {
      ensure(cardH + 3);
      const slice = rows.slice(i, i + perRow);
      slice.forEach(([label, val], j) => {
        const x = MX + j * (cardW + gap);
        doc.setFillColor(...PANEL);
        doc.setDrawColor(...LINE);
        doc.roundedRect(x, y, cardW, cardH, 2, 2, "FD");
        doc.setFont("helvetica", "bold");
        doc.setFontSize(14);
        doc.setTextColor(...INK);
        doc.text(String(val), x + cardW / 2, y + 8, { align: "center" });
        doc.setFont("helvetica", "normal");
        doc.setFontSize(6.5);
        doc.setTextColor(...MUTED);
        doc.text(doc.splitTextToSize(label.toUpperCase(), cardW - 4)[0], x + cardW / 2, y + 13, { align: "center" });
      });
      y += cardH + gap;
    }
    y += 2;
  };

  const bullets = (items: string[]) => {
    for (const it of items) {
      ensure(6);
      doc.setFillColor(...LIME);
      doc.circle(MX + 1.2, y - 1, 0.9, "F");
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);
      doc.setTextColor(...DARK);
      const lines = doc.splitTextToSize(it, CW - 6) as string[];
      doc.text(lines, MX + 4, y);
      y += lines.length * 5 + 1;
    }
    y += 2;
  };

  const paragraph = (txt: string) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(...DARK);
    const lines = doc.splitTextToSize(txt, CW) as string[];
    ensure(lines.length * 5);
    doc.text(lines, MX, y);
    y += lines.length * 5 + 3;
  };

  // Star rating row (value out of 5).
  const ratingRow = (label: string, value: number) => {
    ensure(7);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(...DARK);
    doc.text(label, MX, y + 1.4);
    const startX = MX + 42;
    for (let i = 0; i < 5; i++) {
      const cx = startX + i * 5;
      if (i < value) doc.setFillColor(...LIME); else doc.setFillColor(...TRACK);
      doc.circle(cx, y, 1.6, "F");
    }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(...INK);
    doc.text(`${value}/5`, MX + 42 + 5 * 5 + 2, y + 1.4);
    y += 7;
  };

  // ── Player overview ───────────────────────────────────────────────────────
  sectionTitle("Player Overview");
  kvGrid([
    ["Date of Birth", fmtDate(player.date_of_birth)],
    ["Age", age != null ? `${age} years` : "—"],
    ["Nationality", player.nationality || "—"],
    ["Languages", player.languages?.join(", ") || "—"],
    ["Country of Residence", [player.city, player.country_of_residence].filter(Boolean).join(", ") || "—"],
    ["Current Club / Academy", player.current_club_academy || "—"],
    ["Preferred Foot", player.preferred_foot || "—"],
    ["Jersey Number", player.jersey_number ? `#${player.jersey_number}` : "—"],
    ["Level", player.current_level || "—"],
    ["Player Status", player.player_status ?? "Available for Trials"],
    ["Passport", player.passport_number || "—"],
  ]);

  // ── Physical profile ──────────────────────────────────────────────────────
  sectionTitle("Physical Profile");
  kvGrid([
    ["Height", player.height_cm != null ? `${player.height_cm} cm` : "—"],
    ["Weight", player.weight_kg != null ? `${player.weight_kg} kg` : "—"],
    ["Top Speed", player.top_speed_kmh != null ? `${player.top_speed_kmh} km/h` : "—"],
  ]);
  barGrid([
    { label: "Strength", value: player.strength ?? 0 },
    { label: "Stamina", value: player.stamina ?? 0 },
    { label: "Agility", value: player.agility ?? 0 },
  ]);

  // ── Attributes (full fixed set, default 0) ──────────────────────────────────
  sectionTitle("Player Attributes");
  const attrMap = new Map((player.attributes ?? []).map((a) => [a.label, a.value]));
  const attributes = [
    ...DEFAULT_ATTRIBUTES.map((label) => ({ label, value: attrMap.get(label) ?? 0 })),
    ...(player.attributes ?? []).filter((a) => !DEFAULT_ATTRIBUTES.includes(a.label)),
  ];
  barGrid(attributes);

  // ── Career statistics ─────────────────────────────────────────────────────
  const s = player.season_stats?.[0];
  sectionTitle(`Career Statistics  (${s?.season ?? "Current Season"})`);
  statCards([
    ["Appearances", s?.appearances ?? 0],
    ["Goals", s?.goals ?? 0],
    ["Assists", s?.assists ?? 0],
    ["Clean Sheets", s?.clean_sheets ?? 0],
    ["Minutes Played", (s?.minutes_played ?? 0).toLocaleString()],
    ["Yellow Cards", s?.yellow_cards ?? 0],
    ["Red Cards", s?.red_cards ?? 0],
  ]);

  // ── Achievements ──────────────────────────────────────────────────────────
  sectionTitle("Achievements");
  if (player.achievements?.length) {
    bullets(player.achievements.map((a) => (a.year ? `${a.title}  (${a.year})` : a.title)));
  } else {
    paragraph("No achievements recorded yet.");
  }

  // ── Goals & preferences ───────────────────────────────────────────────────
  sectionTitle("Goals & Preferences");
  if (player.goals_with_golafly?.length) bullets(player.goals_with_golafly);
  kvGrid([
    ["Preferred Country", player.preferred_country || "—"],
    ["Preferred League", player.preferred_league || "—"],
    ["Preferred Club Type", player.preferred_club_type || "—"],
    ["Career Level Goal", player.career_level_goal || "—"],
  ]);

  // ── Scout assessment (only when populated) ──────────────────────────────────
  const hasScout =
    player.scout_technical_rating != null || player.scout_tactical_rating != null ||
    player.scout_physical_rating != null || player.scout_mental_rating != null ||
    !!player.scout_notes || !!player.overall_recommendation;
  if (hasScout) {
    sectionTitle("Scout Assessment");
    ratingRow("Technical", player.scout_technical_rating ?? 0);
    ratingRow("Tactical", player.scout_tactical_rating ?? 0);
    ratingRow("Physical", player.scout_physical_rating ?? 0);
    ratingRow("Mental", player.scout_mental_rating ?? 0);
    y += 1;
    if (player.overall_recommendation) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      doc.setTextColor(...INK);
      doc.text(`Recommendation: ${player.overall_recommendation}`, MX, y);
      y += 7;
    }
    if (player.scout_notes) paragraph(player.scout_notes);
  }

  // ── About ─────────────────────────────────────────────────────────────────
  if (player.additional_notes) {
    sectionTitle("About");
    paragraph(player.additional_notes);
  }

  // ── Contact ───────────────────────────────────────────────────────────────
  sectionTitle("Contact Information");
  kvGrid([
    ["Email", player.email],
    ["Phone", player.phone],
    ["Location", [player.city, player.country_of_residence].filter(Boolean).join(", ") || undefined],
    ["Guardian", player.guardian_name],
    ["Guardian Phone", player.guardian_phone],
    ["Agent", player.agent_name],
    ["Agent Phone", player.agent_phone],
    ["Agent Email", player.agent_email],
  ]);

  // ── Footer ──────────────────────────────────────────────────────────────────
  const pageCount = doc.getNumberOfPages();
  for (let p = 1; p <= pageCount; p++) {
    doc.setPage(p);
    doc.setDrawColor(...LINE);
    doc.setLineWidth(0.3);
    doc.line(MX, PH - 10, PW - MX, PH - 10);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(...MUTED);
    doc.text("Generated by Golafly", MX, PH - 6);
    doc.text(`${p} / ${pageCount}`, PW - MX, PH - 6, { align: "right" });
  }

  const safeName = fullName.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") || `player-${player.id}`;
  doc.save(`${safeName}-CV.pdf`);
}
