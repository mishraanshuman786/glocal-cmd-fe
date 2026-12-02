"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import type { FormEvent } from "react";

import { CustomSelect } from "@/components/ui/custom-select";

import type {
  CreateVehicleTypePayload,
  VehicleType,
  UpdateVehicleTypePayload,
} from "../types/vehicle-types.type";

interface VehicleTypeFormProps {
  editingVehicleType: VehicleType | null;
  isSubmitting: boolean;
  onSubmit: (
    payload: CreateVehicleTypePayload | UpdateVehicleTypePayload,
  ) => void;
  onCancelEdit: () => void;
}

const STATUS_OPTIONS = [
  { label: "Active", value: "ACTIVE" },
  { label: "Inactive", value: "INACTIVE" },
];

export function VehicleTypeForm({
  editingVehicleType,
  isSubmitting,
  onSubmit,
  onCancelEdit,
}: VehicleTypeFormProps) {
  const [name, setName] = useState("");
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (editingVehicleType) {
      setName(editingVehicleType.name);
      setIsActive(editingVehicleType.isActive);
    } else {
      resetForm();
    }
  }, [editingVehicleType]);

  function resetForm() {
    setName("");
    setIsActive(true);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) return;

    onSubmit({
      name: trimmedName,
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
            {editingVehicleType
              ? "Edit vehicle type"
              : "Add vehicle type"}
          </h3>

          {editingVehicleType && (
            <button
              type="button"
              onClick={handleCancel}
              disabled={isSubmitting}
              className="rounded-lg p-1.5 text-[#64748b] hover:bg-[#f1f5f9] disabled:opacity-50"
              aria-label="Cancel editing"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <p className="mb-4 text-sm text-[#718096]">
          Add and manage vehicle types available for your packages and
          quotations.
        </p>

        <div className="mb-4">
          <label className="mb-1.5 block text-sm font-medium text-[#64748b]">
            Vehicle Type Name <span className="text-red-500">*</span>
          </label>

          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Sedan, SUV, Tempo Traveller, Bus"
            maxLength={100}
            disabled={isSubmitting}
            required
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
            ariaLabel="Select vehicle type status"
          />
        </div>
      </div>

      <div className="flex gap-2 rounded-b-[20px] border-t border-[#e5eaf0] px-5 py-4">
        <button
          type="submit"
          disabled={!name.trim() || isSubmitting}
          className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#ff851b] px-5 text-sm font-semibold text-[#111827] transition hover:bg-[#f4770b] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting
            ? "Saving..."
            : editingVehicleType
              ? "Update"
              : "Save"}
        </button>

        {editingVehicleType && (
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