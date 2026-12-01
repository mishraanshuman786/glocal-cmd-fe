
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { enquirySourceApi } from "@/lib/api/enquiry-source.api";
import { enquirySourceKeys } from "./use-enquiry-sources";

export function useUpdateEnquirySourceStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      isActive,
    }: {
      id: string;
      isActive: boolean;
    }) => enquirySourceApi.updateStatus(id, { isActive }),

    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: enquirySourceKeys.all,
      });

      toast.success(
        response.message || "Enquiry source status updated successfully.",
      );
    },

    onError: (error: Error) => {
      toast.error(error.message || "Failed to update status.");
    },
  });
}
