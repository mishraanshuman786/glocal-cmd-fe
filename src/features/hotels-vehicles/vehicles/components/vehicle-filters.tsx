
"use client";

import { RefreshCw, Search } from "lucide-react";
import { CustomSelect } from "@/components/ui/custom-select";

interface VehicleFiltersProps {
  search: string;
  status: string;
  isRefreshing: boolean;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onRefresh: () => void;
}

const statusOptions = [
  { label: "All Status", value: "ALL" },
  { label: "Active", value: "ACTIVE" },
  { label: "Inactive", value: "INACTIVE" },
];

export function VehicleFilters({
  search,
  status,
  isRefreshing,
  onSearchChange,
  onStatusChange,
  onRefresh,
}: VehicleFiltersProps) {
  return (
    <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-[#e5edf4] bg-white p-4 shadow-sm sm:flex-row sm:items-center">
      <div className="relative min-w-0 flex-1">
        <Search
          size={17}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8998a7]"
        />

        <input
          type="text"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search vehicle number, operator, city..."
          className="h-11 w-full rounded-full border border-[#d3dfeb] bg-white pl-11 pr-4 text-sm text-[#263746] outline-none transition focus:border-[#168dcc] focus:ring-2 focus:ring-[#168dcc]/10"
        />
      </div>

      <div className="w-full sm:w-48">
        <CustomSelect
          options={statusOptions}
          value={status}
          onChange={onStatusChange}
          placeholder="All Status"
          ariaLabel="Filter vehicles by status"
        />
      </div>

      <button
        type="button"
        onClick={onRefresh}
        disabled={isRefreshing}
        className="flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-[#d3dfeb] px-5 text-sm font-medium text-[#263746] transition hover:border-[#168dcc] hover:bg-[#f3f9fd] disabled:cursor-not-allowed disabled:opacity-60"
      >
        <RefreshCw
          size={16}
          className={isRefreshing ? "animate-spin" : ""}
        />
        Refresh
      </button>
    </div>
  );
}
