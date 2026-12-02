import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { mealPlanApi } from "@/lib/api/meal-plan.api";
import { mealPlanKeys } from "./use-meal-plans";

import type {
  UpdateMealPlanStatusPayload,
} from "../types/meal-plans.type";

interface UpdateMealPlanStatusVariables {
  id: string;
  payload: UpdateMealPlanStatusPayload;
}

export const useUpdateMealPlanStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: UpdateMealPlanStatusVariables) =>
      mealPlanApi.updateStatus(id, payload),

    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: mealPlanKeys.all,
      });

      toast.success(response.message);
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to update meal plan status.",
      );
    },
  });
};