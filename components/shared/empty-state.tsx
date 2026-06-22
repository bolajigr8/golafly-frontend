"use client";

import { Icon } from "lucide-react";

interface EmptyStateProps {
  icon?: string;
  title: string;
  description?: string;
}

export function SubcategoryEmptyState({
  icon = "📦",
  title = "No subcategories available",
  description = "Check back soon for new subcategories to explore.",
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="text-lg font-semibold text-lp-text-heading mb-2">
        {title}
      </h3>
      <p className="text-sm text-lp-text-muted max-w-xs">{description}</p>
    </div>
  );
}

export function ProgramEmptyState({
  icon = "🎯",
  title = "No programs available",
  description = "New programs will be added soon. Contact us for more information.",
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="text-lg font-semibold text-lp-text-heading mb-2">
        {title}
      </h3>
      <p className="text-sm text-lp-text-muted max-w-xs">{description}</p>
    </div>
  );
}

export function CustomEmptyState({
  icon,
  title,
  description,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
      {icon && <div className="text-5xl mb-4">{icon}</div>}
      <h3 className="text-lg font-semibold text-lp-text-heading mb-2">
        {title}
      </h3>
      {description && (
        <p className="text-sm text-lp-text-muted max-w-xs">{description}</p>
      )}
    </div>
  );
}
