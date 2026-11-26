import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { districtApi } from "@/lib/api/district.api";
import type {
  CreateDistrictsBulkPayload,
} from "../types/district.types";

export function useCreateDistrictsBulk() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateDistrictsBulkPayload) =>
      districtApi.createMany(payload),

    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: ["districts"],
      });

      queryClient.invalidateQueries({
        queryKey: ["states"],
      });

      toast.success(
        response.message || "Districts created successfully",
      );
    },

    onError: (error: Error) => {
      toast.error(
        error.message || "Failed to create districts",
      );
    },
  });
}