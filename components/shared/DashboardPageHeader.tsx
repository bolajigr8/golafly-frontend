"use client";

import React from "react";

export interface StatIndicator {
  label: string;
  color: string; // Tailwind bg class, e.g. "bg-dash-amber"
}

interface DashboardPageHeaderProps {
  title: string;
  /** e.g. "348 total" */
  subtitle?: string;
  stats?: StatIndicator[];
  actions?: React.ReactNode;
}

export function DashboardPageHeader({
  title,
  subtitle,
  stats,
  actions,
}: DashboardPageHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
      <div>
        <h2 className="text-xl font-semibold text-dash-text">{title}</h2>
        {(subtitle || (stats && stats.length > 0)) && (
          <div className="flex items-center gap-3 mt-1 text-sm text-dash-text-muted flex-wrap">
            {subtitle && <span>{subtitle}</span>}
            {stats?.map((s) => (
              <React.Fragment key={s.label}>
                <span
                  className={`inline-block size-1.5 rounded-full ${s.color}`}
                />
                <span>{s.label}</span>
              </React.Fragment>
            ))}
          </div>
        )}
      </div>
      {actions && <div className="flex items-center gap-3">{actions}</div>}
    </div>
  );
}
