"use client";

import { useEffect, useMemo, useState } from "react";
import { Building2, Plus, Search, Loader2 } from "lucide-react";

import { toast } from "sonner";

import {
  useCreateHotel,
  useDeleteHotel,
  useHotelStates,
  useHotels,
  useUpdateHotel,
} from "@/features/hotels-vehicles/hotels/hooks/use-hotels";

import { HotelFormSlider } from "@/features/hotels-vehicles/hotels/components/hotel-form-slider";
import { HotelsTable } from "@/features/hotels-vehicles/hotels/components/hotels-table";

import type {
  CreateHotelPayload,
  Hotel,
} from "@/features/hotels-vehicles/hotels/types/hotel.types";
import { HotelFilters } from "@/features/hotels-vehicles/hotels/components/hotel-filters";

type HotelStatusFilter = "ALL" | "ACTIVE" | "INACTIVE";

export default function HotelsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<HotelStatusFilter>("ALL");
  const [page, setPage] = useState(1);
  const limit = 10;

  const [isSliderOpen, setIsSliderOpen] = useState(false);
  const [editingHotel, setEditingHotel] = useState<Hotel | null>(null);

  // Reset pagination when search or status changes.
  useEffect(() => {
    setPage(1);
  }, [search, status]);

  // API query parameters.
  const queryParams = useMemo(
    () => ({
      search: search.trim() || undefined,
      isActive: status === "ALL" ? undefined : status === "ACTIVE",
      page,
      limit,
    }),
    [search, status, page],
  );

  // Queries.
  const hotelsQuery = useHotels(queryParams);
  const statesQuery = useHotelStates();

  // Mutations.
  const createHotelMutation = useCreateHotel();

  const updateHotelMutation = useUpdateHotel(editingHotel?.id ?? "");

  const deleteHotelMutation = useDeleteHotel();

  // State dropdown data.
  const states = statesQuery.data?.data ?? [];

  // Hotel list.
  const hotels = hotelsQuery.data?.data ?? [];
  const pagination = hotelsQuery.data?.pagination;

  const isSubmitting =
    createHotelMutation.isPending || updateHotelMutation.isPending;

  // Open create slider.
  const handleCreateClick = () => {
    setEditingHotel(null);
    setIsSliderOpen(true);
  };

  // Open update slider.
  const handleEditClick = (hotel: Hotel) => {
    setEditingHotel(hotel);
    setIsSliderOpen(true);
  };

  // Close slider.
  const handleCloseSlider = () => {
    if (isSubmitting) return;

    setIsSliderOpen(false);
    setEditingHotel(null);
  };

  // Create or update hotel.
  const handleSubmit = async (payload: CreateHotelPayload) => {
    try {
      if (editingHotel) {
        await updateHotelMutation.mutateAsync(payload);
      } else {
        await createHotelMutation.mutateAsync(payload);
      }

      setIsSliderOpen(false);
      setEditingHotel(null);
    } catch {
      // Mutation hooks already display the error toast.
    }
  };

  // Delete hotel.
  const handleDelete = async (hotel: Hotel) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${hotel.hotelName}"? This action cannot be undone.`,
    );

    if (!confirmed) return;

    try {
      await deleteHotelMutation.mutateAsync(hotel.id);
    } catch {
      // Mutation hook already displays the error toast.
    }
  };

  return (
    <div className="space-y-5">
      {/* Page heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Building2 size={22} className="text-[#0879bd]" />

            <h2 className="text-xl font-bold text-[#10243a]">Hotels</h2>
          </div>

          <p className="mt-1 text-sm text-[#718096]">
            Manage your hotel information and contact details.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCreateClick}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#ff851b] hover:bg-[#f4770b] px-5 py-3 text-sm font-semibold text-white shadow-sm transition "
        >
          <Plus size={18} />
          Add Hotel
        </button>
      </div>

      {/* Hotel Filters */}
      <HotelFilters
        search={search}
        status={status}
        onSearchChange={setSearch}
        onStatusChange={(value) => setStatus(value as HotelStatusFilter)}
        onRefresh={() => hotelsQuery.refetch()}
        isRefreshing={hotelsQuery.isFetching}
      />

      {/* State loading/error */}
      {statesQuery.isError && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          Unable to load states. Please refresh and try again.
        </div>
      )}

      {/* Hotels error */}
      {hotelsQuery.isError && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {(hotelsQuery.error as any)?.response?.data?.message ||
            "Unable to load hotels. Please try again."}
        </div>
      )}

      {/* Hotels table */}
      <HotelsTable
        hotels={hotels}
        pagination={pagination}
        isLoading={hotelsQuery.isLoading}
        onEdit={handleEditClick}
        onDelete={handleDelete}
        currentPage={page}
        onPageChange={setPage}
      />

      {/* Create / Update slider */}
      <HotelFormSlider
        isOpen={isSliderOpen}
        hotel={editingHotel}
        states={states}
        isSubmitting={isSubmitting}
        onClose={handleCloseSlider}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
