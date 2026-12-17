"use client";

import type { ReactNode } from "react";

export interface DataTableColumn<T> {
  key: string;
  header: string;
  className?: string;
  headerClassName?: string;
  render: (row: T) => ReactNode;
}

interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  data: T[];
  isLoading?: boolean;
  loadingMessage?: string;
  emptyIcon?: ReactNode;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: ReactNode;
  getRowKey: (row: T) => string;
  minWidth?: string;
  onRowClick?: (row: T) => void;
}

export function DataTableStatus({
  status,
  onChange,
  disabled,
}: {
  status: "ACTIVE" | "INACTIVE";
  onChange: () => void;
  disabled?: boolean;
}) {
  const isActive = status === "ACTIVE";

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        role="switch"
        aria-checked={isActive}
        disabled={disabled}
        onClick={(event) => {
          event.stopPropagation();
          onChange();
        }}
        className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#0879bd] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
          isActive ? "bg-[#0879bd]" : "bg-slate-300"
        }`}
      >
        <span
          className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
            isActive ? "translate-x-4" : "translate-x-0.5"
          }`}
        />
      </button>
      <span
        className={`text-xs font-medium ${
          isActive ? "text-green-700" : "text-slate-500"
        }`}
      >
        {isActive ? "Active" : "Inactive"}
      </span>
    </div>
  );
}

export function DataTable<T>({
  columns,
  data,
  isLoading = false,
  loadingMessage = "Loading...",
  emptyIcon,
  emptyTitle = "No records found",
  emptyDescription = "There are no records to display.",
  emptyAction,
  getRowKey,
  minWidth = "800px",
  onRowClick,
}: DataTableProps<T>) {
  if (isLoading) {
    return (
      <div className="p-10 text-center text-sm text-[#718096]">
        {loadingMessage}
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="p-10 text-center">
        {emptyIcon && (
          <div className="mx-auto flex justify-center text-[#94a3b8]">
            {emptyIcon}
          </div>
        )}
        <h3 className="mt-3 font-semibold text-[#263746]">{emptyTitle}</h3>
        <p className="mt-1 text-sm text-[#718096]">{emptyDescription}</p>
        {emptyAction && <div className="mt-4">{emptyAction}</div>}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left" style={{ minWidth }}>
        <thead className="bg-[#f8fafc] text-xs uppercase tracking-wide text-[#718096]">
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                className={`px-5 py-4 ${column.headerClassName ?? ""}`}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#edf1f5]">
          {data.map((row) => (
            <tr
              key={getRowKey(row)}
              onClick={() => onRowClick?.(row)}
              className={
                onRowClick
                  ? "cursor-pointer transition hover:bg-blue-50/50"
                  : "transition hover:bg-slate-50"
              }
            >
              {columns.map((column) => (
                <td
                  key={column.key}
                  className={`px-5 py-4 ${column.className ?? ""}`}
                >
                  {column.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
