
import { api } from "@/lib/axios";

import type { Country, Place, Hotel, Itinerary, ItineraryTemplate, VehicleType, MasterListResponse } from "@/features/operations/packages/types/package.types";

export const packageBuilderApi = {
  getCountries: async () => {
    const { data } = await api.get<MasterListResponse<Country>>(
      "/masters/countries",
      { params: { page: 1, limit: 100, isActive: true } },
    );
    return data.data;
  },

  getPlaces: async (countryId: string) => {
    const { data } = await api.get<MasterListResponse<Place>>(
      "/masters/places",
      {
        params: {
          countryId,
          page: 1,
          limit: 100,
          isActive: true,
        },
      },
    );
    return data.data;
  },

  getHotels: async (placeId: string) => {
    const { data } = await api.get<MasterListResponse<Hotel>>(
      "/hotels-vehicles/hotels",
      {
        params: {
          placeId,
          isActive: true,
          page: 1,
          limit: 100,
        },
      },
    );
    return data.data;
  },

  getItineraries: async () => {
    const { data } = await api.get<MasterListResponse<Itinerary>>(
      "/masters/itineraries",
      { params: { page: 1, limit: 100,status: "ACTIVE" } },
    );
    return data.data;
  },

  getTemplates: async () => {
    const { data } = await api.get<
      MasterListResponse<ItineraryTemplate>
    >("/masters/itinerary-templates", {
      params: { page: 1, limit: 100, status: "ACTIVE" },
    });
    return data.data;
  },

  getVehicleTypes: async () => {
    const { data } = await api.get<MasterListResponse<VehicleType>>(
      "/masters/vehicle-types",
      { params: { page: 1, limit: 100, isActive: true } },
    );
    return data.data;
  },
};
