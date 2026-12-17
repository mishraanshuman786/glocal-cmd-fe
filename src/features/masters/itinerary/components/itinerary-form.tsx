
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save } from "lucide-react";

import type {
  CreateItineraryPayload,
  ItineraryDetails,
  ItineraryActivityPayload,
  ItineraryActivityInput,
} from "../types/itinerary.types";

import { useAutoScrollFocus } from "@/hooks/use-auto-scroll-focus";

import { ItineraryActivityFields } from "./itinerary-activity-fields";
import { ItinerarySummary } from "./itinerary-summary";

interface ItineraryFormProps {
  onSave: (payload: CreateItineraryPayload) => void;
  isSaving?: boolean;
  initialData?: ItineraryDetails;
  mode?: "create" | "edit";
}

interface ActivityFormItem {
  id: string;
  title: string;
  description: string;
  startTime: string;
  endTime: string;
}

function createActivity(): ActivityFormItem {
  return {
    id: crypto.randomUUID(),
    title: "",
    description: "",
    startTime: "",
    endTime: "",
  };
}

function mapInitialActivities(
  data: ItineraryDetails,
): ActivityFormItem[] {
  return data.activities.map((activity) => ({
    id: activity.id,
    title: activity.title,
    description: activity.description ?? "",
    startTime: activity.startTime?.slice(0, 5) ?? "",
    endTime: activity.endTime?.slice(0, 5) ?? "",
  }));
}

