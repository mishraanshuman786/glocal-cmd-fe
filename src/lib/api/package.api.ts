
import { api } from "../axios";

import type {
  CreatePackagePayload,
  UpdatePackagePayload,
  PackageQueryParams,
  PackageListResponse,
  PackageDetailsResponse,
  PackageStatus,
} from "@/features/operations/packages/types/package.types";

const BASE_URL = "/packages";

export const packagesApi = {
  getAll: async (params: PackageQueryParams) => {
    const response = await api.get<PackageListResponse>(BASE_URL, {
      params,
    });

    return response.data;
  },

  getById: async (id: string) => {
    const response = await api.get<PackageDetailsResponse>(
      `${BASE_URL}/${id}`,
    );

    return response.data;
  },

  create: async (payload: CreatePackagePayload) => {
    const response = await api.post(BASE_URL, payload);
    return response.data;
  },

  update: async (id: string, payload: UpdatePackagePayload) => {
    const response = await api.patch(`${BASE_URL}/${id}`, payload);
    return response.data;
  },

  updateStatus: async (id: string, status: PackageStatus) => {
    const response = await api.patch(`${BASE_URL}/${id}/status`, {
      status,
    });

    return response.data;
  },

  delete: async (id: string) => {
    const response = await api.delete(`${BASE_URL}/${id}`);
    return response.data;
  },

  copy: async (id: string, title: string) => {
    const response = await api.post(`${BASE_URL}/${id}/copy`, {
      title,
    });

    return response.data;
  },
};
