import { api } from "../axios";
import type {
  CreateDistrictPayload,
  CreateDistrictResponse,
  DeleteDistrictResponse,
  DistrictDetailsResponse,
  DistrictsListResponse,
  GetDistrictsParams,
  UpdateDistrictPayload,
  UpdateDistrictStatusPayload,
  UpdateDistrictStatusResponse,
  CreateDistrictsBulkPayload,
  CreateDistrictsBulkResponse
} from "@/features/masters/districts/types/district.types";

export const districtApi = {
  getAll: async (params: GetDistrictsParams): Promise<DistrictsListResponse> => {
    const { data } = await api.get<DistrictsListResponse>(
      "/masters/districts",
      { params },
    );
    return data;
  },
  getById: async (id: string): Promise<DistrictDetailsResponse> => {
    const { data } = await api.get<DistrictDetailsResponse>(
      `/masters/districts/${id}`,
    );
    return data;
  },
  create: async (
    payload: CreateDistrictPayload,
  ): Promise<CreateDistrictResponse> => {
    const { data } = await api.post<CreateDistrictResponse>(
      "/masters/districts",
      payload,
    );

    return data;
  },
  createMany: async (
  payload: CreateDistrictsBulkPayload,
): Promise<CreateDistrictsBulkResponse> => {
  const response = await api.post<CreateDistrictsBulkResponse>(
    "/masters/districts/bulk",
    payload,
  );

  return response.data;
},
  update: async (
    id: string,
    payload: UpdateDistrictPayload,
  ): Promise<DistrictDetailsResponse> => {
    const { data } = await api.patch<DistrictDetailsResponse>(
      `/masters/districts/${id}`,
      payload,
    );
    return data;
  },
  updateStatus: async (
    id: string,
    payload: UpdateDistrictStatusPayload,
  ): Promise<UpdateDistrictStatusResponse> => {
    const { data } = await api.patch<UpdateDistrictStatusResponse>(
      `/masters/districts/${id}/status`,
      payload,
    );
    return data;
  },
  delete: async (id: string): Promise<DeleteDistrictResponse> => {
    const { data } = await api.delete<DeleteDistrictResponse>(
      `/masters/districts/${id}`,
    );
    return data;
  },
};
