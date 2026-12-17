
"use client";

import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Pencil,
  CalendarDays,
  Clock3,
  CalendarRange,
  Clock,
  CheckCircle2,
} from "lucide-react";

import type {
  ItineraryTemplateDetails as TemplateDetails,
} from "../types/itinerary-template.types";

interface Props {
  template: TemplateDetails;
}

export function ItineraryTemplateDetails({ template }: Props) {
  const router = useRouter();

  const sortedDays = template.days
    .slice()
    .sort((a, b) => a.dayNumber - b.dayNumber);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <p className="text-sm text-[#718096]">
          Masters / Itinerary Templates / Details
        </p>

        <div className="mt-2 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <h1 className="text-2xl font-bold text-[#10243a] sm:text-[30px]">
              {template.title}
            </h1>

            <p className="mt-1 text-sm text-[#718096]">
              {template.description || "No description provided."}
            </p>
          </div>

          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => router.push("/masters/itinerary-templates")}
              className="inline-flex items-center gap-2 rounded-xl border border-[#d3dfeb] px-4 py-2.5 text-sm font-semibold text-[#263746] transition hover:bg-slate-50"
            >
              <ArrowLeft size={16} />
              Back
            </button>

            <button
              type="button"
              onClick={() =>
                router.push(`/masters/itinerary-templates/${template.id}/edit`)
              }
              className="inline-flex items-center gap-2 rounded-xl bg-[#0879bd] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#055282]"
            >
              <Pencil size={16} />
              Edit
            </button>
          </div>
        </div>
      </div>

      {/* Main content and sticky stats sidebar */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_280px]">
        {/* Day-wise itinerary - uses main dashboard scrollbar */}
        <section className="min-w-0 space-y-4">
          {sortedDays.length > 0 ? (
            sortedDays.map((day) => (
              <div
                key={day.id}
                className="overflow-hidden rounded-2xl border border-[#e2eaf1] bg-white shadow-sm"
              >
                {/* Day header */}
                <div className="flex items-center justify-between gap-3 border-b border-[#edf1f5] bg-[#f8fafc] px-5 py-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0879bd] text-sm font-bold text-white">
                      {day.dayNumber}
                    </span>

                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#718096]">
                        DAY {day.dayNumber}
                      </p>

                      <h3 className="truncate font-semibold text-[#172b42]">
                        {day.itinerary?.title ||
                          day.itineraryTitle ||
                          "Day itinerary"}
                      </h3>
                    </div>
                  </div>

                  <CalendarDays
                    size={19}
                    className="shrink-0 text-[#0879bd]"
                  />
                </div>

                {/* Activities */}
                <div className="p-5">
                  {day.itinerary?.description && (
                    <p className="mb-4 text-sm leading-6 text-[#718096]">
                      {day.itinerary.description}
                    </p>
                  )}

                  {day.itinerary?.activities?.length ? (
                    <div className="space-y-3">
                      {day.itinerary.activities
                        .slice()
                        .sort(
                          (a, b) => a.activityOrder - b.activityOrder
                        )
                        .map((activity, index) => (
                          <div
                            key={activity.id}
                            className="flex gap-3 rounded-xl bg-[#f8fafc] p-3"
                          >
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-xs font-bold text-[#0879bd]">
                              {index + 1}
                            </span>

                            <div className="min-w-0 flex-1">
                              <h4 className="text-sm font-semibold text-[#26394f]">
                                {activity.title}
                              </h4>

                              {activity.description && (
                                <p className="mt-1 text-sm leading-5 text-[#718096]">
                                  {activity.description}
                                </p>
                              )}

                              {(activity.startTime || activity.endTime) && (
                                <p className="mt-2 flex items-center gap-1.5 text-xs text-[#0879bd]">
                                  <Clock3 size={13} />

                                  {activity.startTime?.slice(0, 5) || "--:--"}
                                  {" - "}
                                  {activity.endTime?.slice(0, 5) || "--:--"}
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                    </div>
                  ) : (
                    <p className="text-sm text-[#94a3b8]">
                      No activity details available.
                    </p>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-[#d3dfeb] bg-white p-8 text-center">
              <CalendarDays
                size={28}
                className="mx-auto text-[#94a3b8]"
              />

              <p className="mt-3 text-sm font-medium text-[#263746]">
                No days added
              </p>
            </div>
          )}
        </section>

        {/* Sticky right sidebar */}
        <aside className="lg:sticky lg:top-5 lg:self-start">
          <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-[#0879bd] via-[#086ba8] to-[#064d82] p-5 text-white shadow-lg">
            {/* Total duration */}
            <div className="pb-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-100">
                    Total duration
                  </p>

                  <h2 className="mt-2 text-4xl font-bold">
                    {template.totalDays}

                    <span className="ml-2 text-base font-medium text-blue-100">
                      Days
                    </span>
                  </h2>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                  <CalendarRange size={24} />
                </div>
              </div>
            </div>

            <div className="border-t border-white/20" />

            {/* Status */}
            <div className="py-5">
              <p className="text-sm font-medium text-blue-100">
                Template status
              </p>

              <div className="mt-3 flex items-center gap-2">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    template.status === "ACTIVE"
                      ? "bg-emerald-300"
                      : "bg-slate-300"
                  }`}
                />

                <span className="text-base font-semibold">
                  {template.status === "ACTIVE" ? "Active" : "Inactive"}
                </span>
              </div>
            </div>

            <div className="border-t border-white/20" />

            {/* Last updated */}
            <div className="py-5">
              <p className="text-sm font-medium text-blue-100">
                Last updated
              </p>

              <div className="mt-3 flex items-center gap-2">
                <Clock size={18} className="text-blue-100" />

                <span className="text-sm font-semibold">
                  {new Date(template.updatedAt).toLocaleDateString(
                    "en-IN",
                    {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    }
                  )}
                </span>
              </div>
            </div>

            <div className="border-t border-white/20" />

            {/* Itinerary overview */}
            <div className="pt-5">
              <p className="text-sm font-medium text-blue-100">
                Itinerary overview
              </p>

              <div className="mt-3 flex items-center gap-2">
                <CheckCircle2 size={19} className="text-blue-100" />

                <span className="text-sm font-semibold">
                  {sortedDays.length} itinerary days configured
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
