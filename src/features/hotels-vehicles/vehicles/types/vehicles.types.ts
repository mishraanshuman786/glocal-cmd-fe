
export type VehicleAcType = "AC" | "NON_AC";

export interface Vehicle {
  id: string;
  vehicleNumber: string;
  vehicleTypeId: string;
  vehicleTypeName: string;
  seatingCapacity: number;
  acType: VehicleAcType;
  modelMake: string;
  isActive: boolean;
  operatorName: string;
  contactPerson: string | null;
  phone: string | null;
  email: string | null;
  gstNumber: string | null;
  city: string;
  stateId: string;
  stateName: string;
  ratePerKm: string | null;
  ratePerDay: string | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateVehiclePayload {
  vehicleNumber: string;
  vehicleTypeId: string;
  seatingCapacity: number;
  acType: VehicleAcType;
  modelMake: string;
  isActive: boolean;
  operatorName: string;
  contactPerson?: string;
  phone?: string;
  email?: string;
  gstNumber?: string;
  city: string;
  stateId: string;
  ratePerKm?: number;
  ratePerDay?: number;
  notes?: string;
}

export type UpdateVehiclePayload = Partial<CreateVehiclePayload>;

export interface UpdateVehicleStatusPayload {
  isActive: boolean;
}

export interface GetVehiclesParams {
  page?: number;
  limit?: number;
  search?: string;
  isActive?: boolean;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface VehiclesListResponse {
  success: boolean;
  message: string;
  data: Vehicle[];
  pagination: Pagination;
}

export interface VehicleResponse {
  success: boolean;
  message: string;
  data: Vehicle;
}

export interface VehicleMutationResponse {
  success: boolean;
  message: string;
  data: Vehicle;
}

export interface DeleteVehicleResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    vehicleNumber?: string;
  };
}

export interface VehicleType {
  id: string;
  name: string;
  isActive: boolean;
}

export interface VehicleState {
  id: string;
  name: string;
  isActive: boolean;
}

export interface MasterListResponse<T> {
  success?: boolean;
  message?: string;
  data: T[] | {
    data?: T[];
  };
}
