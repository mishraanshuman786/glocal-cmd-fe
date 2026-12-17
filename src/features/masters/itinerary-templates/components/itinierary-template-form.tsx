
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save } from "lucide-react";

import { useItineraries } from "@/features/masters/itinerary/hooks/use-itineraries";

import { ItineraryTemplateDayFields } from "./itinierary-template-day-fields";

import type {
  CreateItineraryTemplatePayload,
  ItineraryTemplateDetails,
} from "../types/itinerary-template.types";

interface TemplateDayFormItem {
  id: string;
  itineraryId: string;
}

interface Props {
  onSave: (payload: CreateItineraryTemplatePayload) => void;
  isSaving?: boolean;
  initialData?: ItineraryTemplateDetails;
  mode?: "create" | "edit";
}

function createDay(): TemplateDayFormItem {
  return {
    id: crypto.randomUUID(),
    itineraryId: "",
  };
}

export function ItineraryTemplateForm({
  onSave,
  isSaving = false,
  initialData,
  mode = "create",
}: Props) {
  const router = useRouter();

  const [title, setTitle] = useState(initialData?.title ?? "");
  const [description, setDescription] = useState(
    initialData?.description ?? "",
  );

  const [days, setDays] = useState<TemplateDayFormItem[]>(() =>
    initialData?.days?.length
      ? initialData.days.map((day) => ({
          id: day.id,
          itineraryId: day.itineraryId,
        }))
      : [createDay()],
  );

  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const { data, isLoading, isError } = useItineraries({
    page: 1,
    limit: 100,
    status: "ACTIVE",
  });

  const itineraries = data?.data ?? [];

  useEffect(() => {
    if (!initialData) return;

    setTitle(initialData.title);
    setDescription(initialData.description ?? "");

    setDays(
      initialData.days.map((day) => ({
        id: day.id,
        itineraryId: day.itineraryId,
      })),
    );

    setHasUnsavedChanges(false);
  }, [initialData]);

  function addDay() {
    setDays((previous) => [...previous, createDay()]);
    setHasUnsavedChanges(true);
  }

  function removeDay(index: number) {
    setDays((previous) => {
      if (previous.length <= 1) return previous;

      return previous.filter((_, i) => i !== index);
    });

    setHasUnsavedChanges(true);
  }

  function updateDay(index: number, itineraryId: string) {
    setDays((previous) =>
      previous.map((day, i) =>
        i === index ? { ...day, itineraryId } : day,
      ),
    );

    setHasUnsavedChanges(true);
  }

  function moveDay(index: number, direction: "up" | "down") {
    setDays((previous) => {
      const next = [...previous];
      const targetIndex =
        direction === "up" ? index - 1 : index + 1;

      if (targetIndex < 0 || targetIndex >= next.length) {
        return previous;
      }

      [next[index], next[targetIndex]] = [
        next[targetIndex],
        next[index],
      ];

      return next;
    });

    setHasUnsavedChanges(true);
  }

  function handleSave() {
    if (isSaving) return;

    if (!title.trim()) {
      alert("Please enter a template title.");
      return;
    }

    if (days.length === 0) {
      alert("Please add at least one day.");
      return;
    }

    const emptyDayIndex = days.findIndex(
      (day) => !day.itineraryId,
    );

    if (emptyDayIndex !== -1) {
      alert(`Please select an itinerary for Day ${emptyDayIndex + 1}.`);
      return;
    }

    onSave({
      title: title.trim(),
      description: description.trim() || undefined,
      days: days.map((day) => ({
        itineraryId: day.itineraryId,
      })),
    });
  }

  function handleCancel() {
    router.push("/masters/itinerary-templates");
  }

  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm text-[#718096]">
          <span
            className="cursor-pointer hover:text-[#0879bd]"
            onClick={handleCancel}
          >
            Masters
          </span>
          {" › Itinerary Templates › "}
          {mode === "edit" ? "Edit" : "Add"}
        </p>

        <h1 className="mt-1 text-2xl font-bold text-[#10243a] sm:text-[30px]">
          {mode === "edit"
            ? "Edit itinerary template"
            : "Create itinerary template"}
        </h1>

        <p className="mt-1 text-sm text-[#718096]">
          Create a reusable multi-day travel plan using your existing day itineraries.
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-5">
          <section className="space-y-4 rounded-[20px] bg-white p-4 shadow-sm sm:p-5">
            <div>
              <h2 className="font-semibold text-[#10243a]">
                Basic information
              </h2>
              <p className="mt-1 text-xs text-[#718096]">
                Enter the name and description of your multi-day plan.
              </p>
            </div>

            <div>
              <label
                htmlFor="template-title"
                className="mb-1.5 block text-sm font-medium text-[#263746]"
              >
                Template title <span className="text-red-500">*</span>
              </label>

              <input
                id="template-title"
                value={title}
                onChange={(event) => {
                  setTitle(event.target.value);
                  setHasUnsavedChanges(true);
                }}
                maxLength={200}
                placeholder="e.g. 5 Days Thailand Highlights"
                className="h-12 w-full rounded-xl border border-[#d3dfeb] bg-[#f8fafc] px-3.5 font-medium text-[#172b42] outline-none transition focus:border-[#168dcc] focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="template-description"
                className="mb-1.5 block text-sm font-medium text-[#263746]"
              >
                Description
              </label>

              <textarea
                id="template-description"
                value={description}
                onChange={(event) => {
                  setDescription(event.target.value);
                  setHasUnsavedChanges(true);
                }}
                rows={3}
                placeholder="Describe this travel package itinerary..."
                className="w-full resize-y rounded-xl border border-[#d3dfeb] bg-[#f8fafc] px-3.5 py-3 text-sm text-[#172b42] outline-none transition focus:border-[#168dcc] focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </section>

          {isLoading ? (
            <div className="rounded-xl bg-white p-6 text-center text-sm text-[#718096]">
              Loading active day itineraries...
            </div>
          ) : isError ? (
            <div className="rounded-xl bg-white p-6 text-center text-sm text-red-500">
              Unable to load day itineraries. Please refresh and try again.
            </div>
          ) : itineraries.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#d3dfeb] bg-white p-6 text-center">
              <p className="font-semibold text-[#26394f]">
                No active day itineraries found
              </p>
              <p className="mt-1 text-sm text-[#718096]">
                Create an active single-day itinerary before creating a template.
              </p>
              <button
                type="button"
                onClick={() => router.push("/masters/itinerary/new")}
                className="mt-4 rounded-lg bg-[#0879bd] px-4 py-2 text-sm font-semibold text-white"
              >
                Create day itinerary
              </button>
            </div>
          ) : (
            <ItineraryTemplateDayFields
              days={days}
              itineraries={itineraries}
              onAdd={addDay}
              onRemove={removeDay}
              onChange={updateDay}
              onMove={moveDay}
            />
          )}
        </div>

        <aside className="space-y-4 lg:sticky lg:top-5">
          <section className="rounded-[20px] bg-gradient-to-br from-[#075b98] to-[#168fc9] p-5 text-white shadow-sm">
            <p className="text-sm">Template summary</p>

            <h2 className="mt-1 text-2xl font-bold">
              {days.length} {days.length === 1 ? "Day" : "Days"}
            </h2>

            <p className="mt-1 text-sm text-blue-100">
              {days.filter((day) => day.itineraryId).length} days configured
            </p>
          </section>

          <section className="rounded-[20px] bg-white p-4 shadow-sm">
            <p className="text-sm font-semibold text-[#172b42]">
              Template guidelines
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-5 text-[#718096]">
              <li>Each day uses an existing single-day itinerary.</li>
              <li>Use the arrows to change the day sequence.</li>
              <li>You can reuse the same itinerary on multiple days.</li>
              <li>Only active day itineraries are available for selection.</li>
            </ul>

            <p className="mt-3 text-xs text-[#718096]">
              {hasUnsavedChanges
                ? "You have unsaved changes."
                : "No changes yet."}
            </p>
          </section>

          <div className="flex gap-2 rounded-[20px] border border-[#e2eaf1] bg-white p-3 shadow-sm">
            <button
              type="button"
              onClick={handleSave}
              disabled={isSaving || isLoading || itineraries.length === 0}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#0879bd] px-3 py-3 text-sm font-semibold text-white transition hover:bg-[#055282] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Save size={16} />
              {isSaving
                ? "Saving..."
                : mode === "edit"
                  ? "Update"
                  : "Create"}
            </button>

            <button
              type="button"
              onClick={handleCancel}
              disabled={isSaving}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#d3dfeb] px-3 py-3 text-sm font-semibold text-[#263746] hover:bg-slate-50 disabled:opacity-50"
            >
              <ArrowLeft size={16} />
              Cancel
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
