
import { api } from "../axios";

import type {
  CreateItineraryTemplatePayload,
  UpdateItineraryTemplatePayload,
  UpdateItineraryTemplateStatusRequest,
  ItineraryTemplateDetailsResponse,
  ItineraryTemplateListResponse,
  GetItineraryTemplatesParams,
} from "@/features/masters/itinerary-templates/types/itinerary-template.types";

export const itineraryTemplateApi = {
  getAll: async (
    params: GetItineraryTemplatesParams,
  ): Promise<ItineraryTemplateListResponse> => {
    const { data } = await api.get<ItineraryTemplateListResponse>(
      "/masters/itinerary-templates",
      { params },
    );

    return data;
  },

  getById: async (
    id: string,
  ): Promise<ItineraryTemplateDetailsResponse> => {
    const { data } = await api.get<ItineraryTemplateDetailsResponse>(
      `/masters/itinerary-templates/${id}`,
    );

    return data;
  },

  create: async (payload: CreateItineraryTemplatePayload) => {
    const { data } = await api.post(
      "/masters/itinerary-templates",
      payload,
    );

    return data;
  },

  update: async (
    id: string,
    payload: UpdateItineraryTemplatePayload,
  ) => {
    const { data } = await api.patch(
      `/masters/itinerary-templates/${id}`,
      payload,
    );

    return data;
  },

  updateStatus: async (
    id: string,
    payload: UpdateItineraryTemplateStatusRequest,
  ) => {
    const { data } = await api.patch(
      `/masters/itinerary-templates/${id}/status`,
      payload,
    );

    return data;
  },

  copy: async (id: string, title: string) => {
    const { data } = await api.post(
      `/masters/itinerary-templates/${id}/copy`,
      { title },
    );

    return data;
  },

  delete: async (id: string) => {
    const { data } = await api.delete(
      `/masters/itinerary-templates/${id}`,
    );

    return data;
  },
};
