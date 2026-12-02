import { api } from "../axios";

import type { CreateVehicleTypePayload, DeleteVehicleTypeResponse, GetVehicleTypesParams, UpdateVehicleTypePayload, UpdateVehicleTypeStatusPayload, VehicleTypeResponse, VehicleTypesListResponse } from "@/features/masters/vehicle-types/types/vehicle-types.type";


export const vehicleTypeApi = {
  getAll: async (params?: GetVehicleTypesParams) => {
    const response = await api.get<VehicleTypesListResponse>(
      "/masters/vehicle-types",
      { params },
    );

    return response.data;
  },

  getById: async (id: string) => {
    const response = await api.get<VehicleTypeResponse>(
      `/masters/vehicle-types/${id}`,
    );

    return response.data;
  },

  create: async (payload: CreateVehicleTypePayload) => {
    const response = await api.post<VehicleTypeResponse>(
      "/masters/vehicle-types",
      payload,
    );

    return response.data;
  },

  update: async (
    id: string,
    payload: UpdateVehicleTypePayload,
  ) => {
    const response = await api.patch<VehicleTypeResponse>(
      `/masters/vehicle-types/${id}`,
      payload,
    );

    return response.data;
  },

  updateStatus: async (
    id: string,
    payload: UpdateVehicleTypeStatusPayload,
  ) => {
    const response = await api.patch<VehicleTypeResponse>(
      `/masters/vehicle-types/${id}/status`,
      payload,
    );

    return response.data;
  },

  delete: async (id: string) => {
    const response = await api.delete<DeleteVehicleTypeResponse>(
      `/masters/vehicle-types/${id}`,
    );

    return response.data;
  },
};