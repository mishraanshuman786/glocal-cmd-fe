import { api } from "../axios";

import type {
  CreateMealPlanPayload,
  DeleteMealPlanResponse,
  GetMealPlansParams,
  MealPlanResponse,
  MealPlansListResponse,
  UpdateMealPlanPayload,
  UpdateMealPlanStatusPayload,
} from "@/features/masters/meal-plans/types/meal-plans.type";

const BASE_URL = "/masters/meal-plans";

export const mealPlanApi = {
  getAll: async (params?: GetMealPlansParams) => {
    const response = await api.get<MealPlansListResponse>(BASE_URL, {
      params,
    });

    return response.data;
  },

  getById: async (id: string) => {
    const response = await api.get<MealPlanResponse>(
      `${BASE_URL}/${id}`,
    );

    return response.data;
  },

  create: async (payload: CreateMealPlanPayload) => {
    const response = await api.post<MealPlanResponse>(
      BASE_URL,
      payload,
    );

    return response.data;
  },

  update: async (
    id: string,
    payload: UpdateMealPlanPayload,
  ) => {
    const response = await api.patch<MealPlanResponse>(
      `${BASE_URL}/${id}`,
      payload,
    );

    return response.data;
  },

  updateStatus: async (
    id: string,
    payload: UpdateMealPlanStatusPayload,
  ) => {
    const response = await api.patch<MealPlanResponse>(
      `${BASE_URL}/${id}/status`,
      payload,
    );

    return response.data;
  },

  delete: async (id: string) => {
    const response = await api.delete<DeleteMealPlanResponse>(
      `${BASE_URL}/${id}`,
    );

    return response.data;
  },
};