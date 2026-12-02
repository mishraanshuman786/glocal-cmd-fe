"use client";

import { Search, RefreshCw } from "lucide-react";

import { CustomSelect } from "@/components/ui/custom-select";

interface VehicleTypeFiltersProps {
  search: string;
  status: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onRefresh: () => void;
  isRefreshing?: boolean;
}

const statusOptions = [
  { label: "All Status", value: "all" },
  { label: "Active", value: "true" },
  { label: "Inactive", value: "false" },
];

export function VehicleTypeFilters({
  search,
  status,
  onSearchChange,
  onStatusChange,
  onRefresh,
  isRefreshing = false,
}: VehicleTypeFiltersProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-sm">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search vehicle types..."
          className="h-10 w-full rounded-lg border border-gray-200 bg-white pl-10 pr-3 text-sm outline-none transition focus:border-[#0879bd] focus:ring-2 focus:ring-[#0879bd]/10"
        />
      </div>

      <div className="flex items-center gap-2">
        <div className="w-36">
          <CustomSelect
            options={statusOptions}
            value={status}
            onChange={onStatusChange}
            placeholder="All Status"
          />
        </div>

        <button
          type="button"
          onClick={onRefresh}
          disabled={isRefreshing}
          className="flex h-10 items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={isRefreshing ? "animate-spin" : ""}
          />
          <span className="hidden sm:inline">Refresh</span>
        </button>
      </div>
    </div>
  );
}