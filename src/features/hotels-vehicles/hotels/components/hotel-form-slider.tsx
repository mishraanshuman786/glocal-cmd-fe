
"use client";

import { useEffect, useState } from "react";

import { CustomSelect } from "@/components/ui/custom-select";

import {
  X,
  Hotel as HotelIcon,
  Loader2,
  Save,
} from "lucide-react";

import { useCountries, usePlaces } from "@/features/leads/hooks/use-locations";

import type {
  CreateHotelPayload,
  Hotel,
} from "../types/hotel.types";

interface HotelFormSliderProps {
  isOpen: boolean;
  hotel: Hotel | null;
  isSubmitting: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateHotelPayload) => void;
}

interface HotelFormData {
  hotelName: string;
  address: string;
  countryId: string;
  placeId: string;
  pincode: string;
  isActive: boolean;
  contactPerson: string;
  phone: string;
  email: string;
  website: string;
  notes: string;
}

const emptyForm: HotelFormData = {
  hotelName: "",
  address: "",
  countryId: "",
  placeId: "",
  pincode: "",
  isActive: true,
  contactPerson: "",
  phone: "",
  email: "",
  website: "",
  notes: "",
};

const inputClass =
  "w-full rounded-xl border border-[#d3dfeb] bg-white px-3.5 py-3 text-sm text-[#142b40] outline-none transition placeholder:text-slate-400 focus:border-[#0879bd] focus:ring-2 focus:ring-[#0879bd]/10";

const labelClass =
  "mb-1.5 block text-sm font-medium text-[#263746]";

