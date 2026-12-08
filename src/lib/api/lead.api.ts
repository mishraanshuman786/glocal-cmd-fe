
import { api } from "../axios";

import type {
  Lead,
  LeadDetailResponse,
  LeadListParams,
  LeadListResponse,
  LeadStatusPayload,
} from "@/features/leads/types/lead.types";

export const leadApi = {
  getAll: async (
    params: LeadListParams,
  ): Promise<LeadListResponse> => {
    const { data } = await api.get<LeadListResponse>("/enquiries", {
      params,
    });

    return data;
  },

  getById: async (id: string): Promise<LeadDetailResponse> => {
    const { data } = await api.get<LeadDetailResponse>(
      `/enquiries/${id}`,
    );

    return data;
  },

  create: async (payload: Partial<Lead>): Promise<Lead> => {
    const { data } = await api.post<Lead>("/enquiries", payload);
    return data;
  },

  update: async (
    id: string,
    payload: Partial<Lead>,
  ): Promise<Lead> => {
    const { data } = await api.patch<Lead>(
      `/enquiries/${id}`,
      payload,
    );

    return data;
  },

  updateStatus: async (
    id: string,
    payload: LeadStatusPayload,
  ): Promise<Lead> => {
    const { data } = await api.patch<Lead>(
      `/enquiries/${id}/status`,
      payload,
    );

    return data;
  },
};
