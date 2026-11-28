import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { enquiryTypeApi } from "@/lib/api/enquiry-type.api";
import { enquiryTypeKeys } from "./use-enquiry-types";

export function useUpdateEnquiryTypeStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      isActive,
    }: {
      id: string;
      isActive: boolean;
    }) =>
      enquiryTypeApi.updateStatus(id, {
        isActive,
      }),

    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: enquiryTypeKeys.all,
      });

      toast.success(
        response.message || "Enquiry type status updated successfully.",
      );
    },

    onError: (error: Error) => {
      toast.error(error.message || "Failed to update status.");
    },
  });
}