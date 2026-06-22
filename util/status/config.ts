/* ------------------------------------------------------------------ */
/*  Dashboard-specific status config with dot indicator                */
/*  Re-exports the base ApplicationStatus type for convenience         */
/* ------------------------------------------------------------------ */

export type ApplicationStatus = "Pending" | "Review" | "Approved" | "Rejected";

export interface StatusStyle {
  /** Tailwind bg class for the dot indicator */
  dot: string;
  /** Tailwind bg class for the badge background */
  bg: string;
  /** Tailwind text class for the badge text */
  text: string;
}

export const statusConfig: Record<ApplicationStatus, StatusStyle> = {
  Pending: {
    dot: "bg-dash-amber",
    bg: "bg-dash-amber/15",
    text: "text-dash-amber",
  },
  Review: {
    dot: "bg-dash-amber",
    bg: "bg-dash-amber/15",
    text: "text-dash-amber",
  },
  Approved: {
    dot: "bg-dash-green",
    bg: "bg-dash-green/15",
    text: "text-dash-green",
  },
  Rejected: {
    dot: "bg-dash-red",
    bg: "bg-dash-red/15",
    text: "text-dash-red",
  },
};

/** Convenience getter – returns the style for a given status */
export function getStatusStyle(status: ApplicationStatus): StatusStyle {
  return statusConfig[status];
}
