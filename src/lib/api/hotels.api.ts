import { api } from "@/lib/axios";

import type {
  CreateHotelPayload,
  DeleteHotelResponse,
  GetHotelsParams,
  HotelResponse,
  HotelsListResponse,
  HotelMutationResponse,
  UpdateHotelPayload,
  UpdateHotelStatusPayload,
  StatesListResponse,
} from "@/features/hotels-vehicles/hotels/types/hotel.types";

export const getHotels = async (
  params: GetHotelsParams,
): Promise<HotelsListResponse> => {
  const response = await api.get("/hotels-vehicles/hotels", {
    params,
  });

  return response.data;
};

export const getHotelById = async (
  id: string,
): Promise<HotelResponse> => {
  const response = await api.get(`/hotels-vehicles/hotels/${id}`);

  return response.data;
};

export const createHotel = async (
  payload: CreateHotelPayload,
): Promise<HotelMutationResponse> => {
  const response = await api.post("/hotels-vehicles/hotels", payload);

  return response.data;
};

export const updateHotel = async (
  id: string,
  payload: UpdateHotelPayload,
): Promise<HotelMutationResponse> => {
  const response = await api.patch(
    `/hotels-vehicles/hotels/${id}`,
    payload,
  );

  return response.data;
};

export const updateHotelStatus = async (
  id: string,
  payload: UpdateHotelStatusPayload,
): Promise<HotelMutationResponse> => {
  const response = await api.patch(
    `/hotels-vehicles/hotels/${id}/status`,
    payload,
  );

  return response.data;
};

export const deleteHotel = async (
  id: string,
): Promise<DeleteHotelResponse> => {
  const response = await api.delete(`/hotels-vehicles/hotels/${id}`);

  return response.data;
};

export const getHotelStates = async (): Promise<StatesListResponse> => {
  const response = await api.get("/masters/states", {
    params: {
      page: 1,
      limit: 100,
      isActive: true,
    },
  });

  return response.data;
};