
"use client";

interface PaginationProps {
  page: number;
  totalPages: number;
  total: number;
  limit: number;
  currentCount: number;
  onPageChange: (page: number) => void;
  isLoading?: boolean;
}

export function Pagination({
  page,
  totalPages,
  total,
  limit,
  currentCount,
  onPageChange,
  isLoading = false,
}: PaginationProps) {
  const startRecord = total === 0 ? 0 : (page - 1) * limit + 1;
  const endRecord = Math.min(page * limit, total);

  const buttonClass =
    "rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="flex flex-col gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-gray-500">
        Showing{" "}
        <span className="font-medium text-gray-700">
          {startRecord}
        </span>{" "}
        to{" "}
        <span className="font-medium text-gray-700">
          {endRecord}
        </span>{" "}
        of{" "}
        <span className="font-medium text-gray-700">
          {total}
        </span>{" "}
        records
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={page <= 1 || isLoading}
          onClick={() => onPageChange(page - 1)}
          className={buttonClass}
        >
          Previous
        </button>

        <span className="px-2 text-sm text-gray-600">
          Page {page} of {totalPages}
        </span>

        <button
          type="button"
          disabled={page >= totalPages || isLoading}
          onClick={() => onPageChange(page + 1)}
          className={buttonClass}
        >
          Next
        </button>
      </div>
    </div>
  );
}
