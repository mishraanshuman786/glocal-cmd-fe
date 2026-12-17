
"use client";

import { useQuery, keepPreviousData } from "@tanstack/react-query";

import { itineraryTemplateApi } from "@/lib/api/itinerary-template.api";
import type {
  GetItineraryTemplatesParams,
} from "../types/itinerary-template.types";

export const itineraryTemplateKeys = {
  all: ["itinerary-templates"] as const,

  list: (params: GetItineraryTemplatesParams) =>
    [...itineraryTemplateKeys.all, "list", params] as const,

  detail: (id: string) =>
    [...itineraryTemplateKeys.all, id] as const,
};

export function useItineraryTemplates(
  params: GetItineraryTemplatesParams,
) {
  return useQuery({
    queryKey: itineraryTemplateKeys.list(params),
    queryFn: () => itineraryTemplateApi.getAll(params),
    placeholderData: keepPreviousData,
  });
}
