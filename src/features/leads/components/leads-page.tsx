
"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, RefreshCw } from "lucide-react";

import {
  useLeadCounts,
  useLeads,
} from "../hooks/use-leads";

import { LeadFilters } from "./lead-filters";
import { LeadsTable } from "./leads-table";

import type {
  EnquiryStatus,
  LeadListParams,
} from "../types/lead.types";

const statusTabs: {
  label: string;
  value: EnquiryStatus | "";
}[] = [
  { label: "All", value: "" },
  { label: "Pending", value: "PENDING" },
  { label: "Qualified", value: "QUALIFIED" },
  { label: "Disqualified", value: "DISQUALIFIED" },
  { label: "Win", value: "WIN" },
  { label: "Lost", value: "LOST" },
];

const countIndex: Record<EnquiryStatus, number> = {
  PENDING: 0,
  QUALIFIED: 1,
  DISQUALIFIED: 2,
  WIN: 3,
  LOST: 4,
};

export function LeadsPage() {
  const [status, setStatus] = useState<EnquiryStatus | "">("");
  const [search, setSearch] = useState("");
  const [sourceId, setSourceId] = useState("");
  const [stateId, setStateId] = useState("");
  const [page, setPage] = useState(1);

  const limit = 10;

  const params: LeadListParams = {
    page,
    limit,
    ...(search.trim() ? { search: search.trim() } : {}),
    ...(status ? { status } : {}),
    ...(sourceId ? { enquirySourceId: sourceId } : {}),
    ...(stateId ? { stateId } : {}),
  };

  const {
    data,
    isLoading,
    isFetching,
    refetch,
    isError,
  } = useLeads(params);

  const countQueries = useLeadCounts({
  ...(search.trim() ? { search: search.trim() } : {}),
  ...(sourceId ? { enquirySourceId: sourceId } : {}),
  ...(stateId ? { stateId } : {}),
});

  const leads = data?.data ?? [];
  const pagination = data?.pagination;

  const totalCount = pagination?.total ?? 0;

  const handleFilterChange = (callback: (value: string) => void) => {
    return (value: string) => {
      callback(value);
      setPage(1);
    };
  };

  const getStatusCount = (value: EnquiryStatus | "") => {
    if (!value) return totalCount;

    const query = countQueries[countIndex[value]];

    return query?.data?.pagination?.total ?? 0;
  };

  const resetFilters = () => {
    setSearch("");
    setSourceId("");
    setStateId("");
    setStatus("");
    setPage(1);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Enquiry Management
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage and track enquiries received from all your sources.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw
              className={`h-4 w-4 ${
                isFetching ? "animate-spin" : ""
              }`}
            />
            Refresh
          </button>

          <Link
            href="/leads/add"
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0879bd] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#06669f]"
          >
            <Plus className="h-4 w-4" />
            Add Enquiry
          </Link>
        </div>
      </div>

      {/* Status summary */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
        {statusTabs.map((tab) => {
          const active = status === tab.value;
          const count = getStatusCount(tab.value);

          const isCountLoading = tab.value
            ? countQueries[countIndex[tab.value]].isLoading
            : isLoading;

          return (
            <button
              key={tab.label}
              type="button"
              onClick={() => {
                setStatus(tab.value);
                setPage(1);
              }}
              className={`rounded-xl border p-4 text-left transition ${
                active
                  ? "border-[#0879bd] bg-blue-50 ring-1 ring-[#0879bd]/20"
                  : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
              }`}
            >
              <p
                className={`text-sm font-medium ${
                  active ? "text-[#0879bd]" : "text-gray-500"
                }`}
              >
                {tab.label}
              </p>

              <p className="mt-2 text-2xl font-semibold text-gray-900">
                {isCountLoading ? "—" : count}
              </p>
            </button>
          );
        })}
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-gray-800">
            Filter Enquiries
          </h2>

          <button
            type="button"
            onClick={resetFilters}
            className="text-xs font-semibold text-[#0879bd] hover:underline"
          >
            Clear filters
          </button>
        </div>

        <LeadFilters
          search={search}
          sourceId={sourceId}
          stateId={stateId}
          onSearchChange={handleFilterChange(setSearch)}
          onSourceChange={handleFilterChange(setSourceId)}
          onStateChange={handleFilterChange(setStateId)}
        />
      </div>

      {/* Table */}
      {isError ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
          Unable to load enquiries. Please refresh and try again.
        </div>
      ) : (
        <LeadsTable
          leads={leads}
          pagination={pagination}
          isLoading={isLoading}
          page={page}
          onPageChange={setPage}
        />
      )}
    </div>
  );
}
