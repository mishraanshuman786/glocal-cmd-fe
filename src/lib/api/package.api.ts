import { api } from "../axios";

import type {
  CreatePackagePayload,
  DeletePackageResponse,
  GetPackagesParams,
  PackageResponse,
  PackagesListResponse,
  UpdatePackagePayload,
} from "@/features/masters/packages/types/package.types";

export const packageApi = {
  create: async (payload: CreatePackagePayload) => {
    const { data } = await api.post<PackageResponse>(
      "/masters/packages",
      payload,
    );

    return data;
  },

  getAll: async (params?: GetPackagesParams) => {
    const { data } = await api.get<PackagesListResponse>(
      "/masters/packages",
      { params },
    );

    return data;
  },

  getById: async (id: string) => {
    const { data } = await api.get<PackageResponse>(
      `/masters/packages/${id}`,
    );

    return data;
  },

  update: async (id: string, payload: UpdatePackagePayload) => {
    const { data } = await api.patch<PackageResponse>(
      `/masters/packages/${id}`,
      payload,
    );

    return data;
  },

  updateStatus: async (
    id: string,
    payload: { isActive: boolean },
  ) => {
    const { data } = await api.patch<PackageResponse>(
      `/masters/packages/${id}/status`,
      payload,
    );

    return data;
  },

  delete: async (id: string) => {
    const { data } = await api.delete<DeletePackageResponse>(
      `/masters/packages/${id}`,
    );

    return data;
  },
};