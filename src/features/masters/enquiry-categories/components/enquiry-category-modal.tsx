
"use client";

import { X } from "lucide-react";
import { EnquiryCategoryForm } from "./enquiry-category-form";

import type {
  EnquiryCategory,
  CreateEnquiryCategoryPayload,
  UpdateEnquiryCategoryPayload,
} from "../types/enquiry-categories.type";

interface EnquiryCategoryModalProps {
  isOpen: boolean;
  editingEnquiryCategory: EnquiryCategory | null;
  isSubmitting: boolean;
  onSubmit: (
    payload: CreateEnquiryCategoryPayload | UpdateEnquiryCategoryPayload,
  ) => void;
  onClose: () => void;
}

export function EnquiryCategoryModal({
  isOpen,
  editingEnquiryCategory,
  isSubmitting,
  onSubmit,
  onClose,
}: EnquiryCategoryModalProps) {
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

        <EnquiryCategoryForm
          editingEnquiryCategory={editingEnquiryCategory}
          isSubmitting={isSubmitting}
          onSubmit={onSubmit}
          onCancelEdit={onClose}
        />
      </div>
    </div>
  );
}
