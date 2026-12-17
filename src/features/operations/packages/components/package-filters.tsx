
"use client";

import { FilterSection } from "@/components/ui/filter-section";

interface PackageFiltersProps {
  search: string;
  status: "" | "ACTIVE" | "INACTIVE";
  onSearchChange: (value: string) => void;
  onStatusChange: (value: "" | "ACTIVE" | "INACTIVE") => void;
  onRefresh: () => void;
  isRefreshing: boolean;
}

export function PackageFilters({
  search,
  status,
  onSearchChange,
  onStatusChange,
  onRefresh,
  isRefreshing,
}: PackageFiltersProps) {
  return (
    <FilterSection
      search={search}
      status={status}
      onSearchChange={onSearchChange}
      onStatusChange={onStatusChange}
      onRefresh={onRefresh}
      isRefreshing={isRefreshing}
      searchPlaceholder="Search packages..."
    />
  );
}
