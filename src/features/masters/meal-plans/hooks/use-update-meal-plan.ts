import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { mealPlanApi } from "@/lib/api/meal-plan.api";
import { mealPlanKeys } from "./use-meal-plans";

import type { UpdateMealPlanPayload } from "../types/meal-plans.type";

interface UpdateMealPlanVariables {
  id: string;
  payload: UpdateMealPlanPayload;
}

export const useUpdateMealPlan = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: UpdateMealPlanVariables) =>
      mealPlanApi.update(id, payload),

    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: mealPlanKeys.all,
      });

      toast.success(response.message);
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to update meal plan.",
      );
    },
  });
};