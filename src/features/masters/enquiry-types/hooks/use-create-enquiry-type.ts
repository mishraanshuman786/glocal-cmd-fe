import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { enquiryTypeApi } from "@/lib/api/enquiry-type.api";
import { enquiryTypeKeys } from "./use-enquiry-types";

export function useCreateEnquiryType() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: enquiryTypeApi.create,

    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: enquiryTypeKeys.all,
      });

      toast.success(
        response.message || "Enquiry type created successfully.",
      );
    },

    onError: (error: Error) => {
      toast.error(error.message || "Failed to create enquiry type.");
    },
  });
}