"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { districtApi } from "@/lib/api/district.api";

import { districtKeys } from "./use-districts";
import { stateKeys } from "../../states/hooks/state-keys";

export function useCreateDistrict() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: districtApi.create,

    onSuccess: () => {
      toast.success("District created successfully");

      queryClient.invalidateQueries({
        queryKey: districtKeys.all,
      });

      // Refresh district counts in the States table.
      queryClient.invalidateQueries({
        queryKey: stateKeys.all,
      });
    },

    onError: (error: any) => {
      toast.error(
        error.response?.data?.message ||
          "Failed to create district",
      );
    },
  });
}