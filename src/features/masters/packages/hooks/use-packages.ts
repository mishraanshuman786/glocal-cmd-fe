import { useQuery } from "@tanstack/react-query";

import { packageApi } from "@/lib/api/package.api";
import type { GetPackagesParams } from "../types/package.types";

export const packageKeys = {
  all: ["packages"] as const,
  lists: () => [...packageKeys.all, "list"] as const,
  list: (params?: GetPackagesParams) =>
    [...packageKeys.lists(), params] as const,
  details: () => [...packageKeys.all, "detail"] as const,
  detail: (id: string) =>
    [...packageKeys.details(), id] as const,
};

export const usePackages = (params?: GetPackagesParams) => {
  return useQuery({
    queryKey: packageKeys.list(params),
    queryFn: () => packageApi.getAll(params),
    placeholderData: (previousData) => previousData,
  });
};