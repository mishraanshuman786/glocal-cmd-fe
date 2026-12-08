
"use client";

import { useQuery } from "@tanstack/react-query";

import { api } from "@/lib/axios";
import { useEnquirySources } from "@/features/masters/enquiry-sources/hooks/use-enquiry-sources";
import { CustomSelect } from "@/components/ui/custom-select";

interface StateOption {
  id: string;
  name: string;
}

interface StateResponse {
  success: boolean;
  message: string;
  data: StateOption[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

interface LeadFiltersProps {
  search: string;
  sourceId: string;
  stateId: string;
  onSearchChange: (value: string) => void;
  onSourceChange: (value: string) => void;
  onStateChange: (value: string) => void;
}

export function LeadFilters({
  search,
  sourceId,
  stateId,
  onSearchChange,
  onSourceChange,
  onStateChange,
}: LeadFiltersProps) {
  const { data: sourceResponse, isLoading: sourcesLoading } =
    useEnquirySources({
      isActive: true,
      page: 1,
      limit: 100,
    });

  const {
    data: stateResponse,
    isLoading: statesLoading,
    isError: statesError,
    error: stateError,
  } = useQuery({
    queryKey: ["lead-filter-states"],
    queryFn: async () => {
      const response = await api.get<StateResponse>("/masters/states", {
  params: {
    isActive: true,
    page: 1,
    limit: 100,
  },
});

return response.data;
    },
    staleTime: 5 * 60 * 1000,
  });

  const sources = sourceResponse?.data ?? [];
  const states = stateResponse?.data ?? [];

  const sourceOptions = [
    { label: "All Sources", value: "" },
    ...sources.map((source) => ({
      label: source.name,
      value: source.id,
    })),
  ];

  const stateOptions = [
    { label: "All States", value: "" },
    ...states.map((state) => ({
      label: state.name,
      value: state.id,
    })),
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <div>
        <label
          htmlFor="lead-search"
          className="mb-2 block text-xs font-semibold text-gray-600"
        >
          Search Enquiries
        </label>

        <input
          id="lead-search"
          type="text"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Name, phone, email or enquiry ID"
          className="
            h-11 w-full rounded-full border border-[#d3dfeb]
            bg-white px-4 text-sm text-[#263746] shadow-sm
            outline-none transition
            placeholder:text-[#8998a7]
            hover:border-[#168dcc]
            focus:border-[#168dcc]
            focus:ring-2 focus:ring-[#168dcc]/10
          "
        />
      </div>

      <div>
        <label className="mb-2 block text-xs font-semibold text-gray-600">
          Enquiry Source
        </label>

        <CustomSelect
          options={sourceOptions}
          value={sourceId}
          onChange={onSourceChange}
          placeholder={
            sourcesLoading ? "Loading sources..." : "All Sources"
          }
          disabled={sourcesLoading}
          ariaLabel="Filter by enquiry source"
        />
      </div>

      <div>
        <label className="mb-2 block text-xs font-semibold text-gray-600">
          State
        </label>

        <CustomSelect
          options={stateOptions}
          value={stateId}
          onChange={onStateChange}
          placeholder={
            statesLoading ? "Loading states..." : "All States"
          }
          disabled={statesLoading || statesError}
          ariaLabel="Filter by state"
        />

        {statesError && (
          <p className="mt-1.5 text-xs text-red-500">
            {stateError instanceof Error
              ? stateError.message
              : "Unable to load states."}
          </p>
        )}
      </div>
    </div>
  );
}
