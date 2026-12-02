export interface MealPlan {
  id: string;
  name: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateMealPlanPayload {
  name: string;
  isActive: boolean;
}

export interface UpdateMealPlanPayload {
  name?: string;
  isActive?: boolean;
}

export interface UpdateMealPlanStatusPayload {
  isActive: boolean;
}

export interface GetMealPlansParams {
  search?: string;
  isActive?: boolean;
  page?: number;
  limit?: number;
}

export interface MealPlansPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface MealPlansListResponse {
  success: boolean;
  message: string;
  data: MealPlan[];
  pagination: MealPlansPagination;
}

export interface MealPlanResponse {
  success: boolean;
  message: string;
  data: MealPlan;
}

export interface DeleteMealPlanResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    name: string;
  };
}