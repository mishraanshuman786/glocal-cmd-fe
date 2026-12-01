
export interface EnquirySource {
  id: string;
  name: string;
  color: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateEnquirySourcePayload {
  name: string;
  color: string;
  isActive: boolean;
}

export interface UpdateEnquirySourcePayload {
  name?: string;
  color?: string;
  isActive?: boolean;
}

export interface UpdateEnquirySourceStatusPayload {
  isActive: boolean;
}

export interface GetEnquirySourcesParams {
  search?: string;
  isActive?: boolean;
  page?: number;
  limit?: number;
}

export interface EnquirySourcePagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface EnquirySourceApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface EnquirySourcesListResponse {
  success: boolean;
  message: string;
  data: EnquirySource[];
  pagination: EnquirySourcePagination;
}

export type EnquirySourceDetailsResponse =
  EnquirySourceApiResponse<EnquirySource>;

export type CreateEnquirySourceResponse =
  EnquirySourceApiResponse<EnquirySource>;

export type UpdateEnquirySourceResponse =
  EnquirySourceApiResponse<EnquirySource>;

export type UpdateEnquirySourceStatusResponse =
  EnquirySourceApiResponse<EnquirySource>;

export type DeleteEnquirySourceResponse =
  EnquirySourceApiResponse<{
    id: string;
    name: string;
  }>;
