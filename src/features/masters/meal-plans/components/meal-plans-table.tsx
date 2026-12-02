"use client";

import { Pencil, Trash2 } from "lucide-react";

import type { MealPlan } from "../types/meal-plans.type";

interface MealPlansTableProps {
  mealPlans: MealPlan[];
  page: number;
  limit: number;
  isUpdating: boolean;
  isDeleting: boolean;
  onEdit: (item: MealPlan) => void;
  onStatusChange: (id: string, currentStatus: boolean) => void;
  onDelete: (id: string) => void;
}

export function MealPlansTable({
  mealPlans,
  page,
  limit,
  isUpdating,
  isDeleting,
  onEdit,
  onStatusChange,
  onDelete,
}: MealPlansTableProps) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full min-w-[650px] border-collapse text-left">
        <thead>
          <tr className="border-b border-[#e5eaf0] text-xs font-medium uppercase text-[#718096]">
            <th className="w-16 px-3 py-3">S.No.</th>
            <th className="px-3 py-3">Meal Plan</th>
            <th className="px-3 py-3">Created At</th>
            <th className="px-3 py-3">Status</th>
            <th className="px-3 py-3 text-right">Actions</th>
          </tr>
        </thead>

        <tbody>
          {mealPlans.length === 0 ? (
            <tr>
              <td
                colSpan={5}
                className="px-3 py-12 text-center text-sm text-[#94a3b8]"
              >
                No meal plans found.
              </td>
            </tr>
          ) : (
            mealPlans.map((item, index) => (
              <tr
                key={item.id}
                className="border-b border-[#e5eaf0] last:border-0 hover:bg-[#fafcff]"
              >
                <td className="px-3 py-4 text-sm text-[#64748b]">
                  {(page - 1) * limit + index + 1}
                </td>

                <td className="px-3 py-4">
                  <span className="text-sm font-semibold text-[#142b40]">
                    {item.name}
                  </span>
                </td>

                <td className="px-3 py-4 text-sm text-[#64748b]">
                  {new Date(item.createdAt).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </td>

                <td className="px-3 py-4">
                  <button
                    type="button"
                    onClick={() =>
                      onStatusChange(item.id, item.isActive)
                    }
                    disabled={isUpdating}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition disabled:opacity-50 ${
                      item.isActive
                        ? "bg-[#dcfce7] text-[#15803d] hover:bg-[#bbf7d0]"
                        : "bg-[#fee2e2] text-[#b91c1c] hover:bg-[#fecaca]"
                    }`}
                  >
                    {item.isActive ? "Active" : "Inactive"}
                  </button>
                </td>

                <td className="px-3 py-4">
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => onEdit(item)}
                      title="Edit meal plan"
                      className="rounded-lg border border-[#e2e8f0] p-2 text-[#64748b] transition hover:border-[#1685c7] hover:text-[#1685c7]"
                    >
                      <Pencil size={15} />
                    </button>

                    <button
                      type="button"
                      onClick={() => onDelete(item.id)}
                      disabled={isDeleting}
                      title="Delete meal plan"
                      className="rounded-lg border border-[#e2e8f0] p-2 text-[#64748b] transition hover:border-red-300 hover:text-red-600 disabled:opacity-50"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}