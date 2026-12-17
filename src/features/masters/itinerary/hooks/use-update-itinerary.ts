"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { itineraryApi } from "@/lib/api/itinerary.api";
import { itineraryKeys } from "./use-itineraries";

import type { UpdateItineraryPayload } from "../types/itinerary.types";

interface UpdateItineraryVariables {
  id: string;
  payload: UpdateItineraryPayload;
}

export function useUpdateItinerary() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: UpdateItineraryVariables) =>
      itineraryApi.update(id, payload),

    onSuccess: async (_, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: itineraryKeys.all,
        }),
        queryClient.invalidateQueries({
          queryKey: ["itineraries", variables.id],
        }),
      ]);
    },
  });
}