
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Package as PackageIcon } from "lucide-react";

import { Pagination } from "@/components/ui/pagination";
import { TextInputModal } from "@/components/ui/text-input-modal";

import { PackageFilters } from "@/features/operations/packages/components/package-filters";
import { PackageTable } from "@/features/operations/packages/components/packages-table";

import {
  usePackages,
  useCopyPackage,
  useDeletePackage,
  useUpdatePackageStatus,
} from "@/features/operations/packages/hooks/use-packages";

import type {
  PackageListItem,
  PackageQueryParams,
} from "@/features/operations/packages/types/package.types";

type FilterStatus = "" | "ACTIVE" | "INACTIVE";

export default function PackagesPage() {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<FilterStatus>("");
  const [page, setPage] = useState(1);
  const [limit] = useState(10);

  const [copyItem, setCopyItem] = useState<PackageListItem | null>(null);
  const [deleteItem, setDeleteItem] = useState<PackageListItem | null>(null);

  useEffect(() => {
    setPage(1);
  }, [search, status]);

  const params: PackageQueryParams = {
    search: search.trim() || undefined,
    status: status || undefined,
    page,
    limit,
  };

  const {
    data,
    isPending,
    isFetching,
    refetch,
  } = usePackages(params);

  const copyMutation = useCopyPackage();
  const deleteMutation = useDeletePackage();
  const statusMutation = useUpdatePackageStatus();

  const packages = data?.data ?? [];
  const pagination = data?.pagination;

  const handleCopy = async (title: string) => {
    if (!copyItem) return;

    await copyMutation.mutateAsync({
      id: copyItem.id,
      title,
    });

    setCopyItem(null);
  };

  const handleDelete = async () => {
    if (!deleteItem) return;

    await deleteMutation.mutateAsync(deleteItem.id);
    setDeleteItem(null);
  };

  const handleStatusChange = async (item: PackageListItem) => {
    await statusMutation.mutateAsync({
      id: item.id,
      status: item.status === "ACTIVE" ? "INACTIVE" : "ACTIVE",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <PackageIcon className="text-[#0879bd]" size={23} />

            <h1 className="text-2xl font-bold text-[#10243a]">
              Packages
            </h1>
          </div>

          <p className="mt-1 text-sm text-[#718096]">
            Manage your travel packages, destinations and pricing.
          </p>
        </div>

        <button
          type="button"
          onClick={() => router.push("/packages/new")}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#ff851b] px-5 text-sm font-semibold text-white transition hover:bg-[#f4770b]"
        >
          <Plus size={18} />
          Create Package
        </button>
      </div>

      {/* Filters */}
      <PackageFilters
        search={search}
        status={status}
        onSearchChange={setSearch}
        onStatusChange={setStatus}
        onRefresh={() => void refetch()}
        isRefreshing={isFetching}
      />

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-[#e8edf2] bg-white shadow-sm">
        <PackageTable
          data={packages}
          isLoading={isPending}
          isUpdatingStatus={statusMutation.isPending}
          onView={(id) => router.push(`/packages/${id}`)}
          onEdit={(id) => router.push(`/packages/${id}/edit`)}
          onCopy={setCopyItem}
          onDelete={setDeleteItem}
          onStatusChange={handleStatusChange}
        />

        {pagination && (
          <Pagination
            page={pagination.page}
            totalPages={Math.max(1, pagination.totalPages)}
            total={pagination.total}
            limit={pagination.limit}
            currentCount={packages.length}
            onPageChange={setPage}
            isLoading={isFetching}
          />
        )}
      </div>

      {/* Copy modal */}
      <TextInputModal
        isOpen={Boolean(copyItem)}
        title="Copy Package"
        description="Enter a title for the copied package."
        inputLabel="Package title"
        placeholder="Enter new package title"
        initialValue={copyItem ? `${copyItem.title} Copy` : ""}
        confirmText="Copy Package"
        isLoading={copyMutation.isPending}
        onConfirm={handleCopy}
        onClose={() => setCopyItem(null)}
      />

      {/* Delete confirmation */}
      {deleteItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="text-lg font-bold text-[#10243a]">
              Delete Package
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#718096]">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-[#263746]">
                {deleteItem.title}
              </span>
              ? This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                disabled={deleteMutation.isPending}
                onClick={() => setDeleteItem(null)}
                className="rounded-xl border border-[#d3dfeb] px-5 py-3 text-sm font-medium text-[#263746] hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={deleteMutation.isPending}
                onClick={() => void handleDelete()}
                className="rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
              >
                {deleteMutation.isPending ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
