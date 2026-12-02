export interface VehicleType {
  id: string;
  name: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateVehicleTypePayload {
  name: string;
  isActive: boolean;
}

export interface UpdateVehicleTypePayload {
  name?: string;
  isActive?: boolean;
}

export interface UpdateVehicleTypeStatusPayload {
  isActive: boolean;
}

export interface GetVehicleTypesParams {
  search?: string;
  isActive?: boolean;
  page?: number;
  limit?: number;
}

export interface VehicleTypesPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface VehicleTypesListResponse {
  success: boolean;
  message: string;
  data: VehicleType[];
  pagination: VehicleTypesPagination;
}

export interface VehicleTypeResponse {
  success: boolean;
  message: string;
  data: VehicleType;
}

export interface DeleteVehicleTypeResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    name: string;
  };
}