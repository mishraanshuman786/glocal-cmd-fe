import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { enquiryCategoryApi } from "@/lib/api/enquiry-category.api";
import { enquiryCategoryKeys } from "./use-enquiry-categories";

export function useUpdateEnquiryCategoryStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) =>
      enquiryCategoryApi.updateStatus(id, { isActive }),

    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: enquiryCategoryKeys.all,
      });

      toast.success(
        response.message || "Enquiry category status updated successfully.",
      );
    },

    onError: (error: Error) => {
      toast.error(error.message || "Failed to update status.");
    },
  });
}
