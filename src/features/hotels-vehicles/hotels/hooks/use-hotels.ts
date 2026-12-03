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
  getHotelStates,
  getHotels,
  updateHotel,
  updateHotelStatus,
} from "@/lib/api/hotels.api";



import type {
  CreateHotelPayload,
  GetHotelsParams,
  UpdateHotelPayload,
  UpdateHotelStatusPayload,
} from "../types/hotel.types";

export const hotelKeys = {
  all: ["hotels"] as const,
  lists: () => [...hotelKeys.all, "list"] as const,
  list: (params: GetHotelsParams) =>
    [...hotelKeys.lists(), params] as const,
  details: () => [...hotelKeys.all, "detail"] as const,
  detail: (id: string) => [...hotelKeys.details(), id] as const,
  states: ["hotel-states"] as const,
};

export function useHotels(params: GetHotelsParams) {
  return useQuery({
    queryKey: hotelKeys.list(params),
    queryFn: () => getHotels(params),
  });
}

export function useHotelById(id: string) {
  return useQuery({
    queryKey: hotelKeys.detail(id),
    queryFn: () => getHotelById(id),
    enabled: !!id,
  });
}

export function useHotelStates() {
  return useQuery({
    queryKey: hotelKeys.states,
    queryFn: getHotelStates,
    staleTime: 5 * 60 * 1000,
  });
}

export function useCreateHotel() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateHotelPayload) =>
      createHotel(payload),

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
    mutationFn: (payload: UpdateHotelPayload) =>
      updateHotel(id, payload),

    onSuccess: (response) => {
      toast.success(
        response.message || "Hotel updated successfully",
      );

      queryClient.invalidateQueries({
        queryKey: hotelKeys.all,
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

export function useUpdateHotelStatus(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateHotelStatusPayload) =>
      updateHotelStatus(id, payload),

    onSuccess: (response) => {
      toast.success(
        response.message || "Hotel status updated successfully",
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
    mutationFn: (id: string) => deleteHotel(id),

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