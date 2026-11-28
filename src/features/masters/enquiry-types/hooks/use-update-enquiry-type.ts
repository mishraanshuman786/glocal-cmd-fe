import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { enquiryTypeApi } from "@/lib/api/enquiry-type.api";
import { enquiryTypeKeys } from "./use-enquiry-types";

export function useUpdateEnquiryType() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: {
        name?: string;
        color?: string;
      };
    }) => enquiryTypeApi.update(id, payload),

    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: enquiryTypeKeys.all,
      });

      toast.success(
        response.message || "Enquiry type updated successfully.",
      );
    },

    onError: (error: Error) => {
      toast.error(error.message || "Failed to update enquiry type.");
    },
  });
}