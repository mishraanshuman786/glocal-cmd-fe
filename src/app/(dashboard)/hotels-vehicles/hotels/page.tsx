
"use client";

import { useEffect, useMemo, useState } from "react";
import { Building2, Plus } from "lucide-react";

import {
  useCreateHotel,
  useDeleteHotel,
  useHotels,
  useUpdateHotel,
} from "@/features/hotels-vehicles/hotels/hooks/use-hotels";

import { HotelFormSlider } from "@/features/hotels-vehicles/hotels/components/hotel-form-slider";
import { HotelsTable } from "@/features/hotels-vehicles/hotels/components/hotels-table";
import { HotelFilters } from "@/features/hotels-vehicles/hotels/components/hotel-filters";

import type {
  CreateHotelPayload,
  Hotel,
} from "@/features/hotels-vehicles/hotels/types/hotel.types";

type HotelStatusFilter = "ALL" | "ACTIVE" | "INACTIVE";

export default function HotelsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] =
    useState<HotelStatusFilter>("ALL");
  const [page, setPage] = useState(1);

  const limit = 10;

  const [isSliderOpen, setIsSliderOpen] = useState(false);
  const [editingHotel, setEditingHotel] =
    useState<Hotel | null>(null);

  useEffect(() => {
    setPage(1);
  }, [search, status]);

  const queryParams = useMemo(
    () => ({
      search: search.trim() || undefined,
      isActive:
        status === "ALL" ? undefined : status === "ACTIVE",
      page,
      limit,
    }),
    [search, status, page],
  );

  const hotelsQuery = useHotels(queryParams);

  const createHotelMutation = useCreateHotel();

  const updateHotelMutation = useUpdateHotel(
    editingHotel?.id ?? "",
  );

  const deleteHotelMutation = useDeleteHotel();

  const hotels = hotelsQuery.data?.data ?? [];
  const pagination = hotelsQuery.data?.pagination;

  const isSubmitting =
    createHotelMutation.isPending ||
    updateHotelMutation.isPending;

  const handleCreateClick = () => {
    setEditingHotel(null);
    setIsSliderOpen(true);
  };

  const handleEditClick = (hotel: Hotel) => {
    setEditingHotel(hotel);
    setIsSliderOpen(true);
  };

  const handleCloseSlider = () => {
    if (isSubmitting) return;

    setIsSliderOpen(false);
    setEditingHotel(null);
  };

  const handleSubmit = async (
    payload: CreateHotelPayload,
  ) => {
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

  const handleDelete = async (hotel: Hotel) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${hotel.hotelName}"? This action cannot be undone.`,
    );

    if (!confirmed) return;

    try {
      await deleteHotelMutation.mutateAsync(hotel.id);
    } catch {
      // Mutation hooks already display the error toast.
    }
  };

  return (
    <div className="space-y-5">
      {/* Page heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Building2
              size={22}
              className="text-[#0879bd]"
            />

            <h2 className="text-xl font-bold text-[#10243a]">
              Hotels
            </h2>
          </div>

          <p className="mt-1 text-sm text-[#718096]">
            Manage your hotel information and contact details.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCreateClick}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#ff851b] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#f4770b]"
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
        onStatusChange={(value) =>
          setStatus(value as HotelStatusFilter)
        }
        onRefresh={() => hotelsQuery.refetch()}
        isRefreshing={hotelsQuery.isFetching}
      />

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
        isSubmitting={isSubmitting}
        onClose={handleCloseSlider}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
