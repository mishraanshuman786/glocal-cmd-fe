
"use client";

import {
  Copy,
  Eye,
  Pencil,
  Trash2,
  Package as PackageIcon,
} from "lucide-react";

import {
  DataTable,
  DataTableStatus,
  type DataTableColumn,
} from "@/components/ui/data-table";

import type { PackageListItem } from "../types/package.types";

interface PackageTableProps {
  data: PackageListItem[];
  isLoading: boolean;
  isUpdatingStatus: boolean;
  onView: (id: string) => void;
  onEdit: (id: string) => void;
  onCopy: (item: PackageListItem) => void;
  onDelete: (item: PackageListItem) => void;
  onStatusChange: (item: PackageListItem) => void;
}

const PRICE_LABELS: Record<string, string> = {
  PER_PERSON: "Per Person",
  PER_COUPLE: "Per Couple",
  PER_FAMILY: "Per Family",
  PER_GROUP: "Per Group",
};

const SERVICE_LABELS: Record<string, string> = {
  COMPLETE_PACKAGE: "Complete Package",
  LAND_ONLY: "Land Only",
};

export function PackageTable({
  data,
  isLoading,
  isUpdatingStatus,
  onView,
  onEdit,
  onCopy,
  onDelete,
  onStatusChange,
}: PackageTableProps) {
  const columns: DataTableColumn<PackageListItem>[] = [
    {
      key: "package",
      header: "Package",
      className: "min-w-[220px]",
      render: (item) => (
        <div>
          <p className="font-semibold text-[#263746]">
            {item.title}
          </p>

          {item.description && (
            <p className="mt-1 max-w-[240px] truncate text-xs text-[#94a3b8]">
              {item.description}
            </p>
          )}
        </div>
      ),
    },
    {
      key: "route",
      header: "Route",
      className: "min-w-[180px]",
      render: (item) => (
        <div className="space-y-1">
          {item.routeDetails?.length ? (
            item.routeDetails.map((route, index) => (
              <p key={index} className="text-sm text-[#475569]">
                {route.startPoint}{" "}
                <span className="text-[#0879bd]">→</span>{" "}
                {route.endPoint}
              </p>
            ))
          ) : (
            <span className="text-xs text-slate-400">
              Not specified
            </span>
          )}
        </div>
      ),
    },
    {
      key: "duration",
      header: "Duration",
      className: "whitespace-nowrap",
      render: (item) => (
        <p className="text-sm font-medium text-[#263746]">
          {item.totalDays} Days / {item.totalNights} Nights
        </p>
      ),
    },
    {
      key: "serviceType",
      header: "Service Type",
      render: (item) => (
        <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-[#0879bd]">
          {SERVICE_LABELS[item.serviceType] ?? item.serviceType}
        </span>
      ),
    },
    {
      key: "price",
      header: "Price",
      render: (item) => (
        <div>
          <p className="font-semibold text-[#263746]">
            ₹{Number(item.price).toLocaleString("en-IN")}
          </p>

          <p className="mt-0.5 text-xs text-[#94a3b8]">
            {PRICE_LABELS[item.priceLabel] ?? item.priceLabel}
          </p>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (item) => (
        <DataTableStatus
          status={item.status}
          disabled={isUpdatingStatus}
          onChange={() => onStatusChange(item)}
        />
      ),
    },
    {
      key: "actions",
      header: "Actions",
      headerClassName: "text-right",
      className: "text-right",
      render: (item) => (
        <div className="flex items-center justify-end gap-1">
          <button
            type="button"
            title="View package"
            onClick={(event) => {
              event.stopPropagation();
              onView(item.id);
            }}
            className="rounded-lg p-2 text-slate-500 transition hover:bg-blue-50 hover:text-[#0879bd]"
          >
            <Eye size={17} />
          </button>

          <button
            type="button"
            title="Edit package"
            onClick={(event) => {
              event.stopPropagation();
              onEdit(item.id);
            }}
            className="rounded-lg p-2 text-slate-500 transition hover:bg-blue-50 hover:text-[#0879bd]"
          >
            <Pencil size={16} />
          </button>

          <button
            type="button"
            title="Copy package"
            onClick={(event) => {
              event.stopPropagation();
              onCopy(item);
            }}
            className="rounded-lg p-2 text-slate-500 transition hover:bg-orange-50 hover:text-[#f4770b]"
          >
            <Copy size={16} />
          </button>

          <button
            type="button"
            title="Delete package"
            onClick={(event) => {
              event.stopPropagation();
              onDelete(item);
            }}
            className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={data}
      isLoading={isLoading}
      loadingMessage="Loading packages..."
      getRowKey={(item) => item.id}
      minWidth="1100px"
      emptyIcon={<PackageIcon size={38} />}
      emptyTitle="No packages found"
      emptyDescription="Create your first travel package to get started."
    />
  );
}
