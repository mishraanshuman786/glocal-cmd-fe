import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { toast } from "sonner";

import { facebookApi } from "@/lib/api/facebook.api";

import type {
  SelectFacebookPagePayload,
} from "../types/facebook.types";

export const facebookIntegrationKeys = {
  all: ["facebook-integration"] as const,
  integrations: () => [...facebookIntegrationKeys.all, "integrations"] as const,
  pages: (sessionId: string) =>
    [...facebookIntegrationKeys.all, "pages", sessionId] as const,
};

export function useFacebookIntegrations() {
  return useQuery({
    queryKey: facebookIntegrationKeys.integrations(),
    queryFn: facebookApi.getIntegrations,
    select: (integrations) =>
      integrations.filter(
        (integration) => integration.provider === "FACEBOOK",
      ),
  });
}

export function useFacebookPages(sessionId: string | null) {
  return useQuery({
    queryKey: facebookIntegrationKeys.pages(sessionId ?? ""),
    queryFn: () => facebookApi.getPages(sessionId!),
    enabled: Boolean(sessionId),
    retry: false,
  });
}

export function useConnectFacebookPage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: SelectFacebookPagePayload) =>
      facebookApi.selectPage(payload),

    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: facebookIntegrationKeys.integrations(),
      });

      toast.success(
        response.message || "Facebook Page connected successfully.",
      );
    },

    onError: (error: Error) => {
      toast.error(
        error.message || "Failed to connect Facebook Page.",
      );
    },
  });
}

export function useDisconnectFacebook() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (integrationId: string) =>
      facebookApi.updateStatus(integrationId, "INACTIVE"),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: facebookIntegrationKeys.integrations(),
      });

      toast.success("Facebook integration disconnected successfully.");
    },

    onError: (error: Error) => {
      toast.error(
        error.message || "Failed to disconnect Facebook integration.",
      );
    },
  });
}