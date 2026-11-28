
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { enquiryCategoryApi } from "@/lib/api/enquiry-category.api";
import { enquiryCategoryKeys } from "./use-enquiry-categories";

export function useCreateEnquiryCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: enquiryCategoryApi.create,

    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: enquiryCategoryKeys.all,
      });

      toast.success(
        response.message || "Enquiry category created successfully.",
      );
    },

    onError: (error: Error) => {
      toast.error(error.message || "Failed to create enquiry category.");
    },
  });
}
