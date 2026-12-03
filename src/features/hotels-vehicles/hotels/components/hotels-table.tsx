"use client";

import {
  Building2,
  Pencil,
  Trash2,
  Loader2,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

import type {
  Hotel,
  HotelPagination,
} from "../types/hotel.types";

interface HotelsTableProps {
  hotels: Hotel[];
  pagination?: HotelPagination;
  isLoading: boolean;
  onEdit: (hotel: Hotel) => void;
  onDelete: (hotel: Hotel) => void;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export function HotelsTable({
  hotels,
  pagination,
  isLoading,
  onEdit,
  onDelete,
  currentPage,
  onPageChange,
}: HotelsTableProps) {
  const totalPages = pagination?.totalPages ?? 0;
  const total = pagination?.total ?? 0;
  const limit = pagination?.limit ?? 10;

  const startNumber =
    total === 0 ? 0 : (currentPage - 1) * limit + 1;

  const endNumber = Math.min(currentPage * limit, total);

  return (
    <div className="overflow-hidden rounded-2xl border border-[#e1eaf2] bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-[#e5edf4] px-5 py-4">
        <div>
          <h2 className="text-base font-semibold text-[#10243a]">
            Hotels List
          </h2>
          <p className="mt-1 text-xs text-[#718096]">
            Manage all registered hotels.
          </p>
        </div>

        <span className="rounded-full bg-[#e8f4fb] px-3 py-1 text-xs font-semibold text-[#0879bd]">
          {total} Hotels
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] border-collapse text-left">
          <thead>
            <tr className="bg-[#f7fafd]">
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-[#718096]">
                S.No
              </th>

              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-[#718096]">
                Hotel Name
              </th>

              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-[#718096]">
                City
              </th>

              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-[#718096]">
                Contact
              </th>

              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-[#718096]">
                Status
              </th>

              <th className="px-5 py-4 text-center text-xs font-semibold uppercase tracking-wide text-[#718096]">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#edf2f7]">
            {isLoading ? (
              <tr>
                <td colSpan={6} className="px-5 py-16 text-center">
                  <div className="flex items-center justify-center gap-2 text-sm text-[#718096]">
                    <Loader2
                      size={19}
                      className="animate-spin text-[#0879bd]"
                    />
                    Loading hotels...
                  </div>
                </td>
              </tr>
            ) : hotels.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-16 text-center">
                  <div className="flex flex-col items-center">
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#f0f5f9] text-[#8ba0b2]">
                      <Building2 size={23} />
                    </div>

                    <p className="text-sm font-semibold text-[#263746]">
                      No hotels found
                    </p>

                    <p className="mt-1 text-xs text-[#8a9aaa]">
                      Try changing your search or filter.
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              hotels.map((hotel, index) => (
                <tr
                  key={hotel.id}
                  className="transition hover:bg-[#f9fbfd]"
                >
                  {/* S.No */}
                  <td className="px-5 py-4 text-sm font-medium text-[#718096]">
                    {(currentPage - 1) * limit + index + 1}
                  </td>

                  {/* Hotel Name */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e8f4fb] text-[#0879bd]">
                        <Building2 size={19} />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-[#142b40]">
                          {hotel.hotelName}
                        </p>

                        <p className="mt-1 max-w-[240px] truncate text-xs text-[#8a9aaa]">
                          {hotel.address}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* City */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1.5 text-sm text-[#425466]">
                      <MapPin
                        size={15}
                        className="shrink-0 text-[#8a9aaa]"
                      />
                      {hotel.city}
                    </div>

                    {hotel.stateName && (
                      <p className="mt-1 pl-5 text-xs text-[#8a9aaa]">
                        {hotel.stateName}
                      </p>
                    )}
                  </td>

                  {/* Contact */}
                  <td className="px-5 py-4">
                    <div className="space-y-1.5">
                      {hotel.contactPerson && (
                        <p className="text-sm font-medium text-[#425466]">
                          {hotel.contactPerson}
                        </p>
                      )}

                      {hotel.phone && (
                        <p className="flex items-center gap-1.5 text-xs text-[#718096]">
                          <Phone size={12} />
                          {hotel.phone}
                        </p>
                      )}

                      {!hotel.contactPerson && !hotel.phone && hotel.email && (
                        <p className="flex items-center gap-1.5 text-xs text-[#718096]">
                          <Mail size={12} />
                          {hotel.email}
                        </p>
                      )}

                      {!hotel.contactPerson &&
                        !hotel.phone &&
                        !hotel.email && (
                          <span className="text-xs text-[#a0acb8]">
                            No contact details
                          </span>
                        )}
                    </div>
                  </td>

                  {/* Status */}
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
                        hotel.isActive
                          ? "bg-[#e7f8ef] text-[#16834b]"
                          : "bg-[#fff0f0] text-[#d04444]"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          hotel.isActive
                            ? "bg-[#20a464]"
                            : "bg-[#dc5555]"
                        }`}
                      />
                      {hotel.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => onEdit(hotel)}
                        title="Update hotel"
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#d8e9f5] bg-[#f0f8fd] text-[#0879bd] transition hover:bg-[#0879bd] hover:text-white"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDelete(hotel)}
                        title="Delete hotel"
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-red-100 bg-red-50 text-red-500 transition hover:bg-red-500 hover:text-white"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {!isLoading && total > 0 && (
        <div className="flex flex-col gap-3 border-t border-[#e5edf4] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#718096]">
            Showing{" "}
            <span className="font-semibold text-[#263746]">
              {startNumber}-{endNumber}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-[#263746]">
              {total}
            </span>{" "}
            hotels
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => onPageChange(currentPage - 1)}
              className="rounded-lg border border-[#d3dfeb] px-3.5 py-2 text-xs font-medium text-[#425466] transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            <span className="rounded-lg bg-[#e8f4fb] px-3.5 py-2 text-xs font-semibold text-[#0879bd]">
              {currentPage} / {Math.max(totalPages, 1)}
            </span>

            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => onPageChange(currentPage + 1)}
              className="rounded-lg border border-[#d3dfeb] px-3.5 py-2 text-xs font-medium text-[#425466] transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}