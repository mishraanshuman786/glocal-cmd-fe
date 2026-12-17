"use client";

import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  CalendarRange,
  CheckCircle2,
  Clock,
  Clock3,
  Pencil,
} from "lucide-react";

import { useItinerary } from "@/features/masters/itinerary/hooks/use-itinerary";

export default function ItineraryDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { data: response, isLoading, isError, error, refetch } =
    useItinerary(params.id);
  const itinerary = response?.data;

  if (isLoading) {
    return (
      <div className="p-6 text-sm text-[#718096]">
        Loading itinerary...
      </div>
    );
  }

  if (isError || !itinerary) {
    return (
      <div className="rounded-2xl border border-dashed border-[#d3dfeb] bg-white p-8 text-center">
        <h2 className="font-semibold text-[#263746]">
          Unable to load itinerary
        </h2>
        <p className="mt-2 text-sm text-[#718096]">
          {error instanceof Error ? error.message : "Itinerary not found."}
        </p>
        <div className="mt-4 flex justify-center gap-2">
          <button
            type="button"
            onClick={() => refetch()}
            className="rounded-lg bg-[#0879bd] px-4 py-2 text-sm font-medium text-white"
          >
            Try again
          </button>
          <button
            type="button"
            onClick={() => router.push("/masters/itinerary")}
            className="rounded-lg border border-[#d3dfeb] px-4 py-2 text-sm font-medium text-[#263746]"
          >
            Back
          </button>
        </div>
      </div>
    );
  }

  const activities = [...(itinerary.activities ?? [])].sort(
    (a, b) => a.activityOrder - b.activityOrder,
  );

  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm text-[#718096]">
          Masters / Itineraries / Details
        </p>
        <div className="mt-2 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <h1 className="text-2xl font-bold text-[#10243a] sm:text-[30px]">
              {itinerary.title}
            </h1>
            <p className="mt-1 text-sm text-[#718096]">
              {itinerary.description || "No description provided."}
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => router.push("/masters/itinerary")}
              className="inline-flex items-center gap-2 rounded-xl border border-[#d3dfeb] px-4 py-2.5 text-sm font-semibold text-[#263746] transition hover:bg-slate-50"
            >
              <ArrowLeft size={16} />
              Back
            </button>
            <button
              type="button"
              onClick={() =>
                router.push(`/masters/itinerary/${itinerary.id}/edit`)
              }
              className="inline-flex items-center gap-2 rounded-xl bg-[#0879bd] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#055282]"
            >
              <Pencil size={16} />
              Edit
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_280px]">
        <section className="min-w-0">
          <div className="overflow-hidden rounded-2xl border border-[#e2eaf1] bg-white shadow-sm">
            <div className="flex items-center justify-between gap-3 border-b border-[#edf1f5] bg-[#f8fafc] px-5 py-4">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0879bd] text-sm font-bold text-white">
                  1
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#718096]">DAY 1</p>
                  <h2 className="truncate font-semibold text-[#172b42]">
                    {itinerary.title}
                  </h2>
                </div>
              </div>
              <CalendarDays size={19} className="shrink-0 text-[#0879bd]" />
            </div>

            <div className="p-5">
              {itinerary.description && (
                <p className="mb-4 text-sm leading-6 text-[#718096]">
                  {itinerary.description}
                </p>
              )}

              {activities.length > 0 ? (
                <div className="space-y-3">
                  {activities.map((activity, index) => (
                    <div
                      key={activity.id}
                      className="flex gap-3 rounded-xl bg-[#f8fafc] p-3"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-xs font-bold text-[#0879bd]">
                        {index + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-semibold text-[#26394f]">
                          {activity.title}
                        </h3>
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
                <div className="rounded-xl border border-dashed border-[#d3dfeb] p-8 text-center">
                  <CalendarDays size={28} className="mx-auto text-[#94a3b8]" />
                  <p className="mt-3 text-sm font-medium text-[#263746]">
                    No activities available
                  </p>
                  <p className="mt-1 text-xs text-[#718096]">
                    Edit this itinerary to add activities.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        <aside className="lg:sticky lg:top-5 lg:self-start">
          <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-[#0879bd] via-[#086ba8] to-[#064d82] p-5 text-white shadow-lg">
            <div className="pb-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-100">
                    Total duration
                  </p>
                  <h2 className="mt-2 text-4xl font-bold">
                    1
                    <span className="ml-2 text-base font-medium text-blue-100">
                      Day
                    </span>
                  </h2>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                  <CalendarRange size={24} />
                </div>
              </div>
            </div>
            <div className="border-t border-white/20" />
            <div className="py-5">
              <p className="text-sm font-medium text-blue-100">Itinerary status</p>
              <div className="mt-3 flex items-center gap-2">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    itinerary.status === "ACTIVE"
                      ? "bg-emerald-300"
                      : "bg-slate-300"
                  }`}
                />
                <span className="text-base font-semibold">
                  {itinerary.status === "ACTIVE" ? "Active" : "Inactive"}
                </span>
              </div>
            </div>
            <div className="border-t border-white/20" />
            <div className="py-5">
              <p className="text-sm font-medium text-blue-100">Last updated</p>
              <div className="mt-3 flex items-center gap-2">
                <Clock size={18} className="text-blue-100" />
                <span className="text-sm font-semibold">
                  {new Date(itinerary.updatedAt).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>
            <div className="border-t border-white/20" />
            <div className="pt-5">
              <p className="text-sm font-medium text-blue-100">
                Activity overview
              </p>
              <div className="mt-3 flex items-center gap-2">
                <CheckCircle2 size={19} className="text-blue-100" />
                <span className="text-sm font-semibold">
                  {activities.length} activities configured
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
