import { useQuery } from "@tanstack/react-query";

import { enquiryTypeApi } from "@/lib/api/enquiry-type.api";

import type { GetEnquiryTypesParams } from "../types/enquiry-types.type";

export const enquiryTypeKeys = {
  all: ["enquiry-types"] as const,
  lists: () => [...enquiryTypeKeys.all, "list"] as const,
  list: (params: GetEnquiryTypesParams) =>
    [...enquiryTypeKeys.lists(), params] as const,
};

export function useEnquiryTypes(params: GetEnquiryTypesParams) {
  return useQuery({
    queryKey: enquiryTypeKeys.list(params),
    queryFn: () => enquiryTypeApi.getAll(params),
  });
}