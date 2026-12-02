"use client";

import { X } from "lucide-react";

import { VehicleTypeForm } from "./vehicle-type-form";

import type {
  CreateVehicleTypePayload,
  UpdateVehicleTypePayload,
  VehicleType,
} from "../types/vehicle-types.type";

interface VehicleTypeModalProps {
  isOpen: boolean;
  editingVehicleType: VehicleType | null;
  isSubmitting: boolean;
  onSubmit: (
    payload: CreateVehicleTypePayload | UpdateVehicleTypePayload,
  ) => void;
  onClose: () => void;
}

export function VehicleTypeModal({
  isOpen,
  editingVehicleType,
  isSubmitting,
  onSubmit,
  onClose,
}: VehicleTypeModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isSubmitting) {
          onClose();
        }
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-[440px] overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          disabled={isSubmitting}
          aria-label="Close modal"
          className="absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-lg bg-[#f1f5f9] text-[#64748b] transition hover:bg-[#e2e8f0] disabled:opacity-50"
        >
          <X size={18} />
        </button>

        <VehicleTypeForm
          editingVehicleType={editingVehicleType}
          isSubmitting={isSubmitting}
          onSubmit={onSubmit}
          onCancelEdit={onClose}
        />
      </div>
    </div>
  );
}