
"use client";

import { useEffect, useState } from "react";
import { MapPin, Plus, Save, X } from "lucide-react";

import type {
  CreateDistrictPayload,
  DistrictState,
} from "../types/district.types";

interface CreateSingleDistrictModalProps {
  isOpen: boolean;
  isSubmitting: boolean;
  error?: string;
  states: DistrictState[];
  isLoadingStates?: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateDistrictPayload) => void;
}

export function CreateSingleDistrictModal({
  isOpen,
  isSubmitting,
  error,
  states,
  isLoadingStates = false,
  onClose,
  onSubmit,
}: CreateSingleDistrictModalProps) {
  const [stateId, setStateId] = useState("");
  const [districtName, setDistrictName] = useState("");
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setStateId("");
      setDistrictName("");
      setIsActive(true);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleClose = () => {
    if (isSubmitting) return;

    setStateId("");
    setDistrictName("");
    setIsActive(true);
    onClose();
  };

  const handleSubmit = () => {
    const trimmedName = districtName.trim();

    if (!stateId || !trimmedName || isSubmitting) return;

    onSubmit({
      stateId,
      name: trimmedName,
      isActive,
    });
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="flex w-full max-w-[550px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">

        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-[#e5eaf0] px-6 py-5">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-[#263746]">
            <Plus
              size={20}
              className="rounded-full bg-[#1685c7] p-0.5 text-white"
            />
            Add District
          </h2>

          <button
            type="button"
            onClick={handleClose}
            disabled={isSubmitting}
            aria-label="Close modal"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f1f5f9] text-[#64748b] transition hover:bg-[#e2e8f0] disabled:opacity-50"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-7 px-6 py-6">

          {/* State */}
          <div>
            <label className="mb-2 block text-sm font-medium text-[#263746]">
              State <span className="text-red-500">*</span>
            </label>

            <select
              value={stateId}
              onChange={(event) => setStateId(event.target.value)}
              disabled={isSubmitting || isLoadingStates}
              className="h-11 w-full cursor-pointer rounded-xl border border-[#dce5ef] bg-white px-3 text-sm text-[#263746] outline-none transition focus:border-[#1685c7] focus:ring-2 focus:ring-[#1685c7]/10 disabled:cursor-not-allowed disabled:bg-[#f8fafc]"
            >
              <option value="">
                {isLoadingStates ? "Loading states..." : "Select State"}
              </option>

              {states.map((state) => (
                <option key={state.id} value={state.id}>
                  {state.name}
                </option>
              ))}
            </select>
          </div>

          {/* District Name and Status */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-[#263746]">
                District Name <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                value={districtName}
                onChange={(event) =>
                  setDistrictName(event.target.value)
                }
                onKeyDown={handleKeyDown}
                placeholder="e.g. East Delhi"
                disabled={isSubmitting}
                className="h-11 w-full min-w-0 rounded-xl border border-[#dce5ef] px-3 text-sm text-[#263746] outline-none transition placeholder:text-[#94a3b8] focus:border-[#1685c7] focus:ring-2 focus:ring-[#1685c7]/10 disabled:bg-[#f8fafc]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#263746]">
                Status
              </label>

              <select
                value={isActive ? "ACTIVE" : "INACTIVE"}
                onChange={(event) =>
                  setIsActive(event.target.value === "ACTIVE")
                }
                disabled={isSubmitting}
                className="h-11 w-full cursor-pointer rounded-xl border border-[#dce5ef] bg-white px-3 text-sm text-[#263746] outline-none transition focus:border-[#1685c7] focus:ring-2 focus:ring-[#1685c7]/10 disabled:bg-[#f8fafc]"
              >
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
              </select>
            </div>
          </div>

          {/* Error */}
          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
              {error}
            </p>
          )}
        </div>

        {/* Footer */}
        <div className="flex shrink-0 justify-end gap-3 border-t border-[#e5eaf0] px-6 py-4">
          <button
            type="button"
            onClick={handleClose}
            disabled={isSubmitting}
            className="h-10 rounded-xl border border-[#dce5ef] px-5 text-sm font-medium text-[#64748b] transition hover:bg-[#f8fafc] disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={
              !stateId ||
              !districtName.trim() ||
              isSubmitting ||
              isLoadingStates
            }
            className="flex h-10 items-center gap-2 rounded-xl bg-[#1685c7] px-5 text-sm font-semibold text-white shadow-md transition hover:bg-[#0876b8] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Save size={16} />
            {isSubmitting ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}
