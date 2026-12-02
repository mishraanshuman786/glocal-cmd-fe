"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Package as PackageIcon } from "lucide-react";

import { PackageFilters } from "@/features/masters/packages/components/package-filters";
import { PackagesTable } from "@/features/masters/packages/components/packages-table";

import { usePackages } from "@/features/masters/packages/hooks/use-packages";
import { useUpdatePackageStatus } from "@/features/masters/packages/hooks/use-update-package-status";
import { useDeletePackage } from "@/features/masters/packages/hooks/use-delete-package";

export default function PackagesPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [page, setPage] = useState(1);
  const [limit] = useState(10);

  const queryParams = {
    search: search.trim() || undefined,
    isActive:
      status === "ALL" ? undefined : status === "ACTIVE",
    page,
    limit,
  };

  const { data, isLoading, isFetching, refetch } =
    usePackages(queryParams);

  const statusMutation = useUpdatePackageStatus();
  const deleteMutation = useDeletePackage();

  const packages = data?.data ?? [];
  const pagination = data?.pagination;

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleStatusFilterChange = (value: string) => {
    setStatus(value);
    setPage(1);
  };

  const handleStatusChange = (id: string, currentStatus: boolean) => {
    statusMutation.mutate({
      id,
      payload: { isActive: !currentStatus },
    });
  };

  const handleDelete = (id: string) => {
    deleteMutation.mutate(id, {
      onSuccess: () => {
        if (packages.length === 1 && page > 1) {
          setPage((previous) => previous - 1);
        }
      },
    });
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#0879bd]">
            <PackageIcon size={21} />
          </div>

          <div>
            <h1 className="text-xl font-semibold text-gray-800">
              Packages
            </h1>

            <p className="mt-0.5 text-sm text-gray-500">
              Manage your packages and route details.
            </p>
          </div>
        </div>

        <Link
          href="/masters/packages/new"
          className="flex h-10 items-center justify-center gap-2 rounded-lg bg-[#0879bd] px-4 text-sm font-medium text-white transition hover:bg-[#066ba8]"
        >
          <Plus size={17} />
          Add Package
        </Link>
      </div>

      {/* Listing */}
      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="border-b border-gray-100 p-4">
          <div className="flex flex-col gap-1">
            <h2 className="text-base font-semibold text-gray-800">
              All Packages
            </h2>

            <p className="text-sm text-gray-500">
              View and manage your package records.
            </p>
          </div>

          <div className="mt-4">
            <PackageFilters
              search={search}
              status={status}
              onSearchChange={handleSearchChange}
              onStatusChange={handleStatusFilterChange}
              onRefresh={() => refetch()}
              isFetching={isFetching}
            />
          </div>
        </div>

        {isLoading ? (
          <div className="px-4 py-12 text-center text-sm text-[#94a3b8]">
            Loading packages...
          </div>
        ) : (
          <PackagesTable
            packages={packages}
            page={page}
            limit={limit}
            isUpdating={statusMutation.isPending}
            isDeleting={deleteMutation.isPending}
            onStatusChange={handleStatusChange}
            onDelete={handleDelete}
          />
        )}

        {/* Pagination */}
        {pagination && pagination.totalPages > 0 && (
          <div className="flex flex-col gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-medium text-gray-700">
                {pagination.total === 0 ? 0 : (page - 1) * limit + 1}
              </span>{" "}
              to{" "}
              <span className="font-medium text-gray-700">
                {Math.min(page * limit, pagination.total)}
              </span>{" "}
              of{" "}
              <span className="font-medium text-gray-700">
                {pagination.total}
              </span>{" "}
              records
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1 || isFetching}
                onClick={() => setPage((previous) => previous - 1)}
                className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              <span className="px-2 text-sm text-gray-600">
                Page {pagination.page} of {pagination.totalPages}
              </span>

              <button
                type="button"
                disabled={
                  page >= pagination.totalPages || isFetching
                }
                onClick={() => setPage((previous) => previous + 1)}
                className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}