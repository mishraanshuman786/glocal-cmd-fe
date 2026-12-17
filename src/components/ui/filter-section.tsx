
"use client";

import { Search, RefreshCw } from "lucide-react";

import { CustomSelect } from "@/components/ui/custom-select";

export type FilterStatus = "" | "ACTIVE" | "INACTIVE";

interface FilterProps {
  search: string;
  status: FilterStatus;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: FilterStatus) => void;
  onRefresh: () => void;
  isRefreshing: boolean;
  searchPlaceholder?: string;
  statusOptions?: {
    label: string;
    value: string;
  }[];
  refreshTitle?: string;
}

const DEFAULT_STATUS_OPTIONS = [
  { label: "All status", value: "" },
  { label: "Active", value: "ACTIVE" },
  { label: "Inactive", value: "INACTIVE" },
];

export function FilterSection({
  search,
  status,
  onSearchChange,
  onStatusChange,
  onRefresh,
  isRefreshing,
  searchPlaceholder = "Search...",
  statusOptions = DEFAULT_STATUS_OPTIONS,
  refreshTitle = "Refresh",
}: FilterProps) {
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
          placeholder={searchPlaceholder}
          className="h-11 w-full rounded-xl border border-[#d3dfeb] bg-white pl-10 pr-4 text-sm text-[#263746] outline-none transition focus:border-[#1685c7] focus:ring-2 focus:ring-[#1685c7]/10"
        />
      </div>

      {/* Status */}
      <div className="w-[150px] shrink-0">
        <CustomSelect
          options={statusOptions}
          value={status}
          onChange={(value) =>
            onStatusChange(value as FilterStatus)
          }
          placeholder="All status"
          ariaLabel="Filter by status"
        />
      </div>

      {/* Refresh */}
      <button
        type="button"
        onClick={onRefresh}
        disabled={isRefreshing}
        title={refreshTitle}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#d3dfeb] text-[#64748b] transition hover:bg-[#f8fafc] disabled:opacity-50"
      >
        <RefreshCw
          size={17}
          className={isRefreshing ? "animate-spin" : ""}
        />
      </button>
    </div>
  );
}

// Backward-compatible alias
export const FilterSections = FilterSection;
