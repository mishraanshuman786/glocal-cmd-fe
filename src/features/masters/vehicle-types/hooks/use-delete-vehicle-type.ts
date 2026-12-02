import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { vehicleTypeApi } from "@/lib/api/vehicle-type.api";
import { vehicleTypeKeys } from "./use-vehicle-types";

export const useDeleteVehicleType = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) =>
      vehicleTypeApi.delete(id),

    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: vehicleTypeKeys.all,
      });

      toast.success(response.message);
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to delete vehicle type.",
      );
    },
  });
};