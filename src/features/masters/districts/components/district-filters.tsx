"use client";

import { CustomSelect } from "@/components/ui/custom-select";

import type { DistrictState } from "../types/district.types";

interface DistrictFiltersProps {
  search: string;
  stateId: string;
  status: string;
  states: DistrictState[];

  onSearchChange: (value: string) => void;
  onStateChange: (value: string) => void;
  onStatusChange: (value: string) => void;
}

const statusOptions = [
  { label: "All status", value: "ALL" },
  { label: "Active", value: "ACTIVE" },
  { label: "Inactive", value: "INACTIVE" },
];

export function DistrictFilters({
  search,
  stateId,
  status,
  states,
  onSearchChange,
  onStateChange,
  onStatusChange,
}: DistrictFiltersProps) {
  const stateOptions = [
    { label: "All states", value: "ALL" },
    ...states.map((state) => ({
      label: state.name,
      value: state.id,
    })),
  ];

  return (
    <div className="mb-5 flex flex-col gap-3 sm:flex-row">
      <input
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search district"
        className="h-11 min-w-0 flex-1 rounded-xl border border-[#d3dfeb] bg-white px-4 text-sm text-[#263746] outline-none placeholder:text-[#8b929b] transition focus:border-[#168dcc] focus:ring-2 focus:ring-blue-100"
      />

      <div className="w-full sm:w-48">
        <CustomSelect
          options={stateOptions}
          value={stateId}
          onChange={onStateChange}
          ariaLabel="Filter by state"
          placeholder="All states"
        />
      </div>

      <div className="w-full sm:w-40">
        <CustomSelect
          options={statusOptions}
          value={status}
          onChange={onStatusChange}
          ariaLabel="Filter by status"
          placeholder="All status"
        />
      </div>
    </div>
  );
}