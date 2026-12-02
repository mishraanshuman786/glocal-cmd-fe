"use client";

import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";

import type { Package } from "../types/package.types";

interface PackagesTableProps {
  packages: Package[];
  page: number;
  limit: number;
  isUpdating: boolean;
  isDeleting: boolean;
  onStatusChange: (id: string, currentStatus: boolean) => void;
  onDelete: (id: string) => void;
}

const PRICE_LABELS: Record<string, string> = {
  PER_PERSON: "Per Person",
  PER_COUPLE: "Per Couple",
  PER_FAMILY: "Per Family",
  PER_GROUP: "Per Group",
};

export function PackagesTable({
  packages,
  page,
  limit,
  isUpdating,
  isDeleting,
  onStatusChange,
  onDelete,
}: PackagesTableProps) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full min-w-[950px] border-collapse text-left">
        <thead>
          <tr className="border-b border-[#e5eaf0] text-xs font-medium uppercase text-[#718096]">
            <th className="w-16 px-3 py-3">S.No.</th>
            <th className="px-3 py-3">Package Title</th>
            <th className="px-3 py-3">Price</th>
            <th className="px-3 py-3">Routes</th>
            <th className="px-3 py-3">Created At</th>
            <th className="px-3 py-3">Status</th>
            <th className="px-3 py-3 text-right">Actions</th>
          </tr>
        </thead>

        <tbody>
          {packages.length === 0 ? (
            <tr>
              <td
                colSpan={7}
                className="px-3 py-12 text-center text-sm text-[#94a3b8]"
              >
                No packages found.
              </td>
            </tr>
          ) : (
            packages.map((item, index) => (
              <tr
                key={item.id}
                className="border-b border-[#e5eaf0] last:border-0 hover:bg-[#fafcff]"
              >
                <td className="px-3 py-4 text-sm text-[#64748b]">
                  {(page - 1) * limit + index + 1}
                </td>

                <td className="px-3 py-4">
                  <span className="text-sm font-semibold text-[#142b40]">
                    {item.title}
                  </span>
                </td>

                <td className="px-3 py-4">
                  <p className="text-sm font-semibold text-[#142b40]">
                    ₹{Number(item.price).toLocaleString("en-IN")}
                  </p>
                  <p className="mt-0.5 text-xs text-[#718096]">
                    {PRICE_LABELS[item.priceLabel] ?? item.priceLabel}
                  </p>
                </td>

                <td className="px-3 py-4 text-sm text-[#64748b]">
                  {item.routeDetails?.length ?? 0} route(s)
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
                    <Link
                      href={`/masters/packages/${item.id}/edit`}
                      title="Edit package"
                      className="rounded-lg border border-[#e2e8f0] p-2 text-[#64748b] transition hover:border-[#1685c7] hover:text-[#1685c7]"
                    >
                      <Pencil size={15} />
                    </Link>

                    <button
                      type="button"
                      onClick={() => onDelete(item.id)}
                      disabled={isDeleting}
                      title="Delete package"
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