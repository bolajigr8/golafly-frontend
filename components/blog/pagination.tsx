"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  // Generate page numbers to show
  const pages: number[] = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className="flex justify-center gap-2.5 pt-10">
      {/* Previous */}
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="size-9 rounded flex items-center justify-center bg-lp-bg-alt hover:bg-lp-bg-alt disabled:opacity-40"
      >
        <ChevronLeft className="size-3.5 text-lp-text-heading" />
      </button>

      {pages.map((num) => (
        <button
          key={num}
          onClick={() => onPageChange(num)}
          className={`size-9 rounded flex items-center justify-center text-[14px] ${
            currentPage === num
              ? "bg-brand-gold text-black"
              : "bg-lp-bg-alt text-lp-text-heading hover:bg-lp-bg-alt"
          }`}
        >
          {num}
        </button>
      ))}

      {/* Next */}
      <button
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="size-9 rounded flex items-center justify-center bg-lp-bg-alt hover:bg-lp-bg-alt disabled:opacity-40"
      >
        <ChevronRight className="size-3.5 text-lp-text-heading" />
      </button>
    </div>
  );
}
