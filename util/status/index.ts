export type StatusType =
  | "success"
  | "pending"
  | "approved"
  | "rejected"
  | "active"
  | "inactive"
  | "completed"
  | "in-progress"
  | "cancelled"
  | "draft";

export interface StatusConfig {
  bg: string;
  text: string;
  border?: string;
}

export const statusColors: Record<StatusType, StatusConfig> = {
  success: {
    bg: "bg-[rgba(16,185,129,0.1)]",
    text: "text-[#10b981]",
    border: "border-[#10b981]/20",
  },
  approved: {
    bg: "bg-[rgba(16,185,129,0.1)]",
    text: "text-[#10b981]",
    border: "border-[#10b981]/20",
  },
  completed: {
    bg: "bg-[rgba(16,185,129,0.1)]",
    text: "text-[#10b981]",
    border: "border-[#10b981]/20",
  },
  pending: {
    bg: "bg-[rgba(251,191,36,0.1)]",
    text: "text-[#fbbf24]",
    border: "border-[#fbbf24]/20",
  },
  "in-progress": {
    bg: "bg-[rgba(59,130,246,0.1)]",
    text: "text-[#3b82f6]",
    border: "border-[#3b82f6]/20",
  },
  draft: {
    bg: "bg-[rgba(122,111,96,0.1)]",
    text: "text-[#7a6f60]",
    border: "border-[#7a6f60]/20",
  },
  rejected: {
    bg: "bg-[rgba(239,68,68,0.1)]",
    text: "text-[#ef4444]",
    border: "border-[#ef4444]/20",
  },
  cancelled: {
    bg: "bg-[rgba(239,68,68,0.1)]",
    text: "text-[#ef4444]",
    border: "border-[#ef4444]/20",
  },
  inactive: {
    bg: "bg-[rgba(122,111,96,0.1)]",
    text: "text-[#7a6f60]",
    border: "border-[#7a6f60]/20",
  },
  active: {
    bg: "bg-[rgba(16,185,129,0.1)]",
    text: "text-[#10b981]",
    border: "border-[#10b981]/20",
  },
};

/**
 * Get status color configuration by status name
 */
export const getStatusColor = (status: string): StatusConfig => {
  const normalizedStatus = status
    .toLowerCase()
    .replace(/\s+/g, "-") as StatusType;
  return (
    statusColors[normalizedStatus] || {
      bg: "bg-[rgba(122,111,96,0.1)]",
      text: "text-[#7a6f60]",
      border: "border-[#7a6f60]/20",
    }
  );
};

/**
 * Get status badge classes
 */
export const getStatusBadgeClasses = (status: string): string => {
  const config = getStatusColor(status);
  return `${config.bg} ${config.text} ${config.border || ""} px-3 py-1 rounded-full text-xs font-medium border`;
};
