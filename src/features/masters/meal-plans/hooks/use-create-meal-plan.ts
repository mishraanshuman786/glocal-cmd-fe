import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { mealPlanApi } from "@/lib/api/meal-plan.api";
import { mealPlanKeys } from "./use-meal-plans";

import type { CreateMealPlanPayload } from "../types/meal-plans.type";

export const useCreateMealPlan = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateMealPlanPayload) =>
      mealPlanApi.create(payload),

    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: mealPlanKeys.all,
      });

      toast.success(response.message);
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to create meal plan.",
      );
    },
  });
};