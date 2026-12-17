
"use client";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { toast } from "sonner";

import { packagesApi } from "@/lib/api/package.api";

import type {
  CreatePackagePayload,
  PackageQueryParams,
  UpdatePackagePayload,
  UpdatePackageStatusPayload,
} from "../types/package.types";

export const packageKeys = {
  all: ["packages"] as const,
  lists: () => [...packageKeys.all, "list"] as const,
  list: (params: PackageQueryParams) =>
    [...packageKeys.lists(), params] as const,
  details: () => [...packageKeys.all, "detail"] as const,
  detail: (id: string) =>
    [...packageKeys.details(), id] as const,
};

export function usePackages(params: PackageQueryParams) {
  return useQuery({
    queryKey: packageKeys.list(params),
    queryFn: () => packagesApi.getAll(params),
  });
}

export function usePackage(id: string) {
  return useQuery({
    queryKey: packageKeys.detail(id),
    queryFn: () => packagesApi.getById(id),
    enabled: Boolean(id),
  });
}

export function useCreatePackage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreatePackagePayload) =>
      packagesApi.create(payload),

    onSuccess: () => {
      toast.success("Package created successfully");

      queryClient.invalidateQueries({
        queryKey: packageKeys.all,
      });
    },

    onError: () => {
      toast.error("Failed to create package");
    },
  });
}

export function useUpdatePackage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdatePackagePayload;
    }) => packagesApi.update(id, payload),

    onSuccess: (_, variables) => {
      toast.success("Package updated successfully");

      queryClient.invalidateQueries({
        queryKey: packageKeys.all,
      });

      queryClient.invalidateQueries({
        queryKey: packageKeys.detail(variables.id),
      });
    },

    onError: () => {
      toast.error("Failed to update package");
    },
  });
}

export function useUpdatePackageStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: UpdatePackageStatusPayload) =>
      packagesApi.updateStatus(id, status),

    onSuccess: (_, variables) => {
      toast.success("Package status updated successfully");

      queryClient.invalidateQueries({
        queryKey: packageKeys.all,
      });

      queryClient.invalidateQueries({
        queryKey: packageKeys.detail(variables.id),
      });
    },

    onError: () => {
      toast.error("Failed to update package status");
    },
  });
}

export function useDeletePackage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => packagesApi.delete(id),

    onSuccess: () => {
      toast.success("Package deleted successfully");

      queryClient.invalidateQueries({
        queryKey: packageKeys.all,
      });
    },

    onError: () => {
      toast.error("Failed to delete package");
    },
  });
}

export function useCopyPackage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      title,
    }: {
      id: string;
      title: string;
    }) => packagesApi.copy(id, title),

    onSuccess: () => {
      toast.success("Package copied successfully");

      queryClient.invalidateQueries({
        queryKey: packageKeys.all,
      });
    },

    onError: () => {
      toast.error("Failed to copy package");
    },
  });
}
