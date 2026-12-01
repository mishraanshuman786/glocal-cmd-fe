"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

import { EnquirySourceFilters } from "@/features/masters/enquiry-sources/components/enquiry-source-filters";
import { EnquirySourcesTable } from "@/features/masters/enquiry-sources/components/enquiry-sources-table";
import { EnquirySourceModal } from "@/features/masters/enquiry-sources/components/enquiry-source-modal";
import { EnquiryTypesPagination } from "@/features/masters/enquiry-types/components/enquiry-types-pagination";

import { useEnquirySources } from "@/features/masters/enquiry-sources/hooks/use-enquiry-sources";
import { useCreateEnquirySource } from "@/features/masters/enquiry-sources/hooks/use-create-enquiry-source";
import { useUpdateEnquirySource } from "@/features/masters/enquiry-sources/hooks/use-update-enquiry-source";
import { useUpdateEnquirySourceStatus } from "@/features/masters/enquiry-sources/hooks/use-update-enquiry-source-status";
import { useDeleteEnquirySource } from "@/features/masters/enquiry-sources/hooks/use-delete-enquiry-source";

import type {
  EnquirySource,
  GetEnquirySourcesParams,
  CreateEnquirySourcePayload,
  UpdateEnquirySourcePayload,
} from "@/features/masters/enquiry-sources/types/enquiry-sources.type";

const PAGE_SIZE = 10;

export default function EnquirySourcePage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [page, setPage] = useState(1);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEnquirySource, setEditingEnquirySource] =
    useState<EnquirySource | null>(null);

  const params: GetEnquirySourcesParams = {
    page,
    limit: PAGE_SIZE,
    ...(search.trim() ? { search: search.trim() } : {}),
    ...(status !== "ALL" ? { isActive: status === "ACTIVE" } : {}),
  };

  const sourcesQuery = useEnquirySources(params);

  const createMutation = useCreateEnquirySource();
  const updateMutation = useUpdateEnquirySource();
  const statusMutation = useUpdateEnquirySourceStatus();
  const deleteMutation = useDeleteEnquirySource();

  const sources = sourcesQuery.data?.data ?? [];
  const pagination = sourcesQuery.data?.pagination;

  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  function handleFilterChange(key: "search" | "status", value: string) {
    if (key === "search") setSearch(value);
    if (key === "status") setStatus(value);
    setPage(1);
  }

  function handleOpenCreateModal() {
    createMutation.reset();
    updateMutation.reset();
    setEditingEnquirySource(null);
    setIsModalOpen(true);
  }

  function handleEdit(item: EnquirySource) {
    createMutation.reset();
    updateMutation.reset();
    setEditingEnquirySource(item);
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    if (isSubmitting) return;

    setIsModalOpen(false);
    setEditingEnquirySource(null);
    createMutation.reset();
    updateMutation.reset();
  }

  async function handleFormSubmit(
    payload: CreateEnquirySourcePayload | UpdateEnquirySourcePayload,
  ) {
    try {
      if (editingEnquirySource) {
        await updateMutation.mutateAsync({
          id: editingEnquirySource.id,
          payload: payload as UpdateEnquirySourcePayload,
        });
      } else {
        await createMutation.mutateAsync(payload as CreateEnquirySourcePayload);
        setPage(1);
      }

      setIsModalOpen(false);
      setEditingEnquirySource(null);
    } catch {
      // Mutation hooks display the error. Keep the modal open for retry.
    }
  }

  async function handleStatusChange(id: string, currentStatus: boolean) {
    try {
      await statusMutation.mutateAsync({
        id,
        isActive: !currentStatus,
      });
    } catch {
      // Mutation hook displays the error.
    }
  }

  async function handleDelete(item: EnquirySource) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${item.name}"?`,
    );

    if (!confirmed) return;

    try {
      await deleteMutation.mutateAsync(item.id);

      if (editingEnquirySource?.id === item.id) {
        handleCloseModal();
      }

      if (sources.length === 1 && page > 1) {
        setPage((current) => current - 1);
      }
    } catch {
      // Mutation hook displays the error.
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#142b40]">Enquiry Source</h1>
          <p className="text-sm text-[#718096]">
            Manage enquiry sources, their colours and status.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenCreateModal}
          className="flex items-center gap-2 rounded-xl bg-[#ff851b] px-5 py-3 text-sm font-semibold text-[#111827] transition hover:bg-[#f4770b]"
        >
          <Plus size={17} />
          Add Enquiry Source
        </button>
      </div>

      <section className="min-w-0 rounded-[20px] bg-white p-4 shadow-sm sm:p-5">
        <EnquirySourceFilters
          search={search}
          status={status}
          onSearchChange={(value) => handleFilterChange("search", value)}
          onStatusChange={(value) => handleFilterChange("status", value)}
          onRefresh={() => sourcesQuery.refetch()}
          isFetching={sourcesQuery.isFetching}
        />

        {sourcesQuery.isLoading ? (
          <div className="py-12 text-center text-sm text-[#718096]">
            Loading enquiry sources...
          </div>
        ) : sourcesQuery.isError ? (
          <div className="py-12 text-center text-sm text-red-500">
            Failed to load enquiry sources. Please try again.
            <button
              type="button"
              onClick={() => sourcesQuery.refetch()}
              className="ml-2 font-semibold underline"
            >
              Retry
            </button>
          </div>
        ) : sources.length === 0 ? (
          <div className="py-12 text-center">
            <p className="font-semibold text-[#263746]">
              No enquiry sources found
            </p>
            <p className="mt-1 text-sm text-[#718096]">
              Add a source or change your filters.
            </p>
          </div>
        ) : (
          <>
            <EnquirySourcesTable
              enquirySources={sources}
              page={page}
              limit={PAGE_SIZE}
              isUpdating={statusMutation.isPending}
              isDeleting={deleteMutation.isPending}
              onEdit={handleEdit}
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
            />

            <EnquiryTypesPagination
              page={page}
              totalPages={pagination?.totalPages ?? 1}
              total={pagination?.total ?? 0}
              limit={PAGE_SIZE}
              isFetching={sourcesQuery.isFetching}
              onPageChange={setPage}
            />
          </>
        )}
      </section>

      <EnquirySourceModal
        isOpen={isModalOpen}
        editingEnquirySource={editingEnquirySource}
        isSubmitting={isSubmitting}
        onSubmit={handleFormSubmit}
        onClose={handleCloseModal}
      />
    </div>
  );
}
