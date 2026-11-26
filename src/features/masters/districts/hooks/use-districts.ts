"use client";

import { useQuery } from "@tanstack/react-query";

import { districtApi } from "@/lib/api/district.api";
import type { GetDistrictsParams } from "../types/district.types";

export const districtKeys = {
  all: ["districts"] as const,

  lists: () => [...districtKeys.all, "list"] as const,

  list: (params: GetDistrictsParams) =>
    [...districtKeys.lists(), params] as const,

  details: () => [...districtKeys.all, "detail"] as const,

  detail: (id: string) =>
    [...districtKeys.details(), id] as const,
};

export function useDistricts(params: GetDistrictsParams) {
  return useQuery({
    queryKey: districtKeys.list(params),
    queryFn: () => districtApi.getAll(params),
  });
}