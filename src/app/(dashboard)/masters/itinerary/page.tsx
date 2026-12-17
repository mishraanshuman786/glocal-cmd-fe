"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CalendarDays, Copy, Pencil, Plus } from "lucide-react";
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
import { TextInputModal } from "@/components/ui/text-input-modal";

import { useItineraries } from "@/features/masters/itinerary/hooks/use-itineraries";
import { useUpdateItineraryStatus } from "@/features/masters/itinerary/hooks/use-update-itinerary-status";
import { useCopyItinerary } from "@/features/masters/itinerary/hooks/use-copy-itinerary";
import type {
  ItineraryListItem,
  ItineraryStatus,
} from "@/features/masters/itinerary/types/itinerary.types";

export default function ItineraryPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<FilterStatus>("");
  const [page, setPage] = useState(1);
  const limit = 10;
  const [selectedItinerary, setSelectedItinerary] = useState<{ id: string; title: string } | null>(null);

  const { data, isLoading, isFetching, refetch } = useItineraries({
    page,
    limit,
    search: search.trim() || undefined,
    status: status || undefined,
  });

  const statusMutation = useUpdateItineraryStatus();
  const copyMutation = useCopyItinerary();
  const itineraries = data?.data ?? [];
  const pagination = data?.pagination;

  function handleStatusChange(id: string, currentStatus: ItineraryStatus) {
    const nextStatus: ItineraryStatus =
      currentStatus === "ACTIVE" ? "INACTIVE" : "ACTIVE";
    statusMutation.mutate(
      { id, status: { status: nextStatus } },
      {
        onSuccess: () => toast.success(`Itinerary ${nextStatus.toLowerCase()}.`),
        onError: () => toast.error("Unable to update itinerary status."),
      },
    );
  }

  async function handleConfirmCopy(newTitle: string) {
    const title = newTitle.trim();
    if (!selectedItinerary || !title) return;
    try {
      await copyMutation.mutateAsync({ id: selectedItinerary.id, title });
      setSelectedItinerary(null);
      toast.success("Itinerary copied successfully.");
    } catch {
      toast.error("Unable to copy itinerary.");
    }
  }

  const columns = useMemo<DataTableColumn<ItineraryListItem>[]>(
    () => [
      {
        key: "itinerary",
        header: "Itinerary",
        render: (itinerary) => (
          <div>
            <p className="font-semibold text-[#172b42]">{itinerary.title}</p>
            <p className="mt-1 max-w-sm truncate text-xs text-[#718096]">
              {itinerary.description || "No description"}
            </p>
          </div>
        ),
      },
      {
        key: "activities",
        header: "Activities",
        render: (itinerary) => (
          <span className="text-sm text-[#263746]">
            {itinerary.totalActivities}{" "}
            {itinerary.totalActivities === 1 ? "Activity" : "Activities"}
          </span>
        ),
      },
      {
        key: "status",
        header: "Status",
        render: (itinerary) => (
          <DataTableStatus
            status={itinerary.status}
            onChange={() => handleStatusChange(itinerary.id, itinerary.status)}
            disabled={statusMutation.isPending}
          />
        ),
      },
      {
        key: "updatedAt",
        header: "Last updated",
        render: (itinerary) => (
          <span className="text-sm text-[#718096]">
            {new Date(itinerary.updatedAt).toLocaleDateString()}
          </span>
        ),
      },
      {
        key: "actions",
        header: "Actions",
        headerClassName: "text-right",
        className: "text-right",
        render: (itinerary) => (
          <div className="flex items-center justify-end gap-1">
            <button
              type="button"
              title="Edit"
              onClick={(event) => {
                event.stopPropagation();
                router.push(`/masters/itinerary/${itinerary.id}/edit`);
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
                copyMutation.reset();
                setSelectedItinerary({ id: itinerary.id, title: itinerary.title });
              }}
              className="rounded-lg p-2 text-[#64748b] hover:bg-blue-50 hover:text-[#0879bd] disabled:opacity-50"
            >
              <Copy size={17} />
            </button>
          </div>
        ),
      },
    ],
    [router, statusMutation.isPending, copyMutation.isPending],
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-[#718096]">Masters / Itineraries</p>
          <h1 className="mt-1 text-2xl font-bold text-[#10243a] sm:text-[30px]">
            Day Itineraries
          </h1>
          <p className="mt-1 text-sm text-[#718096]">
            Manage reusable single-day travel plans and their activities.
          </p>
        </div>
        <Link
          href="/masters/itinerary/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0879bd] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#055282]"
        >
          <Plus size={17} />
          Add itinerary
        </Link>
      </div>

      <FilterSection
        search={search}
        status={status}
        searchPlaceholder="Search itineraries..."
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

      <section className="overflow-hidden rounded-2xl border border-[#e2eaf1] bg-white shadow-sm">
        <DataTable
          columns={columns}
          data={itineraries}
          getRowKey={(itinerary) => itinerary.id}
          onRowClick={(itinerary) => router.push(`/masters/itinerary/${itinerary.id}`)}
          isLoading={isLoading}
          loadingMessage="Loading itineraries..."
          minWidth="850px"
          emptyIcon={<CalendarDays size={35} />}
          emptyTitle="No itineraries found"
          emptyDescription="Create an itinerary to build reusable single-day activity plans."
          emptyAction={
            <Link
              href="/masters/itinerary/new"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0879bd] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Plus size={16} />
              Create itinerary
            </Link>
          }
        />

        {!isLoading && itineraries.length > 0 && (
          <Pagination
            page={page}
            totalPages={pagination?.totalPages ?? 1}
            total={pagination?.total ?? itineraries.length}
            limit={limit}
            currentCount={itineraries.length}
            onPageChange={setPage}
            isLoading={isFetching}
          />
        )}
      </section>

      <TextInputModal
        isOpen={selectedItinerary !== null}
        title="Copy Itinerary"
        description={
          selectedItinerary
            ? `Enter a new title for the copy of "${selectedItinerary.title}".`
            : undefined
        }
        inputLabel="New itinerary title"
        placeholder="Enter the new itinerary title"
        initialValue=""
        confirmText="Copy itinerary"
        cancelText="Cancel"
        isLoading={copyMutation.isPending}
        onConfirm={handleConfirmCopy}
        onClose={() => {
          if (!copyMutation.isPending) {
            setSelectedItinerary(null);
            copyMutation.reset();
          }
        }}
      />
    </div>
  );
}
