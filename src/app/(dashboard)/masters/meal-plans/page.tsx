"use client";

import { useState } from "react";
import { Plus, Utensils } from "lucide-react";

import { MealPlanFilters } from "@/features/masters/meal-plans/components/meal-plan-filters";
import { MealPlanModal } from "@/features/masters/meal-plans/components/meal-plan-modal";
import { MealPlansTable } from "@/features/masters/meal-plans/components/meal-plans-table";

import { useCreateMealPlan } from "@/features/masters/meal-plans/hooks/use-create-meal-plan";
import { useUpdateMealPlan } from "@/features/masters/meal-plans/hooks/use-update-meal-plan";
import { useUpdateMealPlanStatus } from "@/features/masters/meal-plans/hooks/use-update-meal-plan-status";
import { useDeleteMealPlan } from "@/features/masters/meal-plans/hooks/use-delete-meal-plan";
import { useMealPlans } from "@/features/masters/meal-plans/hooks/use-meal-plans";

import type {
  CreateMealPlanPayload,
  MealPlan,
  UpdateMealPlanPayload,
} from "@/features/masters/meal-plans/types/meal-plans.type";

export default function MealPlansPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [page, setPage] = useState(1);
  const [limit] = useState(10);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMealPlan, setEditingMealPlan] =
    useState<MealPlan | null>(null);

  const queryParams = {
    search: search.trim() || undefined,
    isActive:
      status === "ALL"
        ? undefined
        : status === "ACTIVE",
    page,
    limit,
  };

  const {
    data,
    isLoading,
    isFetching,
    refetch,
  } = useMealPlans(queryParams);

  const createMutation = useCreateMealPlan();
  const updateMutation = useUpdateMealPlan();
  const statusMutation = useUpdateMealPlanStatus();
  const deleteMutation = useDeleteMealPlan();

  const mealPlans = data?.data ?? [];
  const pagination = data?.pagination;

  const isSubmitting =
    createMutation.isPending || updateMutation.isPending;

  const openCreateModal = () => {
    setEditingMealPlan(null);
    setIsModalOpen(true);
  };

  const openEditModal = (mealPlan: MealPlan) => {
    setEditingMealPlan(mealPlan);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    if (isSubmitting) return;

    setIsModalOpen(false);
    setEditingMealPlan(null);
  };

  const handleSubmit = (
    payload: CreateMealPlanPayload | UpdateMealPlanPayload,
  ) => {
    if (editingMealPlan) {
      updateMutation.mutate(
        {
          id: editingMealPlan.id,
          payload: payload as UpdateMealPlanPayload,
        },
        {
          onSuccess: () => {
            setIsModalOpen(false);
            setEditingMealPlan(null);
          },
        },
      );

      return;
    }

    createMutation.mutate(payload as CreateMealPlanPayload, {
      onSuccess: () => {
        setIsModalOpen(false);
        setEditingMealPlan(null);
        setPage(1);
      },
    });
  };

  const handleStatusChange = (
    id: string,
    currentStatus: boolean,
  ) => {
    statusMutation.mutate({
      id,
      payload: {
        isActive: !currentStatus,
      },
    });
  };

  const handleDelete = (id: string) => {
    deleteMutation.mutate(id, {
      onSuccess: () => {
        if (mealPlans.length === 1 && page > 1) {
          setPage((previous) => previous - 1);
        }
      },
    });
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleStatusFilterChange = (value: string) => {
    setStatus(value);
    setPage(1);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#0879bd]">
              <Utensils size={21} />
            </div>

            <div>
              <h1 className="text-xl font-semibold text-gray-800">
                Meal Plans
              </h1>

              <p className="mt-0.5 text-sm text-gray-500">
                Manage your meal plans here.
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="flex h-10 items-center justify-center gap-2 rounded-lg bg-[#0879bd] px-4 text-sm font-medium text-white transition hover:bg-[#066ba8]"
        >
          <Plus size={17} />
          Add Meal Plan
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
          <p className="text-sm text-gray-500">Total Meal Plans</p>

          <p className="mt-2 text-2xl font-semibold text-gray-800">
            {pagination?.total ?? 0}
          </p>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
          <p className="text-sm text-gray-500">Active Meal Plans</p>

          <p className="mt-2 text-2xl font-semibold text-green-600">
            {isLoading
              ? "—"
              : mealPlans.filter((item) => item.isActive).length}
          </p>

          <p className="mt-1 text-xs text-gray-400">
            Active records on this page
          </p>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
          <p className="text-sm text-gray-500">Inactive Meal Plans</p>

          <p className="mt-2 text-2xl font-semibold text-gray-600">
            {isLoading
              ? "—"
              : mealPlans.filter((item) => !item.isActive).length}
          </p>

          <p className="mt-1 text-xs text-gray-400">
            Inactive records on this page
          </p>
        </div>
      </div>

      {/* Listing */}
      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="border-b border-gray-100 p-4">
          <div className="flex flex-col gap-1">
            <h2 className="text-base font-semibold text-gray-800">
              All Meal Plans
            </h2>

            <p className="text-sm text-gray-500">
              View and manage your meal plan records.
            </p>
          </div>

          <div className="mt-4">
            <MealPlanFilters
              search={search}
              status={status}
              onSearchChange={handleSearchChange}
              onStatusChange={handleStatusFilterChange}
              onRefresh={() => refetch()}
              isRefreshing={isFetching}
            />
          </div>
        </div>

        <MealPlansTable
          mealPlans={mealPlans}
          page={page}
          limit={limit}
          isUpdating={statusMutation.isPending}
          isDeleting={deleteMutation.isPending}
          onEdit={openEditModal}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
        />

        {/* Pagination */}
        {pagination && pagination.totalPages > 0 && (
          <div className="flex flex-col gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-medium text-gray-700">
                {pagination.total === 0
                  ? 0
                  : (page - 1) * limit + 1}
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
                onClick={() =>
                  setPage((previous) => previous - 1)
                }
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
                onClick={() =>
                  setPage((previous) => previous + 1)
                }
                className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Create/Edit Modal */}
      <MealPlanModal
        isOpen={isModalOpen}
        editingMealPlan={editingMealPlan}
        isSubmitting={isSubmitting}
        onClose={closeModal}
        onSubmit={handleSubmit}
      />
    </div>
  );
}