
import { api } from "../axios";

import type {
  CreateEnquirySourcePayload,
  CreateEnquirySourceResponse,
  DeleteEnquirySourceResponse,
  EnquirySourceDetailsResponse,
  EnquirySourcesListResponse,
  GetEnquirySourcesParams,
  UpdateEnquirySourcePayload,
  UpdateEnquirySourceResponse,
  UpdateEnquirySourceStatusPayload,
  UpdateEnquirySourceStatusResponse,
} from "@/features/masters/enquiry-sources/types/enquiry-sources.type";

export const enquirySourceApi = {
  getAll: async (
    params: GetEnquirySourcesParams,
  ): Promise<EnquirySourcesListResponse> => {
    const { data } = await api.get<EnquirySourcesListResponse>(
      "/masters/enquiry-sources",
      { params },
    );

    return data;
  },

  getById: async (
    id: string,
  ): Promise<EnquirySourceDetailsResponse> => {
    const { data } = await api.get<EnquirySourceDetailsResponse>(
      `/masters/enquiry-sources/${id}`,
    );

    return data;
  },

  create: async (
    payload: CreateEnquirySourcePayload,
  ): Promise<CreateEnquirySourceResponse> => {
    const { data } = await api.post<CreateEnquirySourceResponse>(
      "/masters/enquiry-sources",
      payload,
    );

    return data;
  },

  update: async (
    id: string,
    payload: UpdateEnquirySourcePayload,
  ): Promise<UpdateEnquirySourceResponse> => {
    const { data } = await api.patch<UpdateEnquirySourceResponse>(
      `/masters/enquiry-sources/${id}`,
      payload,
    );

    return data;
  },

  updateStatus: async (
    id: string,
    payload: UpdateEnquirySourceStatusPayload,
  ): Promise<UpdateEnquirySourceStatusResponse> => {
    const { data } = await api.patch<UpdateEnquirySourceStatusResponse>(
      `/masters/enquiry-sources/${id}/status`,
      payload,
    );

    return data;
  },

  delete: async (
    id: string,
  ): Promise<DeleteEnquirySourceResponse> => {
    const { data } = await api.delete<DeleteEnquirySourceResponse>(
      `/masters/enquiry-sources/${id}`,
    );

    return data;
  },
};
