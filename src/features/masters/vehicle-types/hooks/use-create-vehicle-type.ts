import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { vehicleTypeApi } from "@/lib/api/vehicle-type.api";
import { vehicleTypeKeys } from "./use-vehicle-types";

import { CreateVehicleTypePayload } from "../types/vehicle-types.type";

export const useCreateVehicleType = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateVehicleTypePayload) =>
      vehicleTypeApi.create(payload),

    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: vehicleTypeKeys.all,
      });

      toast.success(response.message);
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to create vehicle type.",
      );
    },
  });
};