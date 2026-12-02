import { useQuery } from "@tanstack/react-query";

import { packageApi } from "@/lib/api/package.api";
import { packageKeys } from "./use-packages";

export const usePackage = (id: string) => {
  return useQuery({
    queryKey: packageKeys.detail(id),
    queryFn: () => packageApi.getById(id),
    enabled: Boolean(id),
  });
};