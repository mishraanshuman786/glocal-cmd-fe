
"use client";

import { Search, RefreshCw } from "lucide-react";

import { CustomSelect } from "@/components/ui/custom-select";

interface EnquiryTypeFiltersProps {
  search: string;
  status: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onRefresh: () => void;
  isFetching: boolean;
}

const STATUS_OPTIONS = [
  {
    label: "All status",
    value: "ALL",
  },
  {
    label: "Active",
    value: "ACTIVE",
  },
  {
    label: "Inactive",
    value: "INACTIVE",
  },
];

export function EnquiryTypeFilters({
  search,
  status,
  onSearchChange,
  onStatusChange,
  onRefresh,
  isFetching,
}: EnquiryTypeFiltersProps) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-3">
      {/* Search */}
      <div className="relative min-w-[220px] flex-1">
        <Search
          size={17}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94a3b8]"
        />

        <input
          type="text"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search type..."
          className="h-11 w-full rounded-xl border border-[#d3dfeb] bg-white pl-10 pr-4 text-sm text-[#263746] outline-none transition focus:border-[#1685c7] focus:ring-2 focus:ring-[#1685c7]/10"
        />
      </div>

      {/* Status Filter */}
      <div className="w-[150px] shrink-0">
        <CustomSelect
          options={STATUS_OPTIONS}
          value={status}
          onChange={onStatusChange}
          placeholder="All status"
          ariaLabel="Filter by enquiry type status"
        />
      </div>

      {/* Refresh */}
      <button
        type="button"
        onClick={onRefresh}
        disabled={isFetching}
        title="Refresh"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#d3dfeb] text-[#64748b] transition hover:bg-[#f8fafc] disabled:opacity-50"
      >
        <RefreshCw
          size={17}
          className={isFetching ? "animate-spin" : ""}
        />
      </button>
    </div>
  );
}
