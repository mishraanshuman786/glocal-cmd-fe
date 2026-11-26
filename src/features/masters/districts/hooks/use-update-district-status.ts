"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { districtApi } from "@/lib/api/district.api";
import { districtKeys } from "./use-districts";

interface UpdateDistrictStatusVariables {
  id: string;
  isActive: boolean;
}

export function useUpdateDistrictStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, isActive }: UpdateDistrictStatusVariables) =>
      districtApi.updateStatus(id, { isActive }),

    onSuccess: () => {
      toast.success("District status updated successfully");

      queryClient.invalidateQueries({
        queryKey: districtKeys.all,
      });
    },

    onError: (error: any) => {
      toast.error(
        error.response?.data?.message ||
          "Failed to update district status",
      );
    },
  });
}