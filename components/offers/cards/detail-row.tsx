"use client";

import React from "react";

export function DetailRow({
  icon,
  label,
  value,
  highlight = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-center justify-between pb-[8px] lg:pb-[9px] border-b border-dashed border-lp-border-strong">
      <div className="flex items-center gap-[8px]">
        {icon}
        <span
          className={`text-[14px] lg:text-[15px] ${highlight ? "text-brand-gold-main" : "text-lp-text-subtle"}`}
        >
          {label}
        </span>
      </div>
      <span
        className={`text-[14px] lg:text-[15px] font-medium text-right ${highlight ? "text-brand-gold-main" : "text-lp-text-heading"}`}
      >
        {value}
      </span>
    </div>
  );
}
