import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { packageApi } from "@/lib/api/package.api";
import { packageKeys } from "./use-packages";

export const useDeletePackage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => packageApi.delete(id),

    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: packageKeys.all,
      });

      toast.success(response.message);
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message || "Failed to delete package.",
      );
    },
  });
};