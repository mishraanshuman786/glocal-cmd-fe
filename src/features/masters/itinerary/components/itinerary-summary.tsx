
"use client";

interface ItinerarySummaryProps {
  totalActivities: number;
  hasUnsavedChanges: boolean;
}

export function ItinerarySummary({
  totalActivities,
  hasUnsavedChanges,
}: ItinerarySummaryProps) {
  return (
    <div className="space-y-4">
      <section className="rounded-[20px] bg-gradient-to-br from-[#075b98] to-[#168fc9] p-5 text-white shadow-sm">
        <p className="text-sm">Itinerary summary</p>

        <h2 className="mt-1 text-2xl font-bold leading-tight">
          {totalActivities}{" "}
          {totalActivities === 1 ? "Activity" : "Activities"}
        </h2>

        <p className="mt-1 text-sm text-blue-100">
          {hasUnsavedChanges
            ? "You have unsaved changes"
            : "No changes yet"}
        </p>
      </section>

      <section className="rounded-[20px] bg-white p-5 shadow-sm">
        <h3 className="font-bold text-[#172b42]">Import itinerary</h3>

        <p className="mt-2 text-sm leading-5 text-[#718096]">
          Importing itineraries from Word or PDF will be available in a
          future update.
        </p>

        <div className="mt-3 rounded-xl border border-dashed border-[#d3dfeb] px-3 py-3 text-center text-sm text-[#94a3b8]">
          File import coming soon
        </div>
      </section>

      <section className="rounded-[20px] bg-white p-5 shadow-sm">
        <h3 className="font-bold text-[#172b42]">Good to know</h3>

        <p className="mt-2 text-sm leading-5 text-[#718096]">
          Create one itinerary for a single day. Add activities in
          chronological order and include timings and descriptions
          wherever necessary.
        </p>
      </section>
    </div>
  );
}
