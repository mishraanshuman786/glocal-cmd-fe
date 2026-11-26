"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { UpdateDistrictPayload } from "../types/district.types";

import { districtApi } from "@/lib/api/district.api";
import { districtKeys } from "./use-districts";
import { stateKeys } from "../../states/hooks/state-keys";

export function useUpdateDistrict() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateDistrictPayload;
    }) => districtApi.update(id, payload),

    onSuccess: () => {
      toast.success("District updated successfully");

      queryClient.invalidateQueries({
        queryKey: districtKeys.all,
      });

      queryClient.invalidateQueries({
        queryKey: stateKeys.all,
      });
    },

    onError: (error: any) => {
      toast.error(
        error.response?.data?.message || "Failed to update district",
      );
    },
  });
}