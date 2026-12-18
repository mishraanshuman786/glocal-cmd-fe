
export interface Hotel {
  id: string;
  hotelName: string;
  address: string;

  placeId: string;
  placeName: string;
  countryId: string;
  countryName: string;

  pincode: string | null;
  isActive: boolean;
  contactPerson: string | null;
  phone: string | null;
  email: string | null;
  website: string | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateHotelPayload {
  hotelName: string;
  address: string;
  placeId: string;
  pincode?: string;
  isActive: boolean;
  contactPerson?: string;
  phone?: string;
  email?: string;
  website?: string;
  notes?: string;
}

export type UpdateHotelPayload = Partial<CreateHotelPayload>;

export interface UpdateHotelStatusPayload {
  isActive: boolean;
}

export interface GetHotelsParams {
  search?: string;
  placeId?: string;
  isActive?: boolean;
  page?: number;
  limit?: number;
}

export interface HotelPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface HotelsListResponse {
  success: boolean;
  message: string;
  data: Hotel[];
  pagination: HotelPagination;
}

export interface HotelResponse {
  success: boolean;
  message: string;
  data: Hotel;
}

export interface HotelMutationResponse {
  success: boolean;
  message: string;
  data: Hotel;
}

export interface DeleteHotelResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    hotelName?: string;
  };
}
