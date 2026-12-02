import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { packageApi } from "@/lib/api/package.api";
import { packageKeys } from "./use-packages";
import type { UpdatePackagePayload } from "../types/package.types";

interface UpdatePackageVariables {
  id: string;
  payload: UpdatePackagePayload;
}

export const useUpdatePackage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: UpdatePackageVariables) =>
      packageApi.update(id, payload),

    onSuccess: (response, variables) => {
      queryClient.invalidateQueries({
        queryKey: packageKeys.all,
      });

      queryClient.invalidateQueries({
        queryKey: packageKeys.detail(variables.id),
      });

      toast.success(response.message);
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message || "Failed to update package.",
      );
    },
  });
};