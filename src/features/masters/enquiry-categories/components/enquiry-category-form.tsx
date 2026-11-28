
"use client";

import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import type { FormEvent } from "react";

import { CustomSelect } from "@/components/ui/custom-select";

import type {
  CreateEnquiryCategoryPayload,
  EnquiryCategory,
  UpdateEnquiryCategoryPayload,
} from "../types/enquiry-categories.type";

interface EnquiryCategoryFormProps {
  editingEnquiryCategory: EnquiryCategory | null;
  isSubmitting: boolean;
  onSubmit: (
    payload: CreateEnquiryCategoryPayload | UpdateEnquiryCategoryPayload,
  ) => void;
  onCancelEdit: () => void;
}

const PRESET_COLORS = [
  "#0D78B8",
  "#3B82F6",
  "#8B5CF6",
  "#EC4899",
  "#EF4444",
  "#F59E0B",
  "#10B981",
  "#14B8A6",
  "#06B6D4",
  "#64748B",
];

const STATUS_OPTIONS = [
  { label: "Active", value: "ACTIVE" },
  { label: "Inactive", value: "INACTIVE" },
];

export function EnquiryCategoryForm({
  editingEnquiryCategory,
  isSubmitting,
  onSubmit,
  onCancelEdit,
}: EnquiryCategoryFormProps) {
  const [name, setName] = useState("");
  const [color, setColor] = useState(PRESET_COLORS[0]);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (editingEnquiryCategory) {
      setName(editingEnquiryCategory.name);
      setColor(editingEnquiryCategory.color);
      setIsActive(editingEnquiryCategory.isActive);
    } else {
      resetForm();
    }
  }, [editingEnquiryCategory]);

  function resetForm() {
    setName("");
    setColor(PRESET_COLORS[0]);
    setIsActive(true);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName || !/^#[0-9A-Fa-f]{6}$/.test(color)) {
      return;
    }

    onSubmit({
      name: trimmedName,
      color,
      isActive,
    });
  }

  function handleCancel() {
    resetForm();
    onCancelEdit();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="overflow-visible rounded-[20px] border border-[#e5eaf0] border-t-4 border-t-[#ff851b] bg-white shadow-sm"
    >
      <div className="px-5 pb-5 pt-4">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-[#142b40]">
            {editingEnquiryCategory
              ? "Edit enquiry category"
              : "Add enquiry category"}
          </h3>

          {editingEnquiryCategory && (
            <button
              type="button"
              onClick={handleCancel}
              disabled={isSubmitting}
              className="rounded-lg p-1.5 text-[#64748b] hover:bg-[#f1f5f9]"
              aria-label="Cancel editing"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <p className="mb-4 text-sm text-[#718096]">
          Set a category name and colour to identify enquiries easily.
        </p>

        <div className="mb-4">
          <label className="mb-1.5 block text-sm font-medium text-[#64748b]">
            Category Name <span className="text-red-500">*</span>
          </label>

          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Warm, Cold, Hot"
            maxLength={100}
            disabled={isSubmitting}
            className="h-11 w-full rounded-xl border border-[#d3dfeb] bg-[#f8fafc] px-3.5 text-sm text-[#263746] outline-none focus:border-[#1685c7] focus:ring-2 focus:ring-[#1685c7]/10 disabled:opacity-60"
          />
        </div>

        
          <div className="mb-4">
            <label className="mb-1.5 block text-sm font-medium text-[#64748b]">
              Status
            </label>

            <CustomSelect
              options={STATUS_OPTIONS}
              value={isActive ? "ACTIVE" : "INACTIVE"}
              onChange={(value) => setIsActive(value === "ACTIVE")}
              placeholder="Select status"
              disabled={isSubmitting}
              ariaLabel="Select enquiry category status"
            />
          </div>
        

        <div className="mb-4">
          <label className="mb-2 block text-sm font-medium text-[#64748b]">
            Select Color <span className="text-red-500">*</span>
          </label>

          <div className="flex flex-wrap gap-2.5">
            {PRESET_COLORS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setColor(preset)}
                disabled={isSubmitting}
                aria-label={`Select color ${preset}`}
                aria-pressed={color.toLowerCase() === preset.toLowerCase()}
                className={`flex h-8 w-8 items-center justify-center rounded-full transition ${
                  color.toLowerCase() === preset.toLowerCase()
                    ? "ring-2 ring-[#142b40] ring-offset-2"
                    : "hover:scale-110"
                }`}
                style={{ backgroundColor: preset }}
              >
                {color.toLowerCase() === preset.toLowerCase() && (
                  <Check size={15} className="text-white" />
                )}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[#64748b]">
            Custom colour
          </label>

          <div className="flex items-center gap-3">
            <input
              type="color"
              value={
                /^#[0-9A-Fa-f]{6}$/.test(color)
                  ? color
                  : PRESET_COLORS[0]
              }
              onChange={(event) => setColor(event.target.value)}
              disabled={isSubmitting}
              className="h-11 w-12 cursor-pointer rounded-lg border border-[#d3dfeb] bg-white p-1 disabled:opacity-60"
              aria-label="Choose custom colour"
            />

            <div
              className="h-8 w-8 rounded-full border border-black/5"
              style={{
                backgroundColor: /^#[0-9A-Fa-f]{6}$/.test(color)
                  ? color
                  : "transparent",
              }}
            />

            <input
              type="text"
              value={color.toUpperCase()}
              onChange={(event) => {
                const value = event.target.value;

                if (/^#[0-9A-Fa-f]{0,6}$/.test(value)) {
                  setColor(value);
                }
              }}
              maxLength={7}
              disabled={isSubmitting}
              className="h-10 w-28 rounded-lg border border-[#d3dfeb] px-2.5 text-sm uppercase text-[#263746] outline-none focus:border-[#1685c7] disabled:opacity-60"
            />
          </div>

          {!/^#[0-9A-Fa-f]{6}$/.test(color) && (
            <p className="mt-1 text-xs text-red-500">
              Enter a valid six-digit hex colour.
            </p>
          )}
        </div>
      </div>

      <div className="flex gap-2 rounded-b-[20px] border-t border-[#e5eaf0] px-5 py-4">
        <button
          type="submit"
          disabled={
            !name.trim() ||
            !/^#[0-9A-Fa-f]{6}$/.test(color) ||
            isSubmitting
          }
          className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#ff851b] px-5 text-sm font-semibold text-[#111827] transition hover:bg-[#f4770b] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting
            ? "Saving..."
            : editingEnquiryCategory
              ? "Update"
              : "Save"}
        </button>

        {editingEnquiryCategory && (
          <button
            type="button"
            onClick={handleCancel}
            disabled={isSubmitting}
            className="h-11 rounded-xl border border-[#d3dfeb] px-5 text-sm font-medium text-[#64748b] hover:bg-[#f8fafc] disabled:opacity-50"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
