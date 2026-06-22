"use client";

import React from "react";
import { Search, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface SearchFilterBarProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  placeholder?: string;
  /** Extra buttons (Date Range, Filter, etc.) rendered after the search input */
  filterButtons?: React.ReactNode;
  /** Active filter chip labels */
  activeFilters?: string[];
  /** Called when a chip's X is clicked */
  onRemoveFilter?: (filter: string) => void;
}

export function SearchFilterBar({
  searchValue,
  onSearchChange,
  placeholder = "Search...",
  filterButtons,
  activeFilters,
  onRemoveFilter,
}: SearchFilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Search input */}
      <div className="relative flex-1 min-w-50 max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-dash-text-dim" />
        <input
          type="text"
          placeholder={placeholder}
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full h-9 pl-9 pr-3 rounded-md bg-dash-surface border border-dash-border text-sm text-dash-text placeholder:text-dash-text-dim focus:outline-none focus:ring-1 focus:ring-dash-gold/40"
        />
      </div>

      {filterButtons}
    </div>
  );
}
