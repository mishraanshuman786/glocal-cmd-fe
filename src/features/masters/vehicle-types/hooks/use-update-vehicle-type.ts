import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { vehicleTypeApi } from "@/lib/api/vehicle-type.api";
import { vehicleTypeKeys } from "./use-vehicle-types";

import type { UpdateVehicleTypePayload } from "../types/vehicle-types.type";

interface UpdateVehicleTypeVariables {
  id: string;
  payload: UpdateVehicleTypePayload;
}

export const useUpdateVehicleType = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: UpdateVehicleTypeVariables) =>
      vehicleTypeApi.update(id, payload),

    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: vehicleTypeKeys.all,
      });

      toast.success(response.message);
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to update vehicle type.",
      );
    },
  });
};