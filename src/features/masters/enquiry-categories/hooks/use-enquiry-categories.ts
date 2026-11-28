
import { useQuery } from "@tanstack/react-query";

import { enquiryCategoryApi } from "@/lib/api/enquiry-category.api";
import type { GetEnquiryCategoriesParams } from "../types/enquiry-categories.type";

export const enquiryCategoryKeys = {
  all: ["enquiry-categories"] as const,
  lists: () => [...enquiryCategoryKeys.all, "list"] as const,
  list: (params: GetEnquiryCategoriesParams) =>
    [...enquiryCategoryKeys.lists(), params] as const,
};

export function useEnquiryCategories(
  params: GetEnquiryCategoriesParams,
) {
  return useQuery({
    queryKey: enquiryCategoryKeys.list(params),
    queryFn: () => enquiryCategoryApi.getAll(params),
  });
}
