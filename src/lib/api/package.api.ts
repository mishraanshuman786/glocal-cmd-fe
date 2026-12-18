
import { api } from "../axios";

import type {
  CreatePackagePayload,
  UpdatePackagePayload,
  PackageQueryParams,
  PackageListResponse,
  PackageDetailsResponse,
  PackageStatus,
  AssignPackageDaysPayload,
  ReplacePackageTransfersPayload,
} from "@/features/operations/packages/types/package.types";

const BASE_URL = "/packages";

export const packagesApi = {
  getAll: async (params: PackageQueryParams) => {
    const { data } = await api.get<PackageListResponse>(BASE_URL, {
      params,
    });
    return data;
  },

  getById: async (id: string) => {
    const { data } = await api.get<PackageDetailsResponse>(
      `${BASE_URL}/${id}`,
    );
    return data;
  },

  create: async (payload: CreatePackagePayload) => {
    const { data } = await api.post(BASE_URL, payload);
    return data;
  },

  update: async (id: string, payload: UpdatePackagePayload) => {
    const { data } = await api.patch(`${BASE_URL}/${id}`, payload);
    return data;
  },

  assignItineraryDays: async (
    id: string,
    payload: AssignPackageDaysPayload,
  ) => {
    const { data } = await api.put(
      `${BASE_URL}/${id}/itinerary-days`,
      payload,
    );
    return data;
  },

  applyItineraryTemplate: async (id: string, templateId: string) => {
    const { data } = await api.post(
      `${BASE_URL}/${id}/apply-itinerary-template`,
      { templateId },
    );
    return data;
  },

  replaceTransfers: async (
    id: string,
    payload: ReplacePackageTransfersPayload,
  ) => {
    const { data } = await api.put(
      `${BASE_URL}/${id}/transfers`,
      payload,
    );
    return data;
  },

  updateStatus: async (id: string, status: PackageStatus) => {
    const { data } = await api.patch(`${BASE_URL}/${id}/status`, {
      status,
    });
    return data;
  },

  delete: async (id: string) => {
    const { data } = await api.delete(`${BASE_URL}/${id}`);
    return data;
  },

  copy: async (id: string, title: string) => {
    const { data } = await api.post(`${BASE_URL}/${id}/copy`, { title });
    return data;
  },
};
