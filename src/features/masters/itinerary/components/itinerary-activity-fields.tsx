
"use client";

import type { ItineraryActivityInput } from "../types/itinerary.types";

interface ItineraryActivityFieldsProps {
  activities: (ItineraryActivityInput & { id: string })[];
  onActivityChange: (
    index: number,
    field: keyof ItineraryActivityInput,
    value: string,
  ) => void;
  onAddActivity: () => void;
  onRemoveActivity: (index: number) => void;
}

export function ItineraryActivityFields({
  activities,
  onActivityChange,
  onAddActivity,
  onRemoveActivity,
}: ItineraryActivityFieldsProps) {
  return (
    <section className="space-y-4 rounded-2xl border border-[#d3dfeb] bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-[#172b42]">
            Activities
          </h2>
          <p className="mt-1 text-sm text-[#718096]">
            Add the activities planned for this day in order.
          </p>
        </div>

        <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-[#0879bd]">
          {activities.length}{" "}
          {activities.length === 1 ? "Activity" : "Activities"}
        </span>
      </div>

      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div
            key={activity.id}
            data-scroll-type="activity"
            data-scroll-id={activity.id}
            className="rounded-xl border border-[#e2eaf2] bg-[#f8fafc] p-4"
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <h3 className="text-sm font-semibold text-[#26394f]">
                Activity {index + 1}
              </h3>

              <button
                type="button"
                onClick={() => onRemoveActivity(index)}
                disabled={activities.length <= 1}
                title="Remove activity"
                className="text-sm font-medium text-red-500 transition hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Remove
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#26394f]">
                  Activity title <span className="text-red-500">*</span>
                </label>

                <input
                  data-scroll-focus
                  value={activity.title}
                  onChange={(event) =>
                    onActivityChange(index, "title", event.target.value)
                  }
                  placeholder="e.g. Visit Big Buddha"
                  className="h-11 w-full rounded-xl border border-[#d3dfeb] bg-white px-3.5 text-sm text-[#172b42] outline-none transition focus:border-[#168dcc] focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#26394f]">
                  Description
                </label>

                <textarea
                  value={activity.description ?? ""}
                  onChange={(event) =>
                    onActivityChange(index, "description", event.target.value)
                  }
                  rows={2}
                  placeholder="Add details about this activity..."
                  className="w-full rounded-xl border border-[#d3dfeb] bg-white px-3.5 py-3 text-sm text-[#172b42] outline-none transition focus:border-[#168dcc] focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#26394f]">
                    Start time
                  </label>

                  <input
                    type="time"
                    value={activity.startTime ?? ""}
                    onChange={(event) =>
                      onActivityChange(index, "startTime", event.target.value)
                    }
                    className="h-11 w-full rounded-xl border border-[#d3dfeb] bg-white px-3.5 text-sm text-[#172b42] outline-none transition focus:border-[#168dcc] focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#26394f]">
                    End time
                  </label>

                  <input
                    type="time"
                    value={activity.endTime ?? ""}
                    onChange={(event) =>
                      onActivityChange(index, "endTime", event.target.value)
                    }
                    className="h-11 w-full rounded-xl border border-[#d3dfeb] bg-white px-3.5 text-sm text-[#172b42] outline-none transition focus:border-[#168dcc] focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={onAddActivity}
        className="w-full rounded-xl border border-dashed border-[#168dcc] px-4 py-3 text-sm font-semibold text-[#0879bd] transition hover:bg-blue-50"
      >
        + Add activity
      </button>
    </section>
  );
}
