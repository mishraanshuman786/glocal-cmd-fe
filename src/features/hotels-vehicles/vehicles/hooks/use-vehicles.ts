"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import {
  createVehicle,
  deleteVehicle,
  getVehicleById,
  getVehicles,
  getVehicleStates,
  getVehicleTypes,
  updateVehicle,
  updateVehicleStatus,
} from "@/lib/api/vehicles.api";

import type {
  GetVehiclesParams,
  MasterListResponse,
  VehicleState,
  VehicleType,
} from "../types/vehicles.types";

export const vehicleKeys = {
  all: ["vehicles"] as const,
  lists: () => [...vehicleKeys.all, "list"] as const,
  list: (params: GetVehiclesParams) =>
    [...vehicleKeys.lists(), params] as const,
  details: () => [...vehicleKeys.all, "detail"] as const,
  detail: (id: string) => [...vehicleKeys.details(), id] as const,
  types: ["vehicle-types"] as const,
  states: ["vehicle-states"] as const,
};

export function useVehicles(params: GetVehiclesParams) {
  return useQuery({
    queryKey: vehicleKeys.list(params),
    queryFn: () => getVehicles(params),
    placeholderData: (previousData) => previousData,
  });
}

export function useVehicleById(id: string, enabled = true) {
  return useQuery({
    queryKey: vehicleKeys.detail(id),
    queryFn: () => getVehicleById(id),
    enabled: Boolean(id) && enabled,
  });
}

function extractMasterItems<T>(
  response: MasterListResponse<T> | undefined,
): T[] {
  if (!response) return [];

  if (Array.isArray(response.data)) {
    return response.data;
  }

  if (Array.isArray(response.data?.data)) {
    return response.data.data;
  }

  return [];
}

export function useVehicleTypes() {
  return useQuery({
    queryKey: vehicleKeys.types,
    queryFn: getVehicleTypes,
    select: (response) => extractMasterItems<VehicleType>(response),
  });
}

export function useVehicleStates() {
  return useQuery({
    queryKey: vehicleKeys.states,
    queryFn: getVehicleStates,
    select: (response) => extractMasterItems<VehicleState>(response),
  });
}

export function useCreateVehicle() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createVehicle,
    onSuccess: (response) => {
      toast.success(response.message || "Vehicle created successfully");
      queryClient.invalidateQueries({ queryKey: vehicleKeys.all });
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to create vehicle");
    },
  });
}

export function useUpdateVehicle() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: Parameters<typeof updateVehicle>[1];
    }) => updateVehicle(id, payload),

    onSuccess: (response, variables) => {
      toast.success(response.message || "Vehicle updated successfully");

      queryClient.invalidateQueries({ queryKey: vehicleKeys.all });
      queryClient.invalidateQueries({
        queryKey: vehicleKeys.detail(variables.id),
      });
    },

    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to update vehicle");
    },
  });
}

export function useUpdateVehicleStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) =>
      updateVehicleStatus(id, { isActive }),

    onSuccess: (response) => {
      toast.success(response.message || "Vehicle status updated");
      queryClient.invalidateQueries({ queryKey: vehicleKeys.all });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message || "Failed to update vehicle status",
      );
    },
  });
}

export function useDeleteVehicle() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteVehicle,

    onSuccess: (response) => {
      toast.success(response.message || "Vehicle deleted successfully");
      queryClient.invalidateQueries({ queryKey: vehicleKeys.all });
    },

    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to delete vehicle");
    },
  });
}
