
"use client";

import { Pencil, Trash2 } from "lucide-react";

import type { EnquiryType } from "../types/enquiry-types.type";

interface EnquiryTypesTableProps {
  enquiryTypes: EnquiryType[];
  isUpdating: boolean;
  isDeleting: boolean;
  onEdit: (enquiryType: EnquiryType) => void;
  onStatusChange: (id: string, currentStatus: boolean) => void;
  onDelete: (enquiryType: EnquiryType) => void;
}

export function EnquiryTypesTable({
  enquiryTypes,
  isUpdating,
  isDeleting,
  onEdit,
  onStatusChange,
  onDelete,
}: EnquiryTypesTableProps) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full min-w-[800px] border-collapse text-left">
        <thead>
          <tr className="border-b border-[#e5eaf0] text-xs font-medium uppercase text-[#718096]">
            <th className="w-16 px-3 py-3">S.No.</th>
            <th className="px-3 py-3">Enquiry Type</th>
            <th className="px-3 py-3">Color</th>
            <th className="px-3 py-3 text-center">Total</th>
            <th className="px-3 py-3">Conversion</th>
            <th className="px-3 py-3">Status</th>
            <th className="px-3 py-3 text-right">Actions</th>
          </tr>
        </thead>

        <tbody>
          {enquiryTypes.map((item, index) => (
            <tr
              key={item.id}
              className="border-b border-[#e5eaf0] last:border-0 hover:bg-[#fafcff]"
            >
              {/* Serial Number */}
              <td className="px-3 py-4 text-sm text-[#64748b]">
                {(index + 1)}
              </td>

              {/* Enquiry Type */}
              <td className="px-3 py-4">
                <span className="text-sm font-semibold text-[#142b40]">
                  {item.name}
                </span>
              </td>

              {/* Color */}
              <td className="px-3 py-4">
                <div className="flex items-center gap-2">
                  <span
                    className="h-5 w-5 shrink-0 rounded-full border border-black/10"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="font-mono text-xs uppercase text-[#64748b]">
                    {item.color}
                  </span>
                </div>
              </td>

              {/* Total */}
              <td className="px-3 py-4 text-center text-sm text-[#64748b]">
                —
              </td>

              {/* Conversion */}
              <td className="px-3 py-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-[#64748b]">—</span>
                  <div className="h-1.5 w-24 overflow-hidden rounded-full bg-[#e5ebf2]" />
                </div>
              </td>

              {/* Status */}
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

              {/* Actions */}
              <td className="px-3 py-4">
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => onEdit(item)}
                    title="Edit enquiry type"
                    className="rounded-lg border border-[#e2e8f0] p-2 text-[#64748b] transition hover:border-[#1685c7] hover:text-[#1685c7]"
                  >
                    <Pencil size={15} />
                  </button>

                  <button
                    type="button"
                    onClick={() => onDelete(item)}
                    disabled={isDeleting}
                    title="Delete enquiry type"
                    className="rounded-lg border border-[#e2e8f0] p-2 text-[#64748b] transition hover:border-red-300 hover:text-red-600 disabled:opacity-50"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
