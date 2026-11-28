
import { api } from "../axios";

import type {
  CreateEnquiryCategoryPayload,
  CreateEnquiryCategoryResponse,
  DeleteEnquiryCategoryResponse,
  EnquiryCategoryDetailsResponse,
  EnquiryCategoriesListResponse,
  GetEnquiryCategoriesParams,
  UpdateEnquiryCategoryPayload,
  UpdateEnquiryCategoryResponse,
  UpdateEnquiryCategoryStatusPayload,
  UpdateEnquiryCategoryStatusResponse,
} from "@/features/masters/enquiry-categories/types/enquiry-categories.type";

export const enquiryCategoryApi = {
  getAll: async (
    params: GetEnquiryCategoriesParams,
  ): Promise<EnquiryCategoriesListResponse> => {
    const { data } = await api.get<EnquiryCategoriesListResponse>(
      "/masters/enquiry-categories",
      { params },
    );

    return data;
  },

  getById: async (
    id: string,
  ): Promise<EnquiryCategoryDetailsResponse> => {
    const { data } = await api.get<EnquiryCategoryDetailsResponse>(
      `/masters/enquiry-categories/${id}`,
    );

    return data;
  },

  create: async (
    payload: CreateEnquiryCategoryPayload,
  ): Promise<CreateEnquiryCategoryResponse> => {
    const { data } = await api.post<CreateEnquiryCategoryResponse>(
      "/masters/enquiry-categories",
      payload,
    );

    return data;
  },

  update: async (
    id: string,
    payload: UpdateEnquiryCategoryPayload,
  ): Promise<UpdateEnquiryCategoryResponse> => {
    const { data } = await api.patch<UpdateEnquiryCategoryResponse>(
      `/masters/enquiry-categories/${id}`,
      payload,
    );

    return data;
  },

  updateStatus: async (
    id: string,
    payload: UpdateEnquiryCategoryStatusPayload,
  ): Promise<UpdateEnquiryCategoryStatusResponse> => {
    const { data } = await api.patch<UpdateEnquiryCategoryStatusResponse>(
      `/masters/enquiry-categories/${id}/status`,
      payload,
    );

    return data;
  },

  delete: async (
    id: string,
  ): Promise<DeleteEnquiryCategoryResponse> => {
    const { data } = await api.delete<DeleteEnquiryCategoryResponse>(
      `/masters/enquiry-categories/${id}`,
    );

    return data;
  },
};
