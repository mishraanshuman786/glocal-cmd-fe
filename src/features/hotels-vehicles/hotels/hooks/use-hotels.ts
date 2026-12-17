
"use client";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { toast } from "sonner";

import {
  createHotel,
  deleteHotel,
  getHotelById,
  getHotels,
  updateHotel,
  updateHotelStatus,
} from "@/lib/api/hotels.api";

import type {
  GetHotelsParams,
} from "../types/hotel.types";

export const hotelKeys = {
  all: ["hotels"] as const,
  lists: () => [...hotelKeys.all, "list"] as const,
  list: (params: GetHotelsParams) =>
    [...hotelKeys.lists(), params] as const,
  details: () => [...hotelKeys.all, "detail"] as const,
  detail: (id: string) => [...hotelKeys.details(), id] as const,
};

export function useHotels(params: GetHotelsParams) {
  return useQuery({
    queryKey: hotelKeys.list(params),
    queryFn: () => getHotels(params),
    placeholderData: (previousData) => previousData,
  });
}

export function useHotelById(id: string, enabled = true) {
  return useQuery({
    queryKey: hotelKeys.detail(id),
    queryFn: () => getHotelById(id),
    enabled: Boolean(id) && enabled,
  });
}

export function useCreateHotel() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createHotel,

    onSuccess: (response) => {
      toast.success(
        response.message || "Hotel created successfully",
      );

      queryClient.invalidateQueries({
        queryKey: hotelKeys.all,
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to create hotel",
      );
    },
  });
}

export function useUpdateHotel(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: Parameters<typeof updateHotel>[1]) =>
      updateHotel(id, payload),

    onSuccess: (response) => {
      toast.success(
        response.message || "Hotel updated successfully",
      );

      queryClient.invalidateQueries({
        queryKey: hotelKeys.all,
      });

      queryClient.invalidateQueries({
        queryKey: hotelKeys.detail(id),
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to update hotel",
      );
    },
  });
}

export function useUpdateHotelStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      isActive,
    }: {
      id: string;
      isActive: boolean;
    }) => updateHotelStatus(id, { isActive }),

    onSuccess: (response) => {
      toast.success(
        response.message || "Hotel status updated",
      );

      queryClient.invalidateQueries({
        queryKey: hotelKeys.all,
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to update hotel status",
      );
    },
  });
}

export function useDeleteHotel() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteHotel,

    onSuccess: (response) => {
      toast.success(
        response.message || "Hotel deleted successfully",
      );

      queryClient.invalidateQueries({
        queryKey: hotelKeys.all,
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to delete hotel",
      );
    },
  });
}
