
"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

import { EnquiryCategoryFilters } from "@/features/masters/enquiry-categories/components/enquiry-category-filters";
import { EnquiryCategoriesTable } from "@/features/masters/enquiry-categories/components/enquiry-categories-table";
import { EnquiryCategoryModal } from "@/features/masters/enquiry-categories/components/enquiry-category-modal";
import { EnquiryTypesPagination } from "@/features/masters/enquiry-types/components/enquiry-types-pagination";

import { useEnquiryCategories } from "@/features/masters/enquiry-categories/hooks/use-enquiry-categories";
import { useCreateEnquiryCategory } from "@/features/masters/enquiry-categories/hooks/use-create-enquiry-category";
import { useUpdateEnquiryCategory } from "@/features/masters/enquiry-categories/hooks/use-update-enquiry-category";
import { useUpdateEnquiryCategoryStatus } from "@/features/masters/enquiry-categories/hooks/use-update-enquiry-category-status";
import { useDeleteEnquiryCategory } from "@/features/masters/enquiry-categories/hooks/use-delete-enquiry-category";

import type { EnquiryCategory, GetEnquiryCategoriesParams, CreateEnquiryCategoryPayload, UpdateEnquiryCategoryPayload } from "@/features/masters/enquiry-categories/types/enquiry-categories.type"; 


const PAGE_SIZE = 10;

export default function EnquiryCategoryPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [page, setPage] = useState(1);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEnquiryCategory, setEditingEnquiryCategory] =
    useState<EnquiryCategory | null>(null);

  const params: GetEnquiryCategoriesParams = {
    page,
    limit: PAGE_SIZE,
    ...(search.trim() ? { search: search.trim() } : {}),
    ...(status !== "ALL" ? { isActive: status === "ACTIVE" } : {}),
  };

  const categoriesQuery = useEnquiryCategories(params);

  const createMutation = useCreateEnquiryCategory();
  const updateMutation = useUpdateEnquiryCategory();
  const statusMutation = useUpdateEnquiryCategoryStatus();
  const deleteMutation = useDeleteEnquiryCategory();

  const categories = categoriesQuery.data?.data ?? [];
  const pagination = categoriesQuery.data?.pagination;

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
    setEditingEnquiryCategory(null);
    setIsModalOpen(true);
  }

  function handleEdit(item: EnquiryCategory) {
    createMutation.reset();
    updateMutation.reset();
    setEditingEnquiryCategory(item);
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    if (isSubmitting) return;

    setIsModalOpen(false);
    setEditingEnquiryCategory(null);
    createMutation.reset();
    updateMutation.reset();
  }

  async function handleFormSubmit(
    payload: CreateEnquiryCategoryPayload | UpdateEnquiryCategoryPayload,
  ) {
    try {
      if (editingEnquiryCategory) {
        await updateMutation.mutateAsync({
          id: editingEnquiryCategory.id,
          payload: payload as UpdateEnquiryCategoryPayload,
        });
      } else {
        await createMutation.mutateAsync(
          payload as CreateEnquiryCategoryPayload,
        );
        setPage(1);
      }

      setIsModalOpen(false);
      setEditingEnquiryCategory(null);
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

  async function handleDelete(item: EnquiryCategory) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${item.name}"?`,
    );

    if (!confirmed) return;

    try {
      await deleteMutation.mutateAsync(item.id);

      if (editingEnquiryCategory?.id === item.id) {
        handleCloseModal();
      }

      if (categories.length === 1 && page > 1) {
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
          <h1 className="text-2xl font-bold text-[#142b40]">
            Enquiry Category
          </h1>
          <p className="text-sm text-[#718096]">
            Manage enquiry categories, their colours and status.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenCreateModal}
          className="flex items-center gap-2 rounded-xl bg-[#ff851b] px-5 py-3 text-sm font-semibold text-[#111827] transition hover:bg-[#f4770b]"
        >
          <Plus size={17} />
          Add Enquiry Category
        </button>
      </div>

      <section className="min-w-0 rounded-[20px] bg-white p-4 shadow-sm sm:p-5">
        <EnquiryCategoryFilters
          search={search}
          status={status}
          onSearchChange={(value) => handleFilterChange("search", value)}
          onStatusChange={(value) => handleFilterChange("status", value)}
          onRefresh={() => categoriesQuery.refetch()}
          isFetching={categoriesQuery.isFetching}
        />

        {categoriesQuery.isLoading ? (
          <div className="py-12 text-center text-sm text-[#718096]">
            Loading enquiry categories...
          </div>
        ) : categoriesQuery.isError ? (
          <div className="py-12 text-center text-sm text-red-500">
            Failed to load enquiry categories. Please try again.
            <button
              type="button"
              onClick={() => categoriesQuery.refetch()}
              className="ml-2 font-semibold underline"
            >
              Retry
            </button>
          </div>
        ) : categories.length === 0 ? (
          <div className="py-12 text-center">
            <p className="font-semibold text-[#263746]">
              No enquiry categories found
            </p>
            <p className="mt-1 text-sm text-[#718096]">
              Add a category or change your filters.
            </p>
          </div>
        ) : (
          <>
            <EnquiryCategoriesTable
              enquiryCategories={categories}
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
              isFetching={categoriesQuery.isFetching}
              onPageChange={setPage}
            />
          </>
        )}
      </section>

      <EnquiryCategoryModal
        isOpen={isModalOpen}
        editingEnquiryCategory={editingEnquiryCategory}
        isSubmitting={isSubmitting}
        onSubmit={handleFormSubmit}
        onClose={handleCloseModal}
      />
    </div>
  );
}
