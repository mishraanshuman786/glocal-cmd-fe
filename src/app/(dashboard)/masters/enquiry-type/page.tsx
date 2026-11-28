
"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

import { EnquiryTypeFilters } from "@/features/masters/enquiry-types/components/enquiry-type-filters";
import { EnquiryTypesTable } from "@/features/masters/enquiry-types/components/enquiry-types-table";
import { EnquiryTypesPagination } from "@/features/masters/enquiry-types/components/enquiry-types-pagination";
import { EnquiryTypeModal } from "@/features/masters/enquiry-types/components/enquiry-type-modal";

import { useEnquiryTypes } from "@/features/masters/enquiry-types/hooks/use-enquiry-types";
import { useCreateEnquiryType } from "@/features/masters/enquiry-types/hooks/use-create-enquiry-type";
import { useUpdateEnquiryType } from "@/features/masters/enquiry-types/hooks/use-update-enquiry-type";
import { useUpdateEnquiryTypeStatus } from "@/features/masters/enquiry-types/hooks/use-update-enquiry-type-status";
import { useDeleteEnquiryType } from "@/features/masters/enquiry-types/hooks/use-delete-enquiry-type";

import type {
  EnquiryType,
  GetEnquiryTypesParams,
  CreateEnquiryTypePayload,
  UpdateEnquiryTypePayload,
} from "@/features/masters/enquiry-types/types/enquiry-types.type";

const PAGE_SIZE = 10;

export default function EnquiryTypePage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [page, setPage] = useState(1);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEnquiryType, setEditingEnquiryType] =
    useState<EnquiryType | null>(null);

  const params: GetEnquiryTypesParams = {
    page,
    limit: PAGE_SIZE,
    ...(search.trim() ? { search: search.trim() } : {}),
    ...(status !== "ALL"
      ? { isActive: status === "ACTIVE" }
      : {}),
  };

  const enquiryTypesQuery = useEnquiryTypes(params);

  const createMutation = useCreateEnquiryType();
  const updateMutation = useUpdateEnquiryType();
  const statusMutation = useUpdateEnquiryTypeStatus();
  const deleteMutation = useDeleteEnquiryType();

  const enquiryTypes = enquiryTypesQuery.data?.data ?? [];
  const pagination = enquiryTypesQuery.data?.pagination;

  const isSubmitting =
    createMutation.isPending || updateMutation.isPending;

  function handleFilterChange(
    key: "search" | "status",
    value: string,
  ) {
    if (key === "search") setSearch(value);
    if (key === "status") setStatus(value);

    setPage(1);
  }

  function handleOpenCreateModal() {
    createMutation.reset();
    updateMutation.reset();
    setEditingEnquiryType(null);
    setIsModalOpen(true);
  }

  function handleEdit(enquiryType: EnquiryType) {
    createMutation.reset();
    updateMutation.reset();
    setEditingEnquiryType(enquiryType);
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    if (isSubmitting) return;

    setIsModalOpen(false);
    setEditingEnquiryType(null);
    createMutation.reset();
    updateMutation.reset();
  }

  async function handleFormSubmit(
    payload: CreateEnquiryTypePayload | UpdateEnquiryTypePayload,
  ) {
    try {
      if (editingEnquiryType) {
        await updateMutation.mutateAsync({
          id: editingEnquiryType.id,
          payload: payload as UpdateEnquiryTypePayload,
        });
      } else {
        await createMutation.mutateAsync(
          payload as CreateEnquiryTypePayload,
        );
        setPage(1);
      }

      setIsModalOpen(false);
      setEditingEnquiryType(null);
    } catch {
      // The mutation hook handles the error notification.
      // Keep the modal open so the user can retry.
    }
  }

  async function handleStatusChange(
    id: string,
    currentStatus: boolean,
  ) {
    try {
      await statusMutation.mutateAsync({
        id,
        isActive: !currentStatus,
      });
    } catch {
      // The mutation hook handles the error notification.
    }
  }

  async function handleDelete(enquiryType: EnquiryType) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${enquiryType.name}"?`,
    );

    if (!confirmed) return;

    try {
      await deleteMutation.mutateAsync(enquiryType.id);

      if (editingEnquiryType?.id === enquiryType.id) {
        handleCloseModal();
      }
    } catch {
      // The mutation hook handles the error notification.
    }
  }

  return (
    <div className="space-y-5">
      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#142b40]">
            Enquiry Type
          </h1>

          <p className="text-sm text-[#718096]">
            Manage enquiry types, their colours and status.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenCreateModal}
          className="flex items-center gap-2 rounded-xl bg-[#ff851b] px-5 py-3 text-sm font-semibold text-[#111827] transition hover:bg-[#f4770b]"
        >
          <Plus size={17} />
          Add Enquiry Type
        </button>
      </div>

      {/* Table */}
      <section className="min-w-0 rounded-[20px] bg-white p-4 shadow-sm sm:p-5">
        <EnquiryTypeFilters
          search={search}
          status={status}
          onSearchChange={(value) =>
            handleFilterChange("search", value)
          }
          onStatusChange={(value) =>
            handleFilterChange("status", value)
          }
          onRefresh={() => enquiryTypesQuery.refetch()}
          isFetching={enquiryTypesQuery.isFetching}
        />

        {enquiryTypesQuery.isLoading ? (
          <div className="py-12 text-center text-sm text-[#718096]">
            Loading enquiry types...
          </div>
        ) : enquiryTypesQuery.isError ? (
          <div className="py-12 text-center text-sm text-red-500">
            Failed to load enquiry types. Please try again.

            <button
              type="button"
              onClick={() => enquiryTypesQuery.refetch()}
              className="ml-2 font-semibold underline"
            >
              Retry
            </button>
          </div>
        ) : enquiryTypes.length === 0 ? (
          <div className="py-12 text-center">
            <p className="font-semibold text-[#263746]">
              No enquiry types found
            </p>

            <p className="mt-1 text-sm text-[#718096]">
              Add an enquiry type or change your filters.
            </p>
          </div>
        ) : (
          <>
            <EnquiryTypesTable
              enquiryTypes={enquiryTypes}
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
              isFetching={enquiryTypesQuery.isFetching}
              onPageChange={setPage}
            />
          </>
        )}
      </section>

      {/* Create / Edit modal */}
      <EnquiryTypeModal
        isOpen={isModalOpen}
        editingEnquiryType={editingEnquiryType}
        isSubmitting={isSubmitting}
        onSubmit={handleFormSubmit}
        onClose={handleCloseModal}
      />
    </div>
  );
}
