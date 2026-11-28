
"use client";

import { X } from "lucide-react";

import { EnquiryTypeForm } from "./enquiry-type-form";

import type {
  EnquiryType,
  CreateEnquiryTypePayload,
  UpdateEnquiryTypePayload,
} from "../types/enquiry-types.type";

interface EnquiryTypeModalProps {
  isOpen: boolean;
  editingEnquiryType: EnquiryType | null;
  isSubmitting: boolean;
  onSubmit: (
    payload: CreateEnquiryTypePayload | UpdateEnquiryTypePayload,
  ) => void;
  onClose: () => void;
}

export function EnquiryTypeModal({
  isOpen,
  editingEnquiryType,
  isSubmitting,
  onSubmit,
  onClose,
}: EnquiryTypeModalProps) {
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

        <EnquiryTypeForm
          editingEnquiryType={editingEnquiryType}
          isSubmitting={isSubmitting}
          onSubmit={onSubmit}
          onCancelEdit={onClose}
        />
      </div>
    </div>
  );
}
