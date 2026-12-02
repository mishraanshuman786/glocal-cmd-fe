"use client";

import { useState } from "react";
import { Plus, Car, Loader2 } from "lucide-react";

import { VehicleTypeFilters } from "@/features/masters/vehicle-types/components/vehicle-type-filters";
import { VehicleTypeModal } from "@/features/masters/vehicle-types/components/vehicle-type-modal";
import { VehicleTypesTable } from "@/features/masters/vehicle-types/components/vehicle-types-table";


import { useCreateVehicleType } from "@/features/masters/vehicle-types/hooks/use-create-vehicle-type";
import { useUpdateVehicleType } from "@/features/masters/vehicle-types/hooks/use-update-vehicle-type";
import { useUpdateVehicleTypeStatus } from "@/features/masters/vehicle-types/hooks/use-update-vehicle-type-status";
import { useDeleteVehicleType } from "@/features/masters/vehicle-types/hooks/use-delete-vehicle-type";

import type { CreateVehicleTypePayload, VehicleType } from "@/features/masters/vehicle-types/types/vehicle-types.type";
import { useVehicleTypes } from "@/features/masters/vehicle-types/hooks/use-vehicle-types";

export default function VehicleTypesPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [limit] = useState(10);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVehicleType, setEditingVehicleType] =
    useState<VehicleType | null>(null);

  const queryParams = {
    search: search.trim() || undefined,
    isActive: status === "all" ? undefined : status === "true",
    page,
    limit,
  };

  const { data, isLoading, isFetching, refetch } = useVehicleTypes(queryParams);

  const createMutation = useCreateVehicleType();
  const updateMutation = useUpdateVehicleType();
  const statusMutation = useUpdateVehicleTypeStatus();
  const deleteMutation = useDeleteVehicleType();

  const vehicleTypes = data?.data ?? [];
  const pagination = data?.pagination;

  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  const openCreateModal = () => {
    setEditingVehicleType(null);
    setIsModalOpen(true);
  };

  const openEditModal = (vehicleType: VehicleType) => {
    setEditingVehicleType(vehicleType);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    if (isSubmitting) return;

    setIsModalOpen(false);
    setEditingVehicleType(null);
  };

  const handleSubmit = (payload: CreateVehicleTypePayload) => {
    if (editingVehicleType) {
      updateMutation.mutate(
        {
          id: editingVehicleType.id,
          payload,
        },
        {
          onSuccess: () => {
            setIsModalOpen(false);
            setEditingVehicleType(null);
          },
        },
      );

      return;
    }

    createMutation.mutate(payload, {
      onSuccess: () => {
        setIsModalOpen(false);
        setEditingVehicleType(null);
        setPage(1);
      },
    });
  };

  const handleStatusChange = (id: string, isActive: boolean) => {
    statusMutation.mutate({
      id,
      payload: { isActive },
    });
  };

  const handleDelete = (id: string) => {
    deleteMutation.mutate(id, {
      onSuccess: () => {
        // If the current page becomes empty after deletion,
        // navigate to the previous page.
        if (vehicleTypes.length === 1 && page > 1) {
          setPage((previous) => previous - 1);
        }
      },
    });
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleStatusFilterChange = (value: string) => {
    setStatus(value);
    setPage(1);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#0879bd]">
              <Car size={21} />
            </div>

            <div>
              <h1 className="text-xl font-semibold text-gray-800">
                Vehicle Types
              </h1>

              <p className="mt-0.5 text-sm text-gray-500">
                Manage your vehicle types here.
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="flex h-10 items-center justify-center gap-2 rounded-lg bg-[#0879bd] px-4 text-sm font-medium text-white transition hover:bg-[#066ba8]"
        >
          <Plus size={17} />
          Add Vehicle Type
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
          <p className="text-sm text-gray-500">Total Vehicle Types</p>

          <p className="mt-2 text-2xl font-semibold text-gray-800">
            {pagination?.total ?? 0}
          </p>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
          <p className="text-sm text-gray-500">Active Vehicle Types</p>

          <p className="mt-2 text-2xl font-semibold text-green-600">
            {isLoading
              ? "—"
              : vehicleTypes.filter((item: VehicleType) => item.isActive)
                  .length}
          </p>

          <p className="mt-1 text-xs text-gray-400">
            Active records on this page
          </p>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
          <p className="text-sm text-gray-500">Inactive Vehicle Types</p>

          <p className="mt-2 text-2xl font-semibold text-gray-600">
            {isLoading
              ? "—"
              : vehicleTypes.filter((item: VehicleType) => !item.isActive)
                  .length}
          </p>

          <p className="mt-1 text-xs text-gray-400">
            Inactive records on this page
          </p>
        </div>
      </div>

      {/* Listing */}
      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="border-b border-gray-100 p-4">
          <div className="flex flex-col gap-1">
            <h2 className="text-base font-semibold text-gray-800">
              All Vehicle Types
            </h2>

            <p className="text-sm text-gray-500">
              View and manage your vehicle type records.
            </p>
          </div>

          <div className="mt-4">
            <VehicleTypeFilters
              search={search}
              status={status}
              onSearchChange={handleSearchChange}
              onStatusChange={handleStatusFilterChange}
              onRefresh={() => refetch()}
              isRefreshing={isFetching}
            />
          </div>
        </div>

        <VehicleTypesTable
          vehicleTypes={vehicleTypes}
          isLoading={isLoading}
          onEdit={openEditModal}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
          isDeleting={deleteMutation.isPending}
          isUpdatingStatus={statusMutation.isPending}
        />

        {/* Pagination */}
        {pagination && pagination.totalPages > 0 && (
          <div className="flex flex-col gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-medium text-gray-700">
                {pagination.total === 0 ? 0 : (page - 1) * limit + 1}
              </span>{" "}
              to{" "}
              <span className="font-medium text-gray-700">
                {Math.min(page * limit, pagination.total)}
              </span>{" "}
              of{" "}
              <span className="font-medium text-gray-700">
                {pagination.total}
              </span>{" "}
              records
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1 || isFetching}
                onClick={() => setPage((previous) => previous - 1)}
                className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              <span className="px-2 text-sm text-gray-600">
                Page {pagination.page} of {pagination.totalPages}
              </span>

              <button
                type="button"
                disabled={page >= pagination.totalPages || isFetching}
                onClick={() => setPage((previous) => previous + 1)}
                className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Create/Edit Modal */}
      <VehicleTypeModal
        isOpen={isModalOpen}
        editingVehicleType={editingVehicleType}
        isSubmitting={isSubmitting}
        onClose={closeModal}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