export function HotelFormSlider({
  isOpen,
  hotel,
  isSubmitting,
  onClose,
  onSubmit,
}: HotelFormSliderProps) {
  const [form, setForm] = useState<HotelFormData>(emptyForm);
  const [isMounted, setIsMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const {
    data: countries = [],
    isLoading: isLoadingCountries,
    isError: isCountriesError,
    refetch: refetchCountries,
  } = useCountries();

  const {
    data: places = [],
    isLoading: isLoadingPlaces,
    isError: isPlacesError,
    refetch: refetchPlaces,
  } = usePlaces(form.countryId);

  useEffect(() => {
    if (isOpen) {
      setIsMounted(true);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsVisible(true);
        });
      });
    } else {
      setIsVisible(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen || !isMounted) return;

    const timer = window.setTimeout(() => {
      setIsMounted(false);
    }, 300);

    return () => window.clearTimeout(timer);
  }, [isOpen, isMounted]);

  useEffect(() => {
    if (!isOpen) return;

    if (hotel) {
      setForm({
        hotelName: hotel.hotelName || "",
        address: hotel.address || "",
        countryId: hotel.countryId || "",
        placeId: hotel.placeId || "",
        pincode: hotel.pincode || "",
        isActive: hotel.isActive,
        contactPerson: hotel.contactPerson || "",
        phone: hotel.phone || "",
        email: hotel.email || "",
        website: hotel.website || "",
        notes: hotel.notes || "",
      });
    } else {
      setForm({ ...emptyForm });
    }
  }, [isOpen, hotel]);

  const handleChange = (
    field: keyof HotelFormData,
    value: string | boolean,
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleCountryChange = (countryId: string) => {
    setForm((previous) => ({
      ...previous,
      countryId,
      placeId: "",
    }));
  };

  if (!isMounted) return null;

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!form.countryId) {
      return;
    }

    if (!form.placeId) {
      return;
    }

    const payload: CreateHotelPayload = {
      hotelName: form.hotelName.trim(),
      address: form.address.trim(),
      placeId: form.placeId,
      ...(form.pincode.trim() && {
        pincode: form.pincode.trim(),
      }),
      isActive: form.isActive,
      ...(form.contactPerson.trim() && {
        contactPerson: form.contactPerson.trim(),
      }),
      ...(form.phone.trim() && {
        phone: form.phone.trim(),
      }),
      ...(form.email.trim() && {
        email: form.email.trim(),
      }),
      ...(form.website.trim() && {
        website: form.website.trim(),
      }),
      ...(form.notes.trim() && {
        notes: form.notes.trim(),
      }),
    };

    onSubmit(payload);
  };

  const countryOptions = countries.map((country) => ({
    label: country.name,
    value: country.id,
  }));

  const placeOptions = places.map((place) => ({
    label: `${place.name} (${place.type})`,
    value: place.id,
  }));

  return (
    <div
      className={`fixed inset-0 z-50 flex justify-end transition-colors duration-300 ${
        isVisible ? "bg-slate-900/40" : "bg-slate-900/0"
      }`}
      onMouseDown={(event) => {
        if (
          event.target === event.currentTarget &&
          !isSubmitting
        ) {
          onClose();
        }
      }}
    >
      <div
        className={`flex h-full w-full max-w-[620px] transform flex-col bg-white shadow-2xl transition-transform duration-300 ease-in-out ${
          isVisible ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#e5edf4] px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f4fb] text-[#0879bd]">
              <HotelIcon size={21} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#10243a]">
                {hotel ? "Update Hotel" : "Add Hotel"}
              </h2>

              <p className="mt-0.5 text-xs text-[#718096]">
                {hotel
                  ? "Update the hotel information below."
                  : "Add a new hotel to your hotel directory."}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 disabled:opacity-50"
          >
            <X size={21} />
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="flex min-h-0 flex-1 flex-col"
        >
          <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
            {/* Basic Information */}
            <div>
              <h3 className="mb-4 text-sm font-semibold text-[#10243a]">
                Basic Information
              </h3>

              <div className="space-y-4">
                <div>
                  <label className={labelClass}>
                    Hotel Name <span className="text-red-500">*</span>
                  </label>

                  <input
                    required
                    maxLength={200}
                    value={form.hotelName}
                    onChange={(e) =>
                      handleChange("hotelName", e.target.value)
                    }
                    placeholder="Enter hotel name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Address <span className="text-red-500">*</span>
                  </label>

                  <textarea
                    required
                    rows={3}
                    value={form.address}
                    onChange={(e) =>
                      handleChange("address", e.target.value)
                    }
                    placeholder="Enter complete hotel address"
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {/* Country */}
                <div>
                  <label className={labelClass}>
                    Country <span className="text-red-500">*</span>
                  </label>

                  <CustomSelect
                    options={countryOptions}
                    value={form.countryId}
                    onChange={handleCountryChange}
                    placeholder={
                      isLoadingCountries
                        ? "Loading countries..."
                        : "Select country"
                    }
                    ariaLabel="Select hotel country"
                    disabled={
                      isSubmitting ||
                      isLoadingCountries ||
                      isCountriesError
                    }
                    className="[&_button]:rounded-xl [&_button]:shadow-none"
                  />

                  {isCountriesError && (
                    <button
                      type="button"
                      onClick={() => refetchCountries()}
                      className="mt-1.5 text-xs text-red-500 hover:underline"
                    >
                      Unable to load countries. Retry
                    </button>
                  )}

                  {!isLoadingCountries &&
                    !isCountriesError &&
                    countries.length === 0 && (
                      <p className="mt-1.5 text-xs text-red-500">
                        No active countries found.
                      </p>
                    )}
                </div>

                {/* Place */}
                <div>
                  <label className={labelClass}>
                    Place <span className="text-red-500">*</span>
                  </label>

                  <CustomSelect
                    options={placeOptions}
                    value={form.placeId}
                    onChange={(value) =>
                      handleChange("placeId", value)
                    }
                    placeholder={
                      !form.countryId
                        ? "Select country first"
                        : isLoadingPlaces
                          ? "Loading places..."
                          : "Select place"
                    }
                    ariaLabel="Select hotel place"
                    disabled={
                      isSubmitting ||
                      !form.countryId ||
                      isLoadingPlaces ||
                      isPlacesError ||
                      places.length === 0
                    }
                    className="[&_button]:rounded-xl [&_button]:shadow-none"
                  />

                  {isPlacesError && (
                    <button
                      type="button"
                      onClick={() => refetchPlaces()}
                      className="mt-1.5 text-xs text-red-500 hover:underline"
                    >
                      Unable to load places. Retry
                    </button>
                  )}

                  {form.countryId &&
                    !isLoadingPlaces &&
                    !isPlacesError &&
                    places.length === 0 && (
                      <p className="mt-1.5 text-xs text-amber-600">
                        No active places found for this country.
                      </p>
                    )}
                </div>

                <div>
                  <label className={labelClass}>Pincode</label>

                  <input
                    maxLength={10}
                    value={form.pincode}
                    onChange={(e) =>
                      handleChange("pincode", e.target.value)
                    }
                    placeholder="Enter pincode"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="border-t border-[#e5edf4] pt-5">
              <h3 className="mb-4 text-sm font-semibold text-[#10243a]">
                Contact Information
              </h3>

              <div className="space-y-4">
                <div>
                  <label className={labelClass}>
                    Contact Person
                  </label>

                  <input
                    maxLength={150}
                    value={form.contactPerson}
                    onChange={(e) =>
                      handleChange("contactPerson", e.target.value)
                    }
                    placeholder="Enter contact person name"
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Phone</label>

                    <input
                      maxLength={20}
                      value={form.phone}
                      onChange={(e) =>
                        handleChange("phone", e.target.value)
                      }
                      placeholder="Enter phone number"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Email</label>

                    <input
                      type="email"
                      maxLength={150}
                      value={form.email}
                      onChange={(e) =>
                        handleChange("email", e.target.value)
                      }
                      placeholder="Enter email address"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Website</label>

                  <input
                    type="text"
                    maxLength={255}
                    value={form.website}
                    onChange={(e) =>
                      handleChange("website", e.target.value)
                    }
                    placeholder="https://example.com"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* Status and Notes */}
            <div className="border-t border-[#e5edf4] pt-5">
              <h3 className="mb-4 text-sm font-semibold text-[#10243a]">
                Additional Information
              </h3>

              <div className="space-y-4">
                <div>
                  <label className={labelClass}>
                    Hotel Status
                  </label>

                  <CustomSelect
                    options={[
                      { label: "Active", value: "true" },
                      { label: "Inactive", value: "false" },
                    ]}
                    value={form.isActive ? "true" : "false"}
                    onChange={(value) =>
                      handleChange("isActive", value === "true")
                    }
                    placeholder="Select status"
                    ariaLabel="Select hotel status"
                    disabled={isSubmitting}
                    className="[&_button]:rounded-xl [&_button]:shadow-none"
                  />
                </div>

                <div>
                  <label className={labelClass}>Notes</label>

                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={(e) =>
                      handleChange("notes", e.target.value)
                    }
                    placeholder="Enter additional notes"
                    className={`${inputClass} resize-none`}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 border-t border-[#e5edf4] bg-white px-6 py-4">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="rounded-xl border border-[#d3dfeb] px-5 py-2.5 text-sm font-medium text-[#425466] transition hover:bg-slate-50 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={
                isSubmitting ||
                isLoadingCountries ||
                isLoadingPlaces ||
                isCountriesError ||
                isPlacesError
              }
              className="flex items-center gap-2 rounded-xl bg-[#ff851b] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#f4770b] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <Loader2 size={17} className="animate-spin" />
              ) : (
                <Save size={17} />
              )}

              {isSubmitting
                ? "Saving..."
                : hotel
                  ? "Update Hotel"
                  : "Save Hotel"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
