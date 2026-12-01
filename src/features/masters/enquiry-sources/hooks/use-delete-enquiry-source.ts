
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { enquirySourceApi } from "@/lib/api/enquiry-source.api";
import { enquirySourceKeys } from "./use-enquiry-sources";

export function useDeleteEnquirySource() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: enquirySourceApi.delete,

    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: enquirySourceKeys.all,
      });

      toast.success(
        response.message || "Enquiry source deleted successfully.",
      );
    },

    onError: (error: Error) => {
      toast.error(error.message || "Failed to delete enquiry source.");
    },
  });
}
