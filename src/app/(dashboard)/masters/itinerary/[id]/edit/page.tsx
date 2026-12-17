"use client";

import { useParams, useRouter } from "next/navigation";

import { ItineraryForm } from "@/features/masters/itinerary/components/itinerary-form";
import { useItinerary } from "@/features/masters/itinerary/hooks/use-itinerary";
import { useUpdateItinerary } from "@/features/masters/itinerary/hooks/use-update-itinerary";

import type { CreateItineraryPayload } from "@/features/masters/itinerary/types/itinerary.types";

export default function EditItineraryPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const id = params.id;

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
  } = useItinerary(id);

  const updateMutation = useUpdateItinerary();

  const itinerary = data?.data;

  function handleSave(payload: CreateItineraryPayload) {
    updateMutation.mutate(
      {
        id,
        payload,
      },
      {
        onSuccess: () => {
          router.push(`/masters/itinerary/${id}`);
        },
      },
    );
  }

  if (isLoading) {
    return (
      <div className="rounded-xl bg-white p-8 text-center text-sm text-[#718096]">
        Loading itinerary...
      </div>
    );
  }

  if (isError || !itinerary) {
    return (
      <div className="rounded-xl bg-white p-8 text-center">
        <p className="text-sm text-red-500">
          {error instanceof Error
            ? error.message
            : "Unable to load itinerary."}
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
            Go back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <ItineraryForm
        key={itinerary.id}
        mode="edit"
        initialData={itinerary}
        onSave={handleSave}
        isSaving={updateMutation.isPending}
      />

      {updateMutation.isError && (
        <p className="mt-4 text-sm text-red-500">
          {updateMutation.error instanceof Error
            ? updateMutation.error.message
            : "Failed to update itinerary"}
        </p>
      )}
    </div>
  );
}