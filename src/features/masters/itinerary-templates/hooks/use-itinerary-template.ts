
"use client";

import { useQuery } from "@tanstack/react-query";
import { itineraryTemplateApi } from "@/lib/api/itinerary-template.api";
import { itineraryTemplateKeys } from "./use-itinerary-templates";

export function useItineraryTemplate(id: string) {
  return useQuery({
    queryKey: itineraryTemplateKeys.detail(id),
    queryFn: () => itineraryTemplateApi.getById(id),
    enabled: Boolean(id),
  });
}
