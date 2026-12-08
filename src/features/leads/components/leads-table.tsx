
"use client";

import Link from "next/link";

import {
  Eye,
  ChevronLeft,
  ChevronRight,
  Pencil,
} from "lucide-react";

import type {
  EnquiryStatus,
  Lead,
  LeadPagination,
} from "../types/lead.types";

interface LeadsTableProps {
  leads: Lead[];
  pagination?: LeadPagination;
  isLoading: boolean;
  page: number;
  onPageChange: (page: number) => void;
}

const statusStyles: Record<EnquiryStatus, string> = {
  PENDING: "bg-orange-50 text-orange-700 border-orange-200",
  QUALIFIED: "bg-blue-50 text-blue-700 border-blue-200",
  DISQUALIFIED: "bg-red-50 text-red-700 border-red-200",
  WIN: "bg-green-50 text-green-700 border-green-200",
  LOST: "bg-gray-100 text-gray-600 border-gray-200",
};

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function StatusBadge({ status }: { status: EnquiryStatus }) {
  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${
        statusStyles[status]
      }`}
    >
      {status.charAt(0) + status.slice(1).toLowerCase()}
    </span>
  );
}


function SourceBadge({ lead }: { lead: Lead }) {
  const sourceName =
    lead.enquirySourceName ||
    (lead.sourceProvider
      ? lead.sourceProvider
          .replaceAll("_", " ")
          .toLowerCase()
          .replace(/\b\w/g, (char) => char.toUpperCase())
      : "—");

  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-gray-700">
      {lead.enquirySourceColor && (
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: lead.enquirySourceColor }}
        />
      )}
      {sourceName}
    </span>
  );
}


export function LeadsTable({
  leads,
  pagination,
  isLoading,
  page,
  onPageChange,
}: LeadsTableProps) {
  const totalPages = pagination?.totalPages ?? 1;

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1100px] border-collapse text-left">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              {[
                "Enq ID",
                "Client",
                "Phone",
                "Type",
                "Source",
                "Category",
                "State",
                "Date",
                "Status",
                "Actions",
              ].map((heading) => (
                <th
                  key={heading}
                  className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {isLoading ? (
              <tr>
                <td
                  colSpan={10}
                  className="px-4 py-14 text-center text-sm text-gray-500"
                >
                  Loading enquiries...
                </td>
              </tr>
            ) : leads.length === 0 ? (
              <tr>
                <td
                  colSpan={10}
                  className="px-4 py-14 text-center"
                >
                  <p className="font-medium text-gray-700">
                    No enquiries found
                  </p>
                  <p className="mt-1 text-sm text-gray-400">
                    Try changing your filters or add a new enquiry.
                  </p>
                </td>
              </tr>
            ) : (
              leads.map((lead) => (
                <tr
                  key={lead.id}
                  className="transition hover:bg-gray-50/70"
                >
                  <td className="whitespace-nowrap px-4 py-4">
                    <span className="text-sm font-semibold text-[#0879bd]">
                      {lead.enquiryNumber}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <Link
                      href={`/leads/${lead.id}`}
                      className="font-medium text-gray-900 hover:text-[#0879bd]"
                    >
                      {lead.clientName}
                    </Link>

                    {lead.companyName && (
                      <p className="mt-0.5 text-xs text-gray-400">
                        {lead.companyName}
                      </p>
                    )}
                  </td>

                  <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-600">
                    {lead.mobile || lead.email || "—"}
                    {lead.mobile && lead.email && (
                      <p className="mt-0.5 text-xs text-gray-400">
                        {lead.email}
                      </p>
                    )}
                  </td>

                  <td className="px-4 py-4 text-sm text-gray-600">
                    {lead.enquiryTypeName || "—"}
                  </td>

                  <td className="px-4 py-4">
                    <SourceBadge lead={lead} />
                  </td>

                  <td className="px-4 py-4 text-sm text-gray-600">
                    {lead.enquiryCategoryName || "—"}
                  </td>

                  <td className="px-4 py-4 text-sm text-gray-600">
                    {lead.stateName || "—"}
                  </td>

                  <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-500">
                    {formatDate(lead.createdAt)}
                  </td>

                  <td className="px-4 py-4">
                    <StatusBadge status={lead.status} />
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/leads/${lead.id}`}
                        title="View enquiry"
                        className="rounded-lg border border-gray-200 p-2 text-gray-500 transition hover:border-[#0879bd] hover:text-[#0879bd]"
                      >
                        <Eye className="h-4 w-4" />
                      </Link>

                      <Link
                        href={`/leads/${lead.id}?edit=true`}
                        title="Edit enquiry"
                        className="rounded-lg border border-gray-200 p-2 text-gray-500 transition hover:border-[#0879bd] hover:text-[#0879bd]"
                      >
                        <Pencil className="h-4 w-4" />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-3 border-t border-gray-100 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-gray-500">
          Showing{" "}
          {pagination?.total
            ? (page - 1) * (pagination.limit) + 1
            : 0}
          {" "}to{" "}
          {Math.min(
            page * (pagination?.limit ?? 10),
            pagination?.total ?? 0,
          )}
          {" "}of {pagination?.total ?? 0} enquiries
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <span className="min-w-20 text-center text-sm text-gray-600">
            Page {page} of {totalPages}
          </span>

          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
