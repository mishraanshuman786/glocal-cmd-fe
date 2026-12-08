
"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  CalendarDays,
  Clock3,
  FileText,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Tag,
  UserRound,
} from "lucide-react";

import { useLead } from "@/features/leads/hooks/use-leads";
import type { EnquiryStatus } from "@/features/leads/types/lead.types";

interface LeadDetailPageProps {
  id: string;
}

const statusStyles: Record<EnquiryStatus, string> = {
  PENDING: "bg-amber-50 text-amber-700 ring-amber-200",
  QUALIFIED: "bg-blue-50 text-blue-700 ring-blue-200",
  DISQUALIFIED: "bg-red-50 text-red-700 ring-red-200",
  WIN: "bg-green-50 text-green-700 ring-green-200",
  LOST: "bg-gray-100 text-gray-600 ring-gray-200",
};

const statusLabels: Record<EnquiryStatus, string> = {
  PENDING: "Pending",
  QUALIFIED: "Qualified",
  DISQUALIFIED: "Disqualified",
  WIN: "Won",
  LOST: "Lost",
};

function formatLabel(key: string) {
  return key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function formatDate(value?: string | null) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function renderCustomValue(value: unknown): string {
  if (value === null || value === undefined || value === "") {
    return "—";
  }

  if (typeof value === "boolean") {
    return value ? "Yes" : "No";
  }

  if (Array.isArray(value)) {
    if (value.length === 0) return "—";

    return value
      .map((item) =>
        typeof item === "object" && item !== null
          ? JSON.stringify(item)
          : String(item)
      )
      .join(", ");
  }

  if (typeof value === "object") {
    return JSON.stringify(value, null, 2);
  }

  return String(value);
}

function DetailItem({
  label,
  value,
  icon,
}: {
  label: string;
  value?: string | null;
  icon?: React.ReactNode;
}) {
  return (
    <div className="min-w-0">
      <p className="mb-1.5 flex items-center gap-2 text-xs font-medium text-gray-500">
        {icon}
        {label}
      </p>
      <p className="break-words text-sm font-semibold text-gray-800">
        {value || "—"}
      </p>
    </div>
  );
}

function SectionCard({
  title,
  description,
  icon,
  children,
}: {
  title: string;
  description?: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-[#0879bd]">
          {icon}
        </div>

        <div>
          <h2 className="text-sm font-semibold text-gray-900">{title}</h2>
          {description && (
            <p className="mt-0.5 text-xs text-gray-500">{description}</p>
          )}
        </div>
      </div>

      <div className="p-5">{children}</div>
    </section>
  );
}

export function LeadDetailPage({ id }: LeadDetailPageProps) {
  const { data: lead, isLoading, isError, refetch, isFetching } = useLead(id);

  if (isLoading) {
    return (
      <div className="space-y-5">
        <div className="h-8 w-48 animate-pulse rounded bg-gray-200" />
        <div className="h-36 animate-pulse rounded-xl bg-gray-100" />
        <div className="grid gap-5 md:grid-cols-2">
          <div className="h-56 animate-pulse rounded-xl bg-gray-100" />
          <div className="h-56 animate-pulse rounded-xl bg-gray-100" />
        </div>
      </div>
    );
  }

  if (isError || !lead) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-8 text-center">
        <h2 className="text-base font-semibold text-red-700">
          Unable to load enquiry
        </h2>
        <p className="mt-1 text-sm text-red-600">
          The enquiry could not be found or something went wrong.
        </p>
        <button
          onClick={() => refetch()}
          className="mt-4 rounded-lg bg-[#0879bd] px-4 py-2 text-sm font-medium text-white hover:bg-[#06669f]"
        >
          Try again
        </button>
      </div>
    );
  }

  const customFields = Object.entries(lead.customFields ?? {});
  const sourceName = lead.enquirySourceName || lead.sourceProvider || "—";

  return (
    <div className="space-y-6 pb-8">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
        <Link href="/leads" className="hover:text-[#0879bd]">
          Enquiry Management
        </Link>
        <span>/</span>
        <span className="font-medium text-gray-800">Enquiry Details</span>
      </div>

      {/* Header */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#0879bd]">
              <UserRound size={23} />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-xl font-bold text-gray-900">
                  {lead.clientName}
                </h1>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${
                    statusStyles[lead.status]
                  }`}
                >
                  {statusLabels[lead.status]}
                </span>
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-500">
                <span className="font-semibold text-[#0879bd]">
                  {lead.enquiryNumber}
                </span>
                <span className="flex items-center gap-1.5">
                  <Tag size={14} />
                  {sourceName}
                </span>
                <span className="flex items-center gap-1.5">
                  <CalendarDays size={14} />
                  {formatDate(lead.createdAt)}
                </span>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 gap-2">
            <Link
              href="/leads"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            >
              <ArrowLeft size={16} />
              Back
            </Link>

            <Link
              href={`/leads/${lead.id}?edit=true`}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0879bd] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#06669f]"
            >
              <Pencil size={16} />
              Edit Enquiry
            </Link>

            <button
              type="button"
              onClick={() => refetch()}
              disabled={isFetching}
              className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
              title="Refresh enquiry"
            >
              {isFetching ? "Refreshing..." : "Refresh"}
            </button>
          </div>
        </div>
      </div>

      {/* Main information */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <SectionCard
          title="Client Information"
          description="Personal and contact details of the client"
          icon={<UserRound size={18} />}
        >
          <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
            <DetailItem
              label="Client Name"
              value={lead.clientName}
              icon={<UserRound size={13} />}
            />
            <DetailItem
              label="Company Name"
              value={lead.companyName}
              icon={<Building2 size={13} />}
            />
            <DetailItem
              label="Mobile Number"
              value={lead.mobile}
              icon={<Phone size={13} />}
            />
            <DetailItem
              label="Alternate Mobile"
              value={lead.alternateMobile}
              icon={<Phone size={13} />}
            />
            <DetailItem
              label="Email Address"
              value={lead.email}
              icon={<Mail size={13} />}
            />
          </div>
        </SectionCard>

        <SectionCard
          title="Enquiry Information"
          description="Source and classification of this enquiry"
          icon={<FileText size={18} />}
        >
          <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
            <DetailItem
              label="Enquiry Number"
              value={lead.enquiryNumber}
            />
            <DetailItem
              label="Enquiry Status"
              value={statusLabels[lead.status]}
            />
            <DetailItem
              label="Enquiry Type"
              value={lead.enquiryTypeName}
            />
            <DetailItem
              label="Enquiry Category"
              value={lead.enquiryCategoryName}
            />
            <DetailItem
              label="Enquiry Source"
              value={sourceName}
            />
            <DetailItem
              label="Source Provider"
              value={lead.sourceProvider || "Manual"}
            />
          </div>
        </SectionCard>

        <SectionCard
          title="Location Information"
          description="Client address and location"
          icon={<MapPin size={18} />}
        >
          <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
            <DetailItem label="State" value={lead.stateName} />
            <DetailItem label="District" value={lead.districtName} />
            <DetailItem label="City" value={lead.city} />
            <DetailItem label="Pincode" value={lead.pincode} />
            <div className="sm:col-span-2">
              <DetailItem label="Address" value={lead.address} />
            </div>
          </div>
        </SectionCard>

        <SectionCard
          title="Record Information"
          description="Enquiry creation and capture history"
          icon={<Clock3 size={18} />}
        >
          <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
            <DetailItem
              label="Created At"
              value={formatDate(lead.createdAt)}
              icon={<CalendarDays size={13} />}
            />
            <DetailItem
              label="Captured At"
              value={formatDate(lead.capturedAt)}
              icon={<Clock3 size={13} />}
            />
            <DetailItem
              label="Last Updated"
              value={formatDate(lead.updatedAt)}
              icon={<Clock3 size={13} />}
            />
            <DetailItem
              label="Integration"
              value={lead.sourceProvider || "Manual Entry"}
            />
          </div>
        </SectionCard>
      </div>

      {/* Dynamic custom fields */}
      <SectionCard
        title="Additional Fields"
        description="Extra information received from the lead form or entered manually"
        icon={<Tag size={18} />}
      >
        {customFields.length === 0 ? (
          <div className="rounded-lg border border-dashed border-gray-300 bg-gray-50 px-5 py-10 text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 text-gray-400">
              <FileText size={20} />
            </div>
            <p className="mt-3 text-sm font-medium text-gray-700">
              No additional fields available
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Extra form responses will appear here when available.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {customFields.map(([key, value]) => (
              <div
                key={key}
                className="min-w-0 rounded-lg border border-gray-200 bg-gray-50/70 p-4"
              >
                <p className="mb-2 text-xs font-medium uppercase tracking-wide text-gray-500">
                  {formatLabel(key)}
                </p>
                <p className="break-words text-sm font-semibold text-gray-800">
                  {renderCustomValue(value)}
                </p>
              </div>
            ))}
          </div>
        )}
      </SectionCard>
    </div>
  );
}
