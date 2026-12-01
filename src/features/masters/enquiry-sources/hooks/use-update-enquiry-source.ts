
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { enquirySourceApi } from "@/lib/api/enquiry-source.api";
import { enquirySourceKeys } from "./use-enquiry-sources";
import type { UpdateEnquirySourcePayload } from "../types/enquiry-sources.type";

export function useUpdateEnquirySource() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateEnquirySourcePayload;
    }) => enquirySourceApi.update(id, payload),

    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: enquirySourceKeys.all,
      });

      toast.success(
        response.message || "Enquiry source updated successfully.",
      );
    },

    onError: (error: Error) => {
      toast.error(error.message || "Failed to update enquiry source.");
    },
  });
}
