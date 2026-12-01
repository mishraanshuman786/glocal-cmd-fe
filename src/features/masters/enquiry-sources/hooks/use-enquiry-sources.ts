
import { useQuery } from "@tanstack/react-query";

import { enquirySourceApi } from "@/lib/api/enquiry-source.api";
import type { GetEnquirySourcesParams } from "../types/enquiry-sources.type";

export const enquirySourceKeys = {
  all: ["enquiry-sources"] as const,
  lists: () => [...enquirySourceKeys.all, "list"] as const,
  list: (params: GetEnquirySourcesParams) =>
    [...enquirySourceKeys.lists(), params] as const,
};

export function useEnquirySources(params: GetEnquirySourcesParams) {
  return useQuery({
    queryKey: enquirySourceKeys.list(params),
    queryFn: () => enquirySourceApi.getAll(params),
  });
}
