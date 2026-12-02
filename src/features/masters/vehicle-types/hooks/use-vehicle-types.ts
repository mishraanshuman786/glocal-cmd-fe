import { useQuery } from "@tanstack/react-query";

import { vehicleTypeApi } from "@/lib/api/vehicle-type.api";

import type { GetVehicleTypesParams } from "../types/vehicle-types.type";

export const vehicleTypeKeys = {
  all: ["vehicle-types"] as const,
  lists: () => [...vehicleTypeKeys.all, "list"] as const,
  list: (params?: GetVehicleTypesParams) =>
    [...vehicleTypeKeys.lists(), params] as const,
  details: () => [...vehicleTypeKeys.all, "detail"] as const,
  detail: (id: string) =>
    [...vehicleTypeKeys.details(), id] as const,
};

export const useVehicleTypes = (
  params?: GetVehicleTypesParams,
) => {
  return useQuery({
    queryKey: vehicleTypeKeys.list(params),
    queryFn: () => vehicleTypeApi.getAll(params),
  });
};

export const useVehicleType = (id: string) => {
  return useQuery({
    queryKey: vehicleTypeKeys.detail(id),
    queryFn: () => vehicleTypeApi.getById(id),
    enabled: !!id,
  });
};