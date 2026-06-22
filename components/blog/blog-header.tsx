"use client";

import { Search } from "lucide-react";

interface BlogHeaderProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function BlogHeader({
  categories,
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
}: BlogHeaderProps) {
  const allCategories = ["All", ...categories];

  return (
    <div className="flex flex-col gap-10 items-center pt-10 pb-[60px] px-5">
      {/* Title */}
      <h1 className="text-brand-gold text-[32px] lg:text-[52px] font-bold text-center tracking-[3px] uppercase">
        GOLAFLY BLOG
      </h1>

      {/* Filters Row */}
      <div className="w-full max-w-[1200px] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 px-5">
        {/* Category Tabs */}
        <div className="flex gap-2 lg:gap-6 items-center flex-wrap">
          {allCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`px-4 py-1.5 rounded text-[15px] transition-colors ${
                activeCategory === cat
                  ? "bg-[#e6b810] text-[#1a1a1a] font-bold"
                  : "text-lp-text-subtle hover:text-lp-text-heading"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full lg:w-[260px]">
          <input
            type="text"
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-blog-input-bg text-lp-text placeholder:text-lp-text-subtle text-[14px] pl-5 pr-10 py-2 rounded-full focus:outline-none"
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 size-[18px] text-lp-text-subtle" />
        </div>
      </div>
    </div>
  );
}