export function ItineraryForm({
  onSave,
  isSaving = false,
  initialData,
  mode = "create",
}: ItineraryFormProps) {
  const router = useRouter();

  const { scrollTo, cancelScroll } = useAutoScrollFocus({
    behavior: "smooth",
    block: "center",
  });

  const [title, setTitle] = useState(initialData?.title ?? "");
  const [description, setDescription] = useState(
    initialData?.description ?? "",
  );

  const [activities, setActivities] = useState<ActivityFormItem[]>(
    initialData
      ? mapInitialActivities(initialData)
      : [createActivity()],
  );

  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  useEffect(() => {
    if (!initialData) return;

    setTitle(initialData.title);
    setDescription(initialData.description ?? "");

    setActivities(
      initialData.activities.length > 0
        ? mapInitialActivities(initialData)
        : [createActivity()],
    );

    setHasUnsavedChanges(false);
  }, [initialData]);

  useEffect(() => {
    return () => {
      cancelScroll();
    };
  }, [cancelScroll]);

  function updateActivity(
    id: string,
    field: keyof Omit<ActivityFormItem, "id">,
    value: string,
  ) {
    setActivities((previous) =>
      previous.map((activity) =>
        activity.id === id
          ? { ...activity, [field]: value }
          : activity,
      ),
    );

    setHasUnsavedChanges(true);
  }

  function handleActivityChange(
    index: number,
    field: keyof ItineraryActivityInput,
    value: string,
  ) {
    const activity = activities[index];

    if (!activity) return;

    updateActivity(activity.id, field, value);
  }

  function addActivity() {
    const newActivity = createActivity();

    setActivities((previous) => [
      ...previous,
      newActivity,
    ]);

    setHasUnsavedChanges(true);

    scrollTo("activity", newActivity.id);
  }

  function removeActivity(index: number) {
    setActivities((previous) => {
      if (previous.length <= 1) return previous;

      return previous.filter(
        (_, activityIndex) => activityIndex !== index,
      );
    });

    setHasUnsavedChanges(true);
  }

  function handleSave() {
    if (isSaving) return;

    if (!title.trim()) {
      alert("Please enter an itinerary title.");
      return;
    }

    if (activities.length === 0) {
      alert("Please add at least one activity.");
      return;
    }

    const invalidActivityIndex = activities.findIndex(
      (activity) => !activity.title.trim(),
    );

    if (invalidActivityIndex !== -1) {
      alert(
        `Please enter a title for Activity ${invalidActivityIndex + 1}.`,
      );
      return;
    }

    for (const [index, activity] of activities.entries()) {
      if (
        activity.startTime &&
        activity.endTime &&
        activity.endTime <= activity.startTime
      ) {
        alert(
          `End time must be after start time for Activity ${index + 1}.`,
        );
        return;
      }
    }

    const payload: CreateItineraryPayload = {
      title: title.trim(),
      description: description.trim() || undefined,
      activities: activities.map(
        (activity): ItineraryActivityPayload => ({
          title: activity.title.trim(),
          description: activity.description.trim() || undefined,
          startTime: activity.startTime || undefined,
          endTime: activity.endTime || undefined,
        }),
      ),
    };

    onSave(payload);
  }

  function handleCancel() {
    cancelScroll();
    router.push("/masters/itinerary");
  }

  return (
    <div className="space-y-5">
      {/* Page Header */}
      <div>
        <p className="text-sm text-[#718096]">
          <span
            className="cursor-pointer hover:text-[#0879bd]"
            onClick={handleCancel}
          >
            Masters
          </span>
          {" › Itinerary › "}
          {mode === "edit" ? "Edit" : "Add"}
        </p>

        <h1 className="mt-1 text-2xl font-bold text-[#10243a] sm:text-[30px]">
          {mode === "edit"
            ? "Edit itinerary"
            : "Add itinerary"}
        </h1>

        <p className="mt-1 text-sm text-[#718096]">
          Create a reusable single-day itinerary with its activities.
        </p>
      </div>

      {/* Main two-column layout */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        {/* LEFT SIDE - Form */}
        <div className="min-w-0 space-y-5">
          {/* Basic Information */}
          <section className="space-y-4 rounded-[20px] bg-white p-4 shadow-sm sm:p-5">
            <div>
              <h2 className="font-semibold text-[#10243a]">
                Basic information
              </h2>

              <p className="mt-1 text-xs text-[#718096]">
                Enter the name and description of this day plan.
              </p>
            </div>

            <div>
              <label
                htmlFor="itinerary-title"
                className="mb-1.5 block text-sm font-medium text-[#263746]"
              >
                Itinerary title <span className="text-red-500">*</span>
              </label>

              <input
                id="itinerary-title"
                value={title}
                onChange={(event) => {
                  setTitle(event.target.value);
                  setHasUnsavedChanges(true);
                }}
                maxLength={200}
                placeholder="e.g. Phuket City Tour"
                className="h-12 w-full rounded-xl border border-[#d3dfeb] bg-[#f8fafc] px-3.5 font-medium text-[#172b42] outline-none transition focus:border-[#168dcc] focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="itinerary-description"
                className="mb-1.5 block text-sm font-medium text-[#263746]"
              >
                Description
              </label>

              <textarea
                id="itinerary-description"
                value={description}
                onChange={(event) => {
                  setDescription(event.target.value);
                  setHasUnsavedChanges(true);
                }}
                rows={3}
                placeholder="Describe this day itinerary..."
                className="w-full resize-y rounded-xl border border-[#d3dfeb] bg-[#f8fafc] px-3.5 py-3 text-sm text-[#172b42] outline-none transition focus:border-[#168dcc] focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </section>

          {/* Activities */}
          <ItineraryActivityFields
            activities={activities}
            onActivityChange={handleActivityChange}
            onAddActivity={addActivity}
            onRemoveActivity={removeActivity}
          />
        </div>

        {/* RIGHT SIDE - Sticky sidebar */}
        <aside className="hidden lg:sticky lg:top-5 lg:flex lg:flex-col lg:gap-4">
          {/* Summary */}
          <ItinerarySummary
            totalActivities={activities.length}
            hasUnsavedChanges={hasUnsavedChanges}
          />

          {/* Actions at the top */}
          <div className="rounded-[20px] border border-[#e2eaf1] bg-white p-3 shadow-sm">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleSave}
                disabled={isSaving}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#0879BD] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#055282] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Save size={14} />
                {isSaving
                  ? "Saving..."
                  : mode === "edit"
                    ? "Update"
                    : "Add Itinerary"}
              </button>

              <button
                type="button"
                onClick={handleCancel}
                disabled={isSaving}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#d3dfeb] bg-white px-5 py-3 text-xs font-semibold text-[#263746] transition hover:bg-slate-50 disabled:opacity-60"
              >
                <ArrowLeft size={14} />
                Cancel
              </button>
            </div>
          </div>
        </aside>

        {/* Mobile actions */}
        <div className="flex flex-col gap-4 lg:hidden">
          <ItinerarySummary
            totalActivities={activities.length}
            hasUnsavedChanges={hasUnsavedChanges}
          />

          <div className="flex flex-col gap-3 rounded-[20px] border border-[#e2eaf1] bg-white p-4 shadow-sm">
            <button
              type="button"
              onClick={handleSave}
              disabled={isSaving}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#ff851b] px-5 py-3 text-sm font-semibold text-white disabled:opacity-60"
            >
              <Save size={17} />

              {isSaving
                ? "Saving..."
                : mode === "edit"
                  ? "Update itinerary"
                  : "Add itinerary"}
            </button>

            <button
              type="button"
              onClick={handleCancel}
              disabled={isSaving}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#d3dfeb] bg-white px-5 py-3 text-sm font-medium text-[#263746] disabled:opacity-60"
            >
              <ArrowLeft size={17} />
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
