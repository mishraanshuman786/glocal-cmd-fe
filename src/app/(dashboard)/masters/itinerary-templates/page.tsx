"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Plus,
  Pencil,
  Copy,
  Trash2,
  CalendarDays,
} from "lucide-react";
import { toast } from "sonner";

import {
  DataTable,
  DataTableStatus,
  type DataTableColumn,
} from "@/components/ui/data-table";
import { Pagination } from "@/components/ui/pagination";


import {
  FilterSection,
  type FilterStatus,
} from "@/components/ui/filter-section";

import { useItineraryTemplates } from "@/features/masters/itinerary-templates/hooks/use-itinerary-templates";

import {
  useCopyItineraryTemplate,
  useDeleteItineraryTemplate,
  useUpdateItineraryTemplateStatus,
} from "@/features/masters/itinerary-templates/hooks/use-itinerary-template-mutations";

import type {
  ItineraryTemplateListItem,
} from "@/features/masters/itinerary-templates/types/itinerary-template.types";

export default function ItineraryTemplatesPage() {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<FilterStatus>("");
  const [page, setPage] = useState(1);

  const limit = 10;

  const { data, isLoading, isFetching, refetch } =
    useItineraryTemplates({
      page,
      limit,
      search: search.trim() || undefined,
      status: status || undefined,
    });

  const copyMutation = useCopyItineraryTemplate();
  const deleteMutation = useDeleteItineraryTemplate();
  const statusMutation = useUpdateItineraryTemplateStatus();

  const templates = data?.data ?? [];
  const pagination = data?.pagination;

  // Copy template
  function handleCopy(id: string, title: string) {
    const newTitle = window.prompt(
      "Enter a title for the copied template:",
      `${title} - Copy`,
    );

    if (!newTitle?.trim()) return;

    copyMutation.mutate(
      { id, title: newTitle.trim() },
      {
        onSuccess: (response) => {
          toast.success(
            response.message || "Template copied successfully.",
          );
        },
        onError: () => {
          toast.error("Unable to copy template.");
        },
      },
    );
  }

  // Delete template
  function handleDelete(id: string, title: string) {
    const confirmed = window.confirm(
      `Delete "${title}"? This action cannot be undone.`,
    );

    if (!confirmed) return;

    deleteMutation.mutate(id, {
      onSuccess: (response) => {
        toast.success(
          response.message || "Template deleted successfully.",
        );
      },
      onError: () => {
        toast.error("Unable to delete template.");
      },
    });
  }

  // Update status
  function handleStatusChange(
    id: string,
    currentStatus: "ACTIVE" | "INACTIVE",
  ) {
    const nextStatus =
      currentStatus === "ACTIVE" ? "INACTIVE" : "ACTIVE";

    statusMutation.mutate(
      {
        id,
        payload: { status: nextStatus },
      },
      {
        onSuccess: () => {
          toast.success(`Template ${nextStatus.toLowerCase()}.`);
        },
        onError: () => {
          toast.error("Unable to update template status.");
        },
      },
    );
  }

  // Table columns
  const columns = useMemo<
    DataTableColumn<ItineraryTemplateListItem>[]
  >(
    () => [
      {
        key: "template",
        header: "Template",
        render: (template) => (
          <div>
            <p className="font-semibold text-[#172b42]">
              {template.title}
            </p>

            <p className="mt-1 max-w-sm truncate text-xs text-[#718096]">
              {template.description || "No description"}
            </p>
          </div>
        ),
      },
      {
        key: "duration",
        header: "Duration",
        render: (template) => (
          <span className="text-sm text-[#263746]">
            {template.totalDays}{" "}
            {template.totalDays === 1 ? "Day" : "Days"}
          </span>
        ),
      },
      {
        key: "status",
        header: "Status",
        render: (template) => (
          <DataTableStatus
            status={template.status}
            onChange={() =>
              handleStatusChange(template.id, template.status)
            }
            disabled={statusMutation.isPending}
          />
        ),
      },
      {
        key: "updatedAt",
        header: "Last updated",
        render: (template) => (
          <span className="text-sm text-[#718096]">
            {new Date(template.updatedAt).toLocaleDateString()}
          </span>
        ),
      },
      {
        key: "actions",
        header: "Actions",
        headerClassName: "text-right",
        className: "text-right",
        render: (template) => (
          <div className="flex items-center justify-end gap-1">
            <button
              type="button"
              title="Edit"
              onClick={(event) => {
                event.stopPropagation();
                router.push(
                  `/masters/itinerary-templates/${template.id}/edit`,
                );
              }}
              className="rounded-lg p-2 text-[#64748b] hover:bg-blue-50 hover:text-[#0879bd]"
            >
              <Pencil size={17} />
            </button>

            <button
              type="button"
              title="Copy"
              disabled={copyMutation.isPending}
              onClick={(event) => {
                event.stopPropagation();
                handleCopy(template.id, template.title);
              }}
              className="rounded-lg p-2 text-[#64748b] hover:bg-blue-50 hover:text-[#0879bd] disabled:opacity-50"
            >
              <Copy size={17} />
            </button>

            <button
              type="button"
              title="Delete"
              disabled={deleteMutation.isPending}
              onClick={(event) => {
                event.stopPropagation();
                handleDelete(template.id, template.title);
              }}
              className="rounded-lg p-2 text-red-500 hover:bg-red-50 disabled:opacity-50"
            >
              <Trash2 size={17} />
            </button>
          </div>
        ),
      },
    ],
    [
      router,
      statusMutation.isPending,
      copyMutation.isPending,
      deleteMutation.isPending,
    ],
  );

  return (
    <div className="space-y-5">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-[#718096]">
            Masters / Itinerary Templates
          </p>

          <h1 className="mt-1 text-2xl font-bold text-[#10243a] sm:text-[30px]">
            Itinerary Templates
          </h1>

          <p className="mt-1 text-sm text-[#718096]">
            Manage reusable multi-day travel itineraries.
          </p>
        </div>

        <Link
          href="/masters/itinerary-templates/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0879bd] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#055282]"
        >
          <Plus size={17} />
          Create template
        </Link>
      </div>

      {/* Filters */}
      <FilterSection
        search={search}
        status={status}
        searchPlaceholder="Search templates..."
        onSearchChange={(value) => {
          setSearch(value);
          setPage(1);
        }}
        onStatusChange={(value) => {
          setStatus(value);
          setPage(1);
        }}
        onRefresh={() => refetch()}
        isRefreshing={isFetching}
      />

      {/* Table */}
      <section className="overflow-hidden rounded-2xl border border-[#e2eaf1] bg-white shadow-sm">
        <DataTable
          columns={columns}
          data={templates}
          getRowKey={(template) => template.id}
          onRowClick={(template) =>
            router.push(
              `/masters/itinerary-templates/${template.id}`,
            )
          }
          isLoading={isLoading}
          loadingMessage="Loading itinerary templates..."
          minWidth="850px"
          emptyIcon={<CalendarDays size={35} />}
          emptyTitle="No itinerary templates found"
          emptyDescription="Create a template by combining your existing day itineraries."
          emptyAction={
            <Link
              href="/masters/itinerary-templates/new"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0879bd] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Plus size={16} />
              Create template
            </Link>
          }
        />

        {!isLoading && templates.length > 0 && (
          <Pagination
            page={page}
            totalPages={pagination?.totalPages ?? 1}
            total={pagination?.total ?? templates.length}
            limit={limit}
            currentCount={templates.length}
            onPageChange={setPage}
            isLoading={isFetching}
          />
        )}
      </section>
    </div>
  );
}