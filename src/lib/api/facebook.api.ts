import { api } from "../axios";

import type {
  FacebookConnectResponse,
  FacebookPagesResponse,
  LeadIntegration,
  SelectFacebookPagePayload,
  SelectFacebookPageResponse,
} from "@/features/integrations/facebook/types/facebook.types";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function extractIntegrationArray(response: unknown): LeadIntegration[] {
  if (Array.isArray(response)) {
    return response as LeadIntegration[];
  }

  if (!isRecord(response)) {
    return [];
  }

  if (Array.isArray(response.data)) {
    return response.data as LeadIntegration[];
  }

  if (isRecord(response.data) && Array.isArray(response.data.data)) {
    return response.data.data as LeadIntegration[];
  }

  if (Array.isArray(response.integrations)) {
    return response.integrations as LeadIntegration[];
  }

  return [];
}

export const facebookApi = {
  connect: async (): Promise<FacebookConnectResponse> => {
    const { data } = await api.get<FacebookConnectResponse>(
      "/integrations/facebook/connect",
    );

    return data;
  },

  getPages: async (sessionId: string): Promise<FacebookPagesResponse> => {
    const { data } = await api.get<FacebookPagesResponse>(
      "/integrations/facebook/pages",
      {
        params: { sessionId },
      },
    );

    return data;
  },

  selectPage: async (
    payload: SelectFacebookPagePayload,
  ): Promise<SelectFacebookPageResponse> => {
    const { data } = await api.post<SelectFacebookPageResponse>(
      "/integrations/facebook/select-page",
      payload,
    );

    return data;
  },

  getIntegrations: async (): Promise<LeadIntegration[]> => {
    const { data } = await api.get<unknown>("/integrations");

    return extractIntegrationArray(data);
  },

  updateStatus: async (
    integrationId: string,
    status: "ACTIVE" | "INACTIVE",
  ): Promise<unknown> => {
    const { data } = await api.patch(
      `/integrations/${integrationId}/status`,
      { status },
    );

    return data;
  },
};