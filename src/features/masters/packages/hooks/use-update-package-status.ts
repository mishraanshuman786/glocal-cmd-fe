import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { packageApi } from "@/lib/api/package.api";
import { packageKeys } from "./use-packages";

interface UpdatePackageStatusVariables {
  id: string;
  payload: { isActive: boolean };
}

export const useUpdatePackageStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: UpdatePackageStatusVariables) =>
      packageApi.updateStatus(id, payload),

    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: packageKeys.all,
      });

      toast.success(response.message);
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to update package status.",
      );
    },
  });
};