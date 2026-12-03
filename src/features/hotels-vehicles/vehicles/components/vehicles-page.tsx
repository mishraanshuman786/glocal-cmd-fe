
"use client";

import { useEffect, useState } from "react";
import { Plus, CarFront } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";

import { VehicleFilters } from "./vehicle-filters";
import { VehiclesTable } from "./vehicles-table";
import { VehicleFormSlider } from "./vehicle-form-slider";

import {
  useCreateVehicle,
  useDeleteVehicle,
  useUpdateVehicle,
  useUpdateVehicleStatus,
  useVehicles,
  vehicleKeys,
} from "../hooks/use-vehicles";

import type {
  CreateVehiclePayload,
  GetVehiclesParams,
  Vehicle,
} from "../types/vehicles.types";

export function VehiclesPage() {
  const queryClient = useQueryClient();

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);

  const [isSliderOpen, setIsSliderOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);

  const limit = 10;

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 350);

    return () => clearTimeout(timer);
  }, [search]);

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, status]);

  // API parameters
  const params: GetVehiclesParams = {
    page: currentPage,
    limit,
    ...(debouncedSearch && { search: debouncedSearch }),
    ...(status !== "ALL" && {
      isActive: status === "ACTIVE",
    }),
  };

  // Queries
  const {
    data,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useVehicles(params);

  // Mutations
  const createMutation = useCreateVehicle();
  const updateMutation = useUpdateVehicle();
  const deleteMutation = useDeleteVehicle();
  const statusMutation = useUpdateVehicleStatus();

  const vehicles = data?.data ?? [];
  const pagination = data?.pagination;

  const isSubmitting =
    createMutation.isPending || updateMutation.isPending;

  // Open create slider
  const openCreateSlider = () => {
    setEditingVehicle(null);
    setIsSliderOpen(true);
  };

  // Open edit slider
  const openEditSlider = (vehicle: Vehicle) => {
    setEditingVehicle(vehicle);
    setIsSliderOpen(true);
  };

  // Close slider
  const closeSlider = () => {
    if (isSubmitting) return;

    setIsSliderOpen(false);
    setEditingVehicle(null);
  };

  // Create / Update vehicle
  const handleSubmit = (payload: CreateVehiclePayload) => {
    if (editingVehicle) {
      updateMutation.mutate(
        {
          id: editingVehicle.id,
          payload,
        },
        {
          onSuccess: () => {
            setIsSliderOpen(false);
            setEditingVehicle(null);
          },
        },
      );

      return;
    }

    createMutation.mutate(payload, {
      onSuccess: () => {
        setIsSliderOpen(false);
        setEditingVehicle(null);
        setCurrentPage(1);
      },
    });
  };

  // Delete vehicle
  const handleDelete = (vehicle: Vehicle) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete vehicle ${vehicle.vehicleNumber}?`,
    );

    if (!confirmed) return;

    deleteMutation.mutate(vehicle.id);
  };

  // Change vehicle status
  const handleStatusChange = (vehicle: Vehicle) => {
    const nextStatus = !vehicle.isActive;

    const confirmed = window.confirm(
      `Are you sure you want to mark ${vehicle.vehicleNumber} as ${
        nextStatus ? "Active" : "Inactive"
      }?`,
    );

    if (!confirmed) return;

    statusMutation.mutate({
      id: vehicle.id,
      isActive: nextStatus,
    });
  };

  // Refresh vehicles
  const handleRefresh = async () => {
    await queryClient.invalidateQueries({
      queryKey: vehicleKeys.all,
    });

    await refetch();
  };

  return (
    <div className="space-y-5">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf5fc] text-[#0879bd]">
            <CarFront size={21} />
          </div>

          <div>
            <h1 className="text-xl font-semibold text-[#263746]">
              Vehicles
            </h1>

            <p className="mt-0.5 text-sm text-[#8998a7]">
              Manage vehicles, operators, and their rates.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={openCreateSlider}
          className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#ff851b] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#f4770b]"
        >
          <Plus size={18} />
          Add Vehicle
        </button>
      </div>

      {/* Filters */}
      <VehicleFilters
        search={search}
        status={status}
        isRefreshing={isFetching}
        onSearchChange={setSearch}
        onStatusChange={setStatus}
        onRefresh={handleRefresh}
      />

      {/* Error */}
      {isError && (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-rose-200 bg-rose-50 px-4 py-8 text-center">
          <p className="text-sm font-medium text-rose-700">
            Unable to load vehicles.
          </p>

          <p className="mt-1 text-xs text-rose-600">
            Please check your connection and try again.
          </p>

          <button
            type="button"
            onClick={() => refetch()}
            className="mt-3 rounded-full bg-white px-4 py-2 text-sm font-medium text-rose-700 shadow-sm transition hover:bg-rose-100"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Vehicles Table with integrated pagination */}
      {!isError && (
        <VehiclesTable
          vehicles={vehicles}
          pagination={pagination}
          isLoading={isLoading}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
          onEdit={openEditSlider}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
        />
      )}

      {/* Vehicle Form Slider */}
      <VehicleFormSlider
        isOpen={isSliderOpen}
        vehicle={editingVehicle}
        isSubmitting={isSubmitting}
        onClose={closeSlider}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
