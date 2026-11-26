"use client";

import { useEffect, useState } from "react";
import { List, MapPin, Plus, Save, X } from "lucide-react";

import type { CreateDistrictsBulkPayload } from "../types/district.types";

interface CreateDistrictModalProps {
  isOpen: boolean;
  isSubmitting: boolean;
  error?: string;
  fixedStateId: string;
  stateName: string;
  existingDistricts: string[];
  onClose: () => void;
  onSubmit: (payload: CreateDistrictsBulkPayload) => void;
}

export function CreateDistrictModal({
  isOpen,
  isSubmitting,
  error,
  fixedStateId,
  stateName,
  existingDistricts,
  onClose,
  onSubmit,
}: CreateDistrictModalProps) {
  const [districtName, setDistrictName] = useState("");
  const [pendingDistricts, setPendingDistricts] = useState<string[]>([]);

  useEffect(() => {
    if (isOpen) {
      setDistrictName("");
      setPendingDistricts([]);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleAddDistrict = () => {
    const trimmedName = districtName.trim();

    if (!trimmedName || isSubmitting) return;

    const alreadyExists = [...existingDistricts, ...pendingDistricts].some(
      (district) => district.toLowerCase() === trimmedName.toLowerCase(),
    );

    if (alreadyExists) return;

    setPendingDistricts((previous) => [...previous, trimmedName]);
    setDistrictName("");
  };

  const handleRemoveDistrict = (index: number) => {
    if (isSubmitting) return;

    setPendingDistricts((previous) =>
      previous.filter((_, currentIndex) => currentIndex !== index),
    );
  };

  const handleSave = () => {
    if (!fixedStateId || pendingDistricts.length === 0) return;

    onSubmit({
      stateId: fixedStateId,
      districts: pendingDistricts.map((name) => ({
        name,
        isActive: true,
      })),
    });
  };

  const handleClose = () => {
    if (isSubmitting) return;

    setDistrictName("");
    setPendingDistricts([]);
    onClose();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleAddDistrict();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="flex  max-h-[90vh] w-full max-w-[550px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-[#e5eaf0] px-6 py-5">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-[#263746]">
            <MapPin size={20} className="shrink-0 text-[#1685c7]" />
            Add District to <span className="text-[#1685c7]">{stateName}</span>
          </h2>

          <button
            type="button"
            onClick={handleClose}
            disabled={isSubmitting}
            aria-label="Close modal"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f1f5f9] text-[#64748b] transition hover:bg-[#e2e8f0] disabled:opacity-50"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-6 py-5">
          {/* Existing Districts */}
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-[#64748b]">
              <List size={16} />
              EXISTING DISTRICTS ({existingDistricts.length})
            </div>

            <div className="h-[140px] overflow-y-auto rounded-xl border border-[#dce5ef] bg-[#f8fafc] p-2.5">
              {existingDistricts.length === 0 ? (
                <div className="flex h-full items-center justify-center">
                  <p className="text-sm text-[#94a3b8]">
                    No existing districts
                  </p>
                </div>
              ) : (
                <div className="flex flex-wrap content-start gap-1.5">
                  {existingDistricts.map((district, index) => (
                    <span
                      key={`${district}-${index}`}
                      className="inline-flex w-fit max-w-full items-center rounded-lg border border-[#e2e8f0] bg-white px-3 py-1.5 text-xs font-medium text-[#475569]"
                    >
                      {district}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* District Input */}
          <div>
            <label className="mb-2 block text-sm font-medium text-[#263746]">
              District Name <span className="text-red-500">*</span>
            </label>

            <div className="flex gap-2">
              <input
                type="text"
                value={districtName}
                onChange={(event) => setDistrictName(event.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="e.g. South Delhi"
                disabled={isSubmitting}
                className="h-11 min-w-0 flex-1 rounded-xl border border-[#dce5ef] px-4 text-sm text-[#263746] outline-none transition placeholder:text-[#94a3b8] focus:border-[#1685c7] focus:ring-2 focus:ring-[#1685c7]/10 disabled:bg-[#f8fafc]"
              />

              <button
                type="button"
                onClick={handleAddDistrict}
                disabled={!districtName.trim() || isSubmitting}
                className="flex h-11 shrink-0 items-center gap-2 rounded-xl bg-[#1685c7] px-5 text-sm font-semibold text-white shadow-md transition hover:bg-[#0876b8] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Plus size={17} />
                Add
              </button>
            </div>
          </div>

          {/* Newly Added Districts */}
          {pendingDistricts.length > 0 && (
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium text-[#263746]">
                  New Districts
                </span>

                <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-[#1685c7]">
                  {pendingDistricts.length} added
                </span>
              </div>

              <div className="h-[80px] overflow-y-auto rounded-xl border border-[#dce5ef] bg-[#f8fafc] p-2.5">
                <div className="flex flex-wrap content-start gap-2">
                  {pendingDistricts.map((district, index) => (
                    <div
                      key={`${district}-${index}`}
                      className="inline-flex w-fit max-w-full items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5"
                    >
                      <span className="max-w-[180px] truncate text-xs font-medium text-[#1685c7]">
                        {district}
                      </span>

                      <button
                        type="button"
                        onClick={() => handleRemoveDistrict(index)}
                        disabled={isSubmitting}
                        aria-label={`Remove ${district}`}
                        className="shrink-0 text-red-500 transition hover:text-red-700 disabled:opacity-50"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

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
            onClick={handleSave}
            disabled={
              pendingDistricts.length === 0 || !fixedStateId || isSubmitting
            }
            className="flex h-10 items-center gap-2 rounded-xl bg-[#1685c7] px-5 text-sm font-semibold text-white shadow-md transition hover:bg-[#0876b8] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Save size={16} />

            {isSubmitting ? "Saving..." : "Save Districts"}
          </button>
        </div>
      </div>
    </div>
  );
}
