
"use client";

import { useState } from "react";

import { DistrictFilters } from "@/features/masters/districts/components/district-filters";
import { DistrictsTable } from "@/features/masters/districts/components/districts-table";
import { DistrictsPagination } from "@/features/masters/districts/components/districts-pagination";
import { CreateSingleDistrictModal } from "@/features/masters/districts/components/create-single-district-modal";
import { UpdateDistrictModal } from "@/features/masters/districts/components/update-district-modal";

import { useCreateDistrict } from "@/features/masters/districts/hooks/use-create-district";
import { useDistricts } from "@/features/masters/districts/hooks/use-districts";
import { useUpdateDistrictStatus } from "@/features/masters/districts/hooks/use-update-district-status";
import { useUpdateDistrict } from "@/features/masters/districts/hooks/use-update-district";
import { useStates } from "@/features/masters/states/hooks/use-states";

import type {
  GetDistrictsParams,
  District,
  UpdateDistrictPayload,
  CreateDistrictPayload,
} from "@/features/masters/districts/types/district.types";

const PAGE_SIZE = 10;

export default function DistrictsPage() {
  const [search, setSearch] = useState("");
  const [selectedState, setSelectedState] = useState("ALL");
  const [status, setStatus] = useState("ALL");
  const [page, setPage] = useState(1);

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);

  const [selectedDistrict, setSelectedDistrict] =
    useState<District | null>(null);

  // Queries
  const params: GetDistrictsParams = {
    page,
    limit: PAGE_SIZE,
    ...(search.trim() && { search: search.trim() }),
    ...(selectedState !== "ALL" && { stateId: selectedState }),
    ...(status !== "ALL" && { isActive: status === "ACTIVE" }),
  };

  const districtsQuery = useDistricts(params);

  const statesQuery = useStates({
    page: 1,
    limit: 100,
  });

  // Mutations
  const createDistrictMutation = useCreateDistrict();
  const statusMutation = useUpdateDistrictStatus();
  const updateMutation = useUpdateDistrict();

  // Query data
  const districts = districtsQuery.data?.data ?? [];
  const pagination = districtsQuery.data?.pagination;
  const states = statesQuery.data?.data ?? [];

  // Create district modal handlers
  function handleOpenCreateModal() {
    createDistrictMutation.reset();
    setIsCreateModalOpen(true);
  }

  async function handleCreateDistrict(payload: CreateDistrictPayload) {
    try {
      await createDistrictMutation.mutateAsync(payload);

      setIsCreateModalOpen(false);
      setPage(1);
    } catch {
      // Error is handled by the mutation hook.
      // Keep the modal open so the user can retry.
    }
  }

  function handleCloseCreateModal() {
    if (createDistrictMutation.isPending) return;

    setIsCreateModalOpen(false);
    createDistrictMutation.reset();
  }

  // Status handler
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
      // Error notification is handled by the mutation hook.
    }
  }

  // Filter handler
  function handleFilterChange(
    key: "search" | "state" | "status",
    value: string,
  ) {
    if (key === "search") setSearch(value);
    if (key === "state") setSelectedState(value);
    if (key === "status") setStatus(value);

    setPage(1);
  }

  // Update district handlers
  function handleOpenUpdateModal(district: District) {
    updateMutation.reset();
    setSelectedDistrict(district);
    setIsUpdateModalOpen(true);
  }

  function handleUpdateDistrict(
    id: string,
    payload: UpdateDistrictPayload,
  ) {
    updateMutation.mutate(
      { id, payload },
      {
        onSuccess: () => {
          setIsUpdateModalOpen(false);
          setSelectedDistrict(null);
        },
      },
    );
  }

  function handleCloseUpdateModal() {
    if (updateMutation.isPending) return;

    setIsUpdateModalOpen(false);
    setSelectedDistrict(null);
    updateMutation.reset();
  }

  return (
    <div className="space-y-5">
      {/* Page Header */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleOpenCreateModal}
          className="rounded-xl bg-[#ff851b] px-5 py-3 text-sm font-semibold text-[#111827] transition hover:bg-[#f4770b]"
        >
          + Add district
        </button>
      </div>

      {/* Districts Section */}
      <section className="rounded-[20px] bg-white p-4 shadow-sm sm:p-5">
        <DistrictFilters
          search={search}
          stateId={selectedState}
          status={status}
          states={states}
          onSearchChange={(value) =>
            handleFilterChange("search", value)
          }
          onStateChange={(value) =>
            handleFilterChange("state", value)
          }
          onStatusChange={(value) =>
            handleFilterChange("status", value)
          }
        />

        {districtsQuery.isLoading ? (
          <div className="py-12 text-center text-sm text-[#718096]">
            Loading districts...
          </div>
        ) : districtsQuery.isError ? (
          <div className="py-12 text-center text-sm text-red-500">
            Failed to load districts. Please try again.

            <button
              type="button"
              onClick={() => districtsQuery.refetch()}
              className="ml-2 font-semibold underline"
            >
              Retry
            </button>
          </div>
        ) : districts.length === 0 ? (
          <div className="py-12 text-center">
            <p className="font-semibold text-[#263746]">
              No districts found
            </p>

            <p className="mt-1 text-sm text-[#718096]">
              Try changing your search or filters.
            </p>
          </div>
        ) : (
          <>
            <DistrictsTable
              districts={districts}
              page={page}
              pageSize={PAGE_SIZE}
              isUpdating={statusMutation.isPending}
              onStatusChange={handleStatusChange}
              onEdit={handleOpenUpdateModal}
            />

            <DistrictsPagination
              page={page}
              totalPages={pagination?.totalPages ?? 1}
              total={pagination?.total ?? 0}
              pageSize={PAGE_SIZE}
              isFetching={districtsQuery.isFetching}
              onPageChange={setPage}
            />
          </>
        )}
      </section>

      {/* Create Single District Modal */}
      <CreateSingleDistrictModal
        isOpen={isCreateModalOpen}
        isSubmitting={createDistrictMutation.isPending}
        error={
          createDistrictMutation.isError
            ? createDistrictMutation.error instanceof Error
              ? createDistrictMutation.error.message
              : "Failed to create district."
            : undefined
        }
        states={states}
        isLoadingStates={statesQuery.isLoading}
        onClose={handleCloseCreateModal}
        onSubmit={handleCreateDistrict}
      />

      {/* Update District Modal */}
      <UpdateDistrictModal
        isOpen={isUpdateModalOpen}
        isSubmitting={updateMutation.isPending}
        error={
          updateMutation.isError
            ? updateMutation.error instanceof Error
              ? updateMutation.error.message
              : "Failed to update district."
            : undefined
        }
        district={selectedDistrict}
        states={states}
        onClose={handleCloseUpdateModal}
        onSubmit={handleUpdateDistrict}
      />
    </div>
  );
}
