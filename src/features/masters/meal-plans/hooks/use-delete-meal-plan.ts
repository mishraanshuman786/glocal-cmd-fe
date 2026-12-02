import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { mealPlanApi } from "@/lib/api/meal-plan.api";
import { mealPlanKeys } from "./use-meal-plans";

export const useDeleteMealPlan = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => mealPlanApi.delete(id),

    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: mealPlanKeys.all,
      });

      toast.success(response.message);
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to delete meal plan.",
      );
    },
  });
};