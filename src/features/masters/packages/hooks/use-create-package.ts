import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { packageApi } from "@/lib/api/package.api";
import { packageKeys } from "./use-packages";
import type { CreatePackagePayload } from "../types/package.types";

export const useCreatePackage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreatePackagePayload) =>
      packageApi.create(payload),

    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: packageKeys.all,
      });

      toast.success(response.message);
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message || "Failed to create package.",
      );
    },
  });
};