
"use client";

import { useQuery } from "@tanstack/react-query";
import {
  getCountries,
  getPlaces,
  type Country,
  type Place,
} from "@/lib/api/locations.api";

function extractItems<T>(
  response:
    | {
        data: T[] | { data?: T[] };
      }
    | undefined,
): T[] {
  if (!response) return [];

  if (Array.isArray(response.data)) {
    return response.data;
  }

  return response.data?.data ?? [];
}

export const locationKeys = {
  countries: ["locations", "countries"] as const,
  places: (countryId: string) =>
    ["locations", "places", countryId] as const,
};

export function useCountries() {
  return useQuery({
    queryKey: locationKeys.countries,
    queryFn: getCountries,
    select: (response) => extractItems<Country>(response),
  });
}

export function usePlaces(countryId: string) {
  return useQuery({
    queryKey: locationKeys.places(countryId),
    queryFn: () => getPlaces(countryId),
    enabled: Boolean(countryId),
    select: (response) => extractItems<Place>(response),
  });
}
