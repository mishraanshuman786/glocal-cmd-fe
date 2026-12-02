import { useQuery } from "@tanstack/react-query";

import { mealPlanApi } from "@/lib/api/meal-plan.api";

import type { GetMealPlansParams } from "../types/meal-plans.type";

export const mealPlanKeys = {
  all: ["meal-plans"] as const,

  lists: () => [...mealPlanKeys.all, "list"] as const,

  list: (params?: GetMealPlansParams) =>
    [...mealPlanKeys.lists(), params] as const,

  details: () => [...mealPlanKeys.all, "detail"] as const,

  detail: (id: string) =>
    [...mealPlanKeys.details(), id] as const,
};

export const useMealPlans = (params?: GetMealPlansParams) => {
  return useQuery({
    queryKey: mealPlanKeys.list(params),
    queryFn: () => mealPlanApi.getAll(params),
    placeholderData: (previousData) => previousData,
  });
};

export const useMealPlan = (id: string) => {
  return useQuery({
    queryKey: mealPlanKeys.detail(id),
    queryFn: () => mealPlanApi.getById(id),
    enabled: !!id,
  });
};