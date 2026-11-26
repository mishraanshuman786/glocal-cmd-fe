"use client";

import type { District } from "../types/district.types";

interface DistrictsTableProps {
  districts: District[];
  page: number;
  pageSize: number;
  isUpdating: boolean;
  onStatusChange: (
    id: string,
    currentStatus: boolean,
  ) => void;
  onEdit: (district: District) => void;
}

export function DistrictsTable({
  districts,
  page,
  pageSize,
  isUpdating,
  onStatusChange,
  onEdit,
}: DistrictsTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[760px] text-left">
        <thead>
          <tr className="border-b border-[#e6edf3] text-xs uppercase text-[#718096]">
            <th className="px-1 py-3 font-medium">#</th>
            <th className="px-3 py-3 font-medium">District</th>
            <th className="px-3 py-3 font-medium">State</th>
            <th className="px-3 py-3 font-medium">Active</th>
            <th className="px-3 py-3 font-medium">Action</th>
          </tr>
        </thead>

        <tbody>
          {districts.map((district, index) => (
            <tr
              key={district.id}
              className="border-b border-[#e6edf3] last:border-0"
            >
              <td className="px-1 py-4 text-sm text-[#718096]">
                {(page - 1) * pageSize + index + 1}
              </td>

              <td className="px-3 py-4 text-sm font-semibold text-[#10243a]">
                {district.name}
              </td>

              <td className="px-3 py-4 text-sm text-[#263746]">
                {district.state?.name ?? "—"}
              </td>

              <td className="px-3 py-4">
                <button
                  type="button"
                  role="switch"
                  aria-checked={district.isActive}
                  aria-label={`Set ${district.name} ${
                    district.isActive ? "inactive" : "active"
                  }`}
                  disabled={isUpdating}
                  onClick={() =>
                    onStatusChange(district.id, district.isActive)
                  }
                  className={`relative h-6 w-11 rounded-full transition disabled:opacity-50 ${
                    district.isActive
                      ? "bg-green-600"
                      : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${
                      district.isActive ? "left-6" : "left-1"
                    }`}
                  />
                </button>
              </td>

              <td className="px-3 py-4">
                <button
                  type="button"
                  onClick={() => onEdit(district)}
                  className="rounded-lg border border-[#168dcc] px-4 py-2 text-xs font-semibold text-[#0879bd] transition hover:bg-blue-50"
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}