
import {
  useMutation,
  useQuery,
  useQueryClient,
  useQueries,
} from "@tanstack/react-query";

import { toast } from "sonner";

import { leadApi } from "@/lib/api/lead.api";

import type {
  EnquiryStatus,
  LeadListParams,
  LeadStatusPayload,
} from "../types/lead.types";

export const leadKeys = {
  all: ["leads"] as const,

  lists: () => [...leadKeys.all, "list"] as const,

  list: (params: LeadListParams) =>
    [...leadKeys.lists(), params] as const,

  details: () => [...leadKeys.all, "detail"] as const,

  detail: (id: string) =>
    [...leadKeys.details(), id] as const,

  counts: () => [...leadKeys.all, "counts"] as const,
};

const statuses: EnquiryStatus[] = [
  "PENDING",
  "QUALIFIED",
  "DISQUALIFIED",
  "WIN",
  "LOST",
];

export function useLeads(params: LeadListParams) {
  return useQuery({
    queryKey: leadKeys.list(params),
    queryFn: () => leadApi.getAll(params),
    placeholderData: (previousData) => previousData,
  });
}


export function useLeadCounts(filters: LeadListParams = {}) {
  return useQueries({
    queries: statuses.map((status) => ({
      queryKey: [...leadKeys.counts(), status, filters],
      queryFn: () =>
        leadApi.getAll({
          ...filters,
          page: 1,
          limit: 1,
          status,
        }),
      staleTime: 30_000,
    })),
  });
}


export function useLead(id: string) {
  return useQuery({
    queryKey: leadKeys.detail(id),
    queryFn: () => leadApi.getById(id),
    enabled: Boolean(id),
  });
}

export function useCreateLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: leadApi.create,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: leadKeys.all,
      });

      toast.success("Enquiry created successfully.");
    },

    onError: () => {
      toast.error("Failed to create enquiry.");
    },
  });
}

export function useUpdateLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: Parameters<typeof leadApi.update>[1];
    }) => leadApi.update(id, payload),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: leadKeys.all,
      });

      queryClient.invalidateQueries({
        queryKey: leadKeys.detail(variables.id),
      });

      toast.success("Enquiry updated successfully.");
    },

    onError: () => {
      toast.error("Failed to update enquiry.");
    },
  });
}

export function useUpdateLeadStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: LeadStatusPayload;
    }) => leadApi.updateStatus(id, payload),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: leadKeys.all,
      });

      queryClient.invalidateQueries({
        queryKey: leadKeys.detail(variables.id),
      });

      toast.success("Enquiry status updated.");
    },

    onError: () => {
      toast.error("Failed to update enquiry status.");
    },
  });
}
