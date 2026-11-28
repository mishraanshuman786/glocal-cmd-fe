
export interface EnquiryCategory {
  id: string;
  name: string;
  color: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateEnquiryCategoryPayload {
  name: string;
  color: string;
  isActive: boolean;
}

export interface UpdateEnquiryCategoryPayload {
  name?: string;
  color?: string;
  isActive?: boolean;
}

export interface UpdateEnquiryCategoryStatusPayload {
  isActive: boolean;
}

export interface GetEnquiryCategoriesParams {
  search?: string;
  isActive?: boolean;
  page?: number;
  limit?: number;
}

export interface EnquiryCategoryPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface EnquiryCategoryApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface EnquiryCategoriesListResponse {
  success: boolean;
  message: string;
  data: EnquiryCategory[];
  pagination: EnquiryCategoryPagination;
}

export type EnquiryCategoryDetailsResponse =
  EnquiryCategoryApiResponse<EnquiryCategory>;

export type CreateEnquiryCategoryResponse =
  EnquiryCategoryApiResponse<EnquiryCategory>;

export type UpdateEnquiryCategoryResponse =
  EnquiryCategoryApiResponse<EnquiryCategory>;

export type UpdateEnquiryCategoryStatusResponse =
  EnquiryCategoryApiResponse<EnquiryCategory>;

export type DeleteEnquiryCategoryResponse =
  EnquiryCategoryApiResponse<{
    id: string;
    name: string;
  }>;
