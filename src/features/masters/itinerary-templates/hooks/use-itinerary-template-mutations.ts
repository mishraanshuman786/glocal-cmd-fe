
"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { itineraryTemplateApi } from "@/lib/api/itinerary-template.api";
import { itineraryTemplateKeys } from "./use-itinerary-templates";

import type {
  CreateItineraryTemplatePayload,
  UpdateItineraryTemplatePayload,
  UpdateItineraryTemplateStatusRequest,
} from "../types/itinerary-template.types";

export function useCreateItineraryTemplate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateItineraryTemplatePayload) =>
      itineraryTemplateApi.create(payload),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: itineraryTemplateKeys.all,
      });
    },
  });
}

export function useUpdateItineraryTemplate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateItineraryTemplatePayload;
    }) => itineraryTemplateApi.update(id, payload),

    onSuccess: async (_, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: itineraryTemplateKeys.all,
        }),
        queryClient.invalidateQueries({
          queryKey: itineraryTemplateKeys.detail(variables.id),
        }),
      ]);
    },
  });
}

export function useUpdateItineraryTemplateStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateItineraryTemplateStatusRequest;
    }) => itineraryTemplateApi.updateStatus(id, payload),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: itineraryTemplateKeys.all,
      });
    },
  });
}

export function useCopyItineraryTemplate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      title,
    }: {
      id: string;
      title: string;
    }) => itineraryTemplateApi.copy(id, title),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: itineraryTemplateKeys.all,
      });
    },
  });
}

export function useDeleteItineraryTemplate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) =>
      itineraryTemplateApi.delete(id),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: itineraryTemplateKeys.all,
      });
    },
  });
}
