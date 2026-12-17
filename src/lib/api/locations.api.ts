
import { api } from "@/lib/axios";

export interface Country {
  id: string;
  name: string;
  countryCode: string;
  isActive: boolean;
}

export interface Place {
  id: string;
  countryId: string;
  name: string;
  type: "CITY" | "REGION" | "ISLAND" | "AREA" | "TOWN" | "OTHER";
  isActive: boolean;
}

interface MasterListResponse<T> {
  success?: boolean;
  message?: string;
  data: T[] | {
    data?: T[];
  };
}

export const getCountries = async (): Promise<MasterListResponse<Country>> => {
  const response = await api.get("/masters/countries", {
    params: {
      page: 1,
      limit: 100,
      isActive: true,
    },
  });

  return response.data;
};

export const getPlaces = async (
  countryId: string,
): Promise<MasterListResponse<Place>> => {
  const response = await api.get("/masters/places", {
    params: {
      countryId,
      page: 1,
      limit: 100,
      isActive: true,
    },
  });

  return response.data;
};
