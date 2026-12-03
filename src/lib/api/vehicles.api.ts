import { api } from "@/lib/axios";

import type {
  CreateVehiclePayload,
  DeleteVehicleResponse,
  GetVehiclesParams,
  MasterListResponse,
  Vehicle,
  VehicleMutationResponse,
  VehicleResponse,
  VehicleState,
  VehicleType,
  VehiclesListResponse,
  UpdateVehiclePayload,
  UpdateVehicleStatusPayload,
} from "@/features/hotels-vehicles/vehicles/types/vehicles.types";
export const getVehicles = async (
  params: GetVehiclesParams,
): Promise<VehiclesListResponse> => {
  const response = await api.get("/hotels-vehicles/vehicles", {
    params,
  });

  return response.data;
};

export const getVehicleById = async (id: string): Promise<VehicleResponse> => {
  const response = await api.get(`/hotels-vehicles/vehicles/${id}`);

  return response.data;
};

export const createVehicle = async (
  payload: CreateVehiclePayload,
): Promise<VehicleMutationResponse> => {
  const response = await api.post("/hotels-vehicles/vehicles", payload);

  return response.data;
};

export const updateVehicle = async (
  id: string,
  payload: UpdateVehiclePayload,
): Promise<VehicleMutationResponse> => {
  const response = await api.patch(`/hotels-vehicles/vehicles/${id}`, payload);

  return response.data;
};

export const updateVehicleStatus = async (
  id: string,
  payload: UpdateVehicleStatusPayload,
): Promise<VehicleMutationResponse> => {
  const response = await api.patch(
    `/hotels-vehicles/vehicles/${id}/status`,
    payload,
  );

  return response.data;
};

export const deleteVehicle = async (
  id: string,
): Promise<DeleteVehicleResponse> => {
  const response = await api.delete(`/hotels-vehicles/vehicles/${id}`);

  return response.data;
};

export const getVehicleTypes = async (): Promise<
  MasterListResponse<VehicleType>
> => {
  const response = await api.get("/masters/vehicle-types", {
    params: {
      page: 1,
      limit: 100,
      isActive: true,
    },
  });

  return response.data;
};

export const getVehicleStates = async (): Promise<
  MasterListResponse<VehicleState>
> => {
  const response = await api.get("/masters/states", {
    params: {
      page: 1,
      limit: 100,
      isActive: true,
    },
  });

  return response.data;
};
