export interface EnquiryType {
  id: string;
  name: string;
  color: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateEnquiryTypePayload {
  name: string;
  color: string;
  isActive: boolean;
}

export interface UpdateEnquiryTypePayload {
  name?: string;
  color?: string;
  isActive?: boolean;
}

export interface UpdateEnquiryTypeStatusPayload {
  isActive: boolean;
}

export interface GetEnquiryTypesParams {
  search?: string;
  isActive?: boolean;
  page?: number;
  limit?: number;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface EnquiryTypesListResponse {
  success: boolean;
  message: string;
  data: EnquiryType[];
  pagination: Pagination;
}

export type EnquiryTypeDetailsResponse = ApiResponse<EnquiryType>;

export type CreateEnquiryTypeResponse = ApiResponse<EnquiryType>;

export type UpdateEnquiryTypeResponse = ApiResponse<EnquiryType>;

export type UpdateEnquiryTypeStatusResponse = ApiResponse<EnquiryType>;

export type DeleteEnquiryTypeResponse = ApiResponse<{
  id: string;
  name: string;
}>;