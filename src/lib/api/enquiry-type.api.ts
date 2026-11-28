import { api } from "../axios";



import { CreateEnquiryTypePayload,
  CreateEnquiryTypeResponse,
  DeleteEnquiryTypeResponse,
  EnquiryTypeDetailsResponse,
   EnquiryTypesListResponse,
   GetEnquiryTypesParams,
   UpdateEnquiryTypePayload,
   UpdateEnquiryTypeResponse,
   UpdateEnquiryTypeStatusPayload,
   UpdateEnquiryTypeStatusResponse, } from "@/features/masters/enquiry-types/types/enquiry-types.type";

export const enquiryTypeApi = {
  getAll: async (
    params: GetEnquiryTypesParams,
  ): Promise<EnquiryTypesListResponse> => {
    const { data } = await api.get<EnquiryTypesListResponse>(
      "/masters/enquiry-types",
      { params },
    );

    return data;
  },

  getById: async (
    id: string,
  ): Promise<EnquiryTypeDetailsResponse> => {
    const { data } = await api.get<EnquiryTypeDetailsResponse>(
      `/masters/enquiry-types/${id}`,
    );

    return data;
  },

  create: async (
    payload: CreateEnquiryTypePayload,
  ): Promise<CreateEnquiryTypeResponse> => {
    const { data } = await api.post<CreateEnquiryTypeResponse>(
      "/masters/enquiry-types",
      payload,
    );

    return data;
  },

  update: async (
    id: string,
    payload: UpdateEnquiryTypePayload,
  ): Promise<UpdateEnquiryTypeResponse> => {
    const { data } = await api.patch<UpdateEnquiryTypeResponse>(
      `/masters/enquiry-types/${id}`,
      payload,
    );

    return data;
  },

  updateStatus: async (
    id: string,
    payload: UpdateEnquiryTypeStatusPayload,
  ): Promise<UpdateEnquiryTypeStatusResponse> => {
    const { data } = await api.patch<UpdateEnquiryTypeStatusResponse>(
      `/masters/enquiry-types/${id}/status`,
      payload,
    );

    return data;
  },

  delete: async (
    id: string,
  ): Promise<DeleteEnquiryTypeResponse> => {
    const { data } = await api.delete<DeleteEnquiryTypeResponse>(
      `/masters/enquiry-types/${id}`,
    );

    return data;
  },
};