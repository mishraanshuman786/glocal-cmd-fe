
"use client";

import { MapPin, Plus, Trash2 } from "lucide-react";

import type { PackageDestination } from "../types/package.types";

interface PackageDestinationsFieldsProps {
  destinations: PackageDestination[];
  onChange: (destinations: PackageDestination[]) => void;
}

export function PackageDestinationsFields({
  destinations,
  onChange,
}: PackageDestinationsFieldsProps) {
  const addDestination = () => {
    onChange([
      ...destinations,
      {
        destinationName: "",
        nights: 1,
        displayOrder: destinations.length + 1,
      },
    ]);
  };

  const updateDestination = (
    index: number,
    field: keyof PackageDestination,
    value: string | number,
  ) => {
    onChange(
      destinations.map((destination, currentIndex) =>
        currentIndex === index
          ? { ...destination, [field]: value }
          : destination,
      ),
    );
  };

  const removeDestination = (index: number) => {
    onChange(
      destinations
        .filter((_, currentIndex) => currentIndex !== index)
        .map((destination, currentIndex) => ({
          ...destination,
          displayOrder: currentIndex + 1,
        })),
    );
  };

  const totalNights = destinations.reduce(
    (total, destination) => total + Number(destination.nights || 0),
    0,
  );

  return (
    <section className="rounded-2xl border border-[#e8edf2] bg-white p-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="flex items-center gap-2 text-base font-bold text-[#263746]">
            <MapPin size={18} className="text-[#0879bd]" />
            Package Destinations
          </h2>
          <p className="mt-1 text-sm text-[#718096]">
            Add the destinations and number of nights for each destination.
          </p>
        </div>

        <button
          type="button"
          onClick={addDestination}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-[#0879bd]/20 px-4 text-sm font-semibold text-[#0879bd] transition hover:bg-blue-50"
        >
          <Plus size={16} />
          Add Destination
        </button>
      </div>

      <div className="mt-5 space-y-3">
        {destinations.map((destination, index) => (
          <div
            key={destination.id ?? index}
            className="grid gap-3 rounded-xl border border-[#edf1f5] bg-[#fafcfe] p-4 sm:grid-cols-[1fr_160px_44px] sm:items-end"
          >
            <div>
              <label className="mb-2 block text-sm font-medium text-[#475569]">
                Destination {index + 1}
              </label>
              <input
                value={destination.destinationName}
                onChange={(event) =>
                  updateDestination(
                    index,
                    "destinationName",
                    event.target.value,
                  )
                }
                placeholder="e.g. Bangkok"
                className="h-11 w-full rounded-xl border border-[#d3dfeb] bg-white px-4 text-sm outline-none transition focus:border-[#168dcc] focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#475569]">
                Nights
              </label>
              <input
                type="number"
                min={0}
                max={364}
                value={destination.nights}
                onChange={(event) =>
                  updateDestination(
                    index,
                    "nights",
                    Math.max(0, Number(event.target.value)),
                  )
                }
                className="h-11 w-full rounded-xl border border-[#d3dfeb] bg-white px-4 text-sm outline-none transition focus:border-[#168dcc] focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <button
              type="button"
              title="Remove destination"
              onClick={() => removeDestination(index)}
              className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-400 transition hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 size={17} />
            </button>
          </div>
        ))}

        {destinations.length === 0 && (
          <div className="rounded-xl border border-dashed border-[#d3dfeb] py-8 text-center">
            <MapPin className="mx-auto text-slate-300" size={28} />
            <p className="mt-2 text-sm text-[#718096]">
              No destinations added yet.
            </p>
          </div>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-blue-50 px-4 py-3">
        <span className="text-sm font-medium text-[#475569]">
          Calculated Package Duration
        </span>

        <div className="text-right">
          <p className="text-lg font-bold text-[#0879bd]">
            {totalNights + 1} Days / {totalNights} Nights
          </p>
          <p className="text-xs text-[#718096]">
            Includes arrival and departure days
          </p>
        </div>
      </div>
    </section>
  );
}
