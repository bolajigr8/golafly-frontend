"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface TablePaginationProps {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  /** How many leading page numbers to show before the ellipsis (default 3) */
  visiblePages?: number;
}

export function TablePagination({
  currentPage,
  totalPages,
  pageSize,
  totalItems,
  onPageChange,
  visiblePages = 3,
}: TablePaginationProps) {
  const start = (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, totalItems);

  const pages = Array.from({ length: visiblePages }, (_, i) => i + 1);

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-dash-border px-4 py-3">
      <span className="text-sm text-dash-text-dim">
        Showing {start}-{end} of {totalItems}
      </span>

      <div className="flex items-center gap-1">
        {/* Prev */}
        <button
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className="size-8 flex items-center justify-center rounded text-dash-text-dim hover:bg-white/5 disabled:opacity-30"
        >
          <ChevronLeft className="size-4" />
        </button>

        {/* Leading pages */}
        {pages.map((p) => (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            className={`size-8 flex items-center justify-center rounded text-sm ${
              currentPage === p
                ? "bg-dash-gold text-dash-bg font-semibold"
                : "text-dash-text-muted hover:bg-white/5"
            }`}
          >
            {p}
          </button>
        ))}

        {/* Ellipsis + last page (only if totalPages > visiblePages) */}
        {totalPages > visiblePages && (
          <>
            <span className="text-dash-text-dim text-sm px-1">…</span>
            <button
              onClick={() => onPageChange(totalPages)}
              className={`size-8 flex items-center justify-center rounded text-sm ${
                currentPage === totalPages
                  ? "bg-dash-gold text-dash-bg font-semibold"
                  : "text-dash-text-muted hover:bg-white/5"
              }`}
            >
              {totalPages}
            </button>
          </>
        )}

        {/* Next */}
        <button
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          className="size-8 flex items-center justify-center rounded text-dash-text-dim hover:bg-white/5 disabled:opacity-30"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
    </div>
  );
}
