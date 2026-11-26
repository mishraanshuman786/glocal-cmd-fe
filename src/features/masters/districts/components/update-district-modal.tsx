
"use client";

import { useEffect, useState } from "react";
import { CustomSelect } from "@/components/ui/custom-select";

import type {
  District,
  DistrictState,
  UpdateDistrictPayload,
} from "../types/district.types";

interface UpdateDistrictModalProps {
  isOpen: boolean;
  isSubmitting: boolean;
  error?: string;
  district: District | null;
  states: DistrictState[];
  onClose: () => void;
  onSubmit: (
    id: string,
    payload: UpdateDistrictPayload,
  ) => void;
}

export function UpdateDistrictModal({
  isOpen,
  isSubmitting,
  error,
  district,
  states,
  onClose,
  onSubmit,
}: UpdateDistrictModalProps) {
  const [name, setName] = useState("");
  const [stateId, setStateId] = useState("");
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (isOpen && district) {
      setName(district.name);
      setStateId(district.stateId);
      setIsActive(district.isActive);
    }
  }, [isOpen, district]);

  if (!isOpen || !district) return null;

  // Store the ID after the null check.
  const districtId = district.id;

  const stateOptions = states.map((state) => ({
    label: state.name,
    value: state.id,
  }));

  function handleSubmit() {
    const trimmedName = name.trim();

    if (!trimmedName || !stateId || isSubmitting) return;

    onSubmit(districtId, {
      name: trimmedName,
      stateId,
      isActive,
    });
  }

  function handleClose() {
    if (isSubmitting) return;
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <h2 className="text-xl font-bold text-[#10243a]">
          Update district
        </h2>

        <p className="mt-1 text-sm text-[#718096]">
          Update district details and status.
        </p>

        <div className="mt-5 space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-[#263746]">
              State
            </label>

            <CustomSelect
              options={stateOptions}
              value={stateId}
              onChange={setStateId}
              ariaLabel="Select state"
              placeholder="Select state"
            />
          </div>

          <div>
            <label
              htmlFor="update-district-name"
              className="mb-2 block text-sm font-medium text-[#263746]"
            >
              District name
            </label>

            <input
              id="update-district-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={100}
              placeholder="Enter district name"
              className="h-11 w-full rounded-xl border border-[#d3dfeb] px-3 text-[#263746] outline-none placeholder:text-[#8b929b] focus:border-[#168dcc]"
            />
          </div>

          <div className="flex items-center justify-between">
            <label
              htmlFor="update-district-active"
              className="text-sm font-medium text-[#263746]"
            >
              Active
            </label>

            <input
              id="update-district-active"
              type="checkbox"
              checked={isActive}
              onChange={(event) => setIsActive(event.target.checked)}
              className="h-4 w-4 accent-green-600"
            />
          </div>
        </div>

        {error && (
          <p className="mt-3 text-sm text-red-500">{error}</p>
        )}

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={handleClose}
            className="rounded-xl border border-[#d3dfeb] px-5 py-2.5 text-sm font-medium text-[#526273] hover:bg-slate-50 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={!name.trim() || !stateId || isSubmitting}
            onClick={handleSubmit}
            className="rounded-xl bg-[#ff851b] px-5 py-2.5 text-sm font-semibold text-[#111827] hover:bg-[#f4770b] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? "Updating..." : "Update district"}
          </button>
        </div>
      </div>
    </div>
  );
}
