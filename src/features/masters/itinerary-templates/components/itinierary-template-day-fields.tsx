
"use client";

import { ArrowDown, ArrowUp, Trash2, Plus } from "lucide-react";

import type {
  ItineraryTemplateDayInput,
} from "../types/itinerary-template.types";

import type {
  ItineraryListItem,
} from "@/features/masters/itinerary/types/itinerary.types";

interface Props {
  days: (ItineraryTemplateDayInput & { id: string })[];
  itineraries: ItineraryListItem[];
  onAdd: () => void;
  onRemove: (index: number) => void;
  onChange: (index: number, itineraryId: string) => void;
  onMove: (index: number, direction: "up" | "down") => void;
}

export function ItineraryTemplateDayFields({
  days,
  itineraries,
  onAdd,
  onRemove,
  onChange,
  onMove,
}: Props) {
  return (
    <section className="space-y-4 rounded-2xl border border-[#d3dfeb] bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-[#172b42]">
            Day-wise itinerary
          </h2>
          <p className="mt-1 text-sm text-[#718096]">
            Select one reusable itinerary for each day of your trip.
          </p>
        </div>

        <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-[#0879bd]">
          {days.length} {days.length === 1 ? "Day" : "Days"}
        </span>
      </div>

      <div className="space-y-3">
        {days.map((day, index) => (
          <div
            key={day.id}
            className="rounded-xl border border-[#e2eaf2] bg-[#f8fafc] p-4"
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0879bd] text-sm font-bold text-white">
                  {index + 1}
                </span>

                <div>
                  <h3 className="text-sm font-semibold text-[#26394f]">
                    Day {index + 1}
                  </h3>
                  <p className="text-xs text-[#718096]">
                    Select a day itinerary
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => onMove(index, "up")}
                  disabled={index === 0}
                  title="Move up"
                  className="rounded-lg p-2 text-[#64748b] transition hover:bg-blue-50 hover:text-[#0879bd] disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ArrowUp size={17} />
                </button>

                <button
                  type="button"
                  onClick={() => onMove(index, "down")}
                  disabled={index === days.length - 1}
                  title="Move down"
                  className="rounded-lg p-2 text-[#64748b] transition hover:bg-blue-50 hover:text-[#0879bd] disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ArrowDown size={17} />
                </button>

                <button
                  type="button"
                  onClick={() => onRemove(index)}
                  disabled={days.length <= 1}
                  title="Remove day"
                  className="rounded-lg p-2 text-red-500 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </div>

            <select
              value={day.itineraryId}
              onChange={(event) => onChange(index, event.target.value)}
              className="h-11 w-full rounded-xl border border-[#d3dfeb] bg-white px-3.5 text-sm text-[#172b42] outline-none transition focus:border-[#168dcc] focus:ring-2 focus:ring-blue-100"
            >
              <option value="">Select an itinerary</option>

              {itineraries.map((itinerary) => (
                <option
                  key={itinerary.id}
                  value={itinerary.id}
                >
                  {itinerary.title} ({itinerary.totalActivities} activities)
                </option>
              ))}
            </select>

            {day.itineraryId && (
              <p className="mt-2 text-xs text-[#718096]">
                {itineraries.find(
                  (item) => item.id === day.itineraryId,
                )?.description || "No description available."}
              </p>
            )}
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={onAdd}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#168dcc] px-4 py-3 text-sm font-semibold text-[#0879bd] transition hover:bg-blue-50"
      >
        <Plus size={17} />
        Add another day
      </button>
    </section>
  );
}
