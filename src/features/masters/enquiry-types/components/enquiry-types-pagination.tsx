"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface EnquiryTypesPaginationProps {
  page: number;
  totalPages: number;
  total: number;
  limit: number;
  isFetching: boolean;
  onPageChange: (page: number) => void;
}

export function EnquiryTypesPagination({
  page,
  totalPages,
  total,
  limit,
  isFetching,
  onPageChange,
}: EnquiryTypesPaginationProps) {
  const start = total === 0 ? 0 : (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e5eaf0] px-2 py-4">
      <p className="text-sm text-[#718096]">
        Showing {start}–{end} of {total}
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1 || isFetching}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#d3dfeb] text-[#64748b] hover:bg-[#f8fafc] disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Previous page"
        >
          <ChevronLeft size={17} />
        </button>

        <span className="min-w-16 text-center text-sm text-[#263746]">
          {page} / {Math.max(totalPages, 1)}
        </span>

        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages || isFetching}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#d3dfeb] text-[#64748b] hover:bg-[#f8fafc] disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Next page"
        >
          <ChevronRight size={17} />
        </button>
      </div>
    </div>
  );
}