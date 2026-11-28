import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { enquiryTypeApi } from "@/lib/api/enquiry-type.api";
import { enquiryTypeKeys } from "./use-enquiry-types";

export function useDeleteEnquiryType() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: enquiryTypeApi.delete,

    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: enquiryTypeKeys.all,
      });

      toast.success(
        response.message || "Enquiry type deleted successfully.",
      );
    },

    onError: (error: Error) => {
      toast.error(error.message || "Failed to delete enquiry type.");
    },
  });
}