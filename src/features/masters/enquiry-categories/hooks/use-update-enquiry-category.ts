
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { enquiryCategoryApi } from "@/lib/api/enquiry-category.api";
import { enquiryCategoryKeys } from "./use-enquiry-categories";
import type { UpdateEnquiryCategoryPayload } from "../types/enquiry-categories.type";

export function useUpdateEnquiryCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateEnquiryCategoryPayload;
    }) => enquiryCategoryApi.update(id, payload),

    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: enquiryCategoryKeys.all,
      });

      toast.success(
        response.message || "Enquiry category updated successfully.",
      );
    },

    onError: (error: Error) => {
      toast.error(error.message || "Failed to update enquiry category.");
    },
  });
}
