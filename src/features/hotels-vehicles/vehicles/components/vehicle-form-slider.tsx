
"use client";

import { FormEvent, useEffect, useState, useRef } from "react";
import {
  X,
  CarFront,
  Loader2,
  Save,
  AlertCircle,
} from "lucide-react";

import { CustomSelect } from "@/components/ui/custom-select";
import { useCountries, usePlaces } from "@/features/leads/hooks/use-locations";
import { useVehicleTypes } from "../hooks/use-vehicles";

import type {
  CreateVehiclePayload,
  Vehicle,
  VehicleAcType,
} from "../types/vehicles.types";

interface VehicleFormSliderProps {
  isOpen: boolean;
  vehicle: Vehicle | null;
  isSubmitting: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateVehiclePayload) => void;
}

interface VehicleFormState {
  vehicleNumber: string;
  vehicleTypeId: string;
  seatingCapacity: string;
  acType: VehicleAcType | "";
  modelMake: string;
  isActive: string;
  operatorName: string;
  contactPerson: string;
  phone: string;
  email: string;
  gstNumber: string;
  countryId: string;
  placeId: string;
  ratePerKm: string;
  ratePerDay: string;
  notes: string;
}

const initialForm: VehicleFormState = {
  vehicleNumber: "",
  vehicleTypeId: "",
  seatingCapacity: "",
  acType: "",
  modelMake: "",
  isActive: "true",
  operatorName: "",
  contactPerson: "",
  phone: "",
  email: "",
  gstNumber: "",
  countryId: "",
  placeId: "",
  ratePerKm: "",
  ratePerDay: "",
  notes: "",
};

const acOptions = [
  { label: "AC", value: "AC" },
  { label: "Non-AC", value: "NON_AC" },
];

const statusOptions = [
  { label: "Active", value: "true" },
  { label: "Inactive", value: "false" },
];

const inputClass =
  "h-11 w-full rounded-xl border border-[#d3dfeb] bg-white px-3.5 text-sm text-[#263746] outline-none transition placeholder:text-[#a0adba] focus:border-[#168dcc] focus:ring-2 focus:ring-[#168dcc]/10";

const labelClass =
  "mb-1.5 block text-sm font-medium text-[#405467]";

const sectionClass =
  "rounded-2xl border border-[#e5edf4] bg-white p-4";

const sectionTitleClass =
  "mb-4 text-sm font-semibold text-[#263746]";

export function VehicleFormSlider({
  isOpen,
  vehicle,
  isSubmitting,
  onClose,
  onSubmit,
}: VehicleFormSliderProps) {
  const [form, setForm] = useState<VehicleFormState>(initialForm);
  const [formError, setFormError] = useState("");
  const [isMounted, setIsMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const animationFrameRef = useRef<number | null>(null);
  const secondAnimationFrameRef = useRef<number | null>(null);
  const closeTimeoutRef =
    useRef<ReturnType<typeof setTimeout> | null>(null);

  const {
    data: vehicleTypes = [],
    isLoading: isLoadingTypes,
    isError: isTypesError,
    refetch: refetchTypes,
  } = useVehicleTypes();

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
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
        closeTimeoutRef.current = null;
      }

      setIsMounted(true);

      animationFrameRef.current = requestAnimationFrame(() => {
        secondAnimationFrameRef.current =
          requestAnimationFrame(() => {
            setIsVisible(true);
          });
      });
    } else {
      setIsVisible(false);

      closeTimeoutRef.current = setTimeout(() => {
        setIsMounted(false);
        closeTimeoutRef.current = null;
      }, 300);
    }

    return () => {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }

      if (secondAnimationFrameRef.current !== null) {
        cancelAnimationFrame(secondAnimationFrameRef.current);
        secondAnimationFrameRef.current = null;
      }

      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
        closeTimeoutRef.current = null;
      }
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    setFormError("");

    if (vehicle) {
      setForm({
        vehicleNumber: vehicle.vehicleNumber ?? "",
        vehicleTypeId: vehicle.vehicleTypeId ?? "",
        seatingCapacity: String(vehicle.seatingCapacity ?? ""),
        acType: vehicle.acType ?? "",
        modelMake: vehicle.modelMake ?? "",
        isActive: String(vehicle.isActive),
        operatorName: vehicle.operatorName ?? "",
        contactPerson: vehicle.contactPerson ?? "",
        phone: vehicle.phone ?? "",
        email: vehicle.email ?? "",
        gstNumber: vehicle.gstNumber ?? "",
        countryId: vehicle.countryId ?? "",
        placeId: vehicle.placeId ?? "",
        ratePerKm: vehicle.ratePerKm ?? "",
        ratePerDay: vehicle.ratePerDay ?? "",
        notes: vehicle.notes ?? "",
      });
    } else {
      setForm(initialForm);
    }
  }, [isOpen, vehicle]);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isSubmitting) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, isSubmitting, onClose]);

  const updateField = <K extends keyof VehicleFormState>(
    field: K,
    value: VehicleFormState[K],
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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError("");

    const vehicleNumber = form.vehicleNumber.trim().toUpperCase();
    const gstNumber = form.gstNumber.trim().toUpperCase();

    if (!/^[A-Z]{2}-\d{2}-[A-Z]{1,3}-\d{4}$/.test(vehicleNumber)) {
      setFormError(
        "Enter a valid vehicle number, e.g. UP-70-AB-1234.",
      );
      return;
    }

    if (!form.vehicleTypeId) {
      setFormError("Please select a vehicle type.");
      return;
    }

    if (
      !form.seatingCapacity ||
      Number(form.seatingCapacity) < 1
    ) {
      setFormError("Seating capacity must be at least 1.");
      return;
    }

    if (!form.acType) {
      setFormError("Please select AC or Non-AC.");
      return;
    }

    if (!form.countryId) {
      setFormError("Please select a country.");
      return;
    }

    if (!form.placeId) {
      setFormError("Please select a place.");
      return;
    }

    if (
      gstNumber &&
      !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(
        gstNumber,
      )
    ) {
      setFormError("Enter a valid 15-character GST number.");
      return;
    }

    if (
      form.phone.trim() &&
      !/^[0-9+\-\s]{7,20}$/.test(form.phone.trim())
    ) {
      setFormError("Enter a valid contact phone number.");
      return;
    }

    const ratePerKm = form.ratePerKm.trim();
    const ratePerDay = form.ratePerDay.trim();

    if (
      (ratePerKm &&
        (!Number.isFinite(Number(ratePerKm)) ||
          Number(ratePerKm) < 0)) ||
      (ratePerDay &&
        (!Number.isFinite(Number(ratePerDay)) ||
          Number(ratePerDay) < 0))
    ) {
      setFormError(
        "Rates must be valid non-negative numbers.",
      );
      return;
    }

    const payload: CreateVehiclePayload = {
      vehicleNumber,
      vehicleTypeId: form.vehicleTypeId,
      seatingCapacity: Number(form.seatingCapacity),
      acType: form.acType,
      modelMake: form.modelMake.trim(),
      isActive: form.isActive === "true",
      operatorName: form.operatorName.trim(),
      placeId: form.placeId,
      ...(form.contactPerson.trim() && {
        contactPerson: form.contactPerson.trim(),
      }),
      ...(form.phone.trim() && {
        phone: form.phone.trim(),
      }),
      ...(form.email.trim() && {
        email: form.email.trim(),
      }),
      ...(gstNumber && { gstNumber }),
      ...(ratePerKm && {
        ratePerKm: Number(ratePerKm),
      }),
      ...(ratePerDay && {
        ratePerDay: Number(ratePerDay),
      }),
      ...(form.notes.trim() && {
        notes: form.notes.trim(),
      }),
    };

    if (!payload.modelMake || !payload.operatorName) {
      setFormError(
        "Please complete Model / Make and Operator Name.",
      );
      return;
    }

    onSubmit(payload);
  };

  const vehicleTypeOptions = vehicleTypes.map((type) => ({
    label: type.name,
    value: type.id,
  }));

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
      className={`fixed inset-0 z-[100] flex justify-end transition-colors duration-300 ${
        isVisible ? "bg-slate-950/35" : "bg-slate-950/0"
      }`}
    >
      <button
        type="button"
        aria-label="Close vehicle form"
        disabled={isSubmitting}
        onClick={onClose}
        className={`absolute inset-0 backdrop-blur-[1px] transition-opacity duration-300 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        className={`relative flex h-full w-full max-w-[680px] flex-col bg-[#f7fafc] shadow-2xl transition-transform duration-300 ease-in-out ${
          isVisible ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex shrink-0 items-center justify-between border-b border-[#e5edf4] bg-white px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf5fc] text-[#0879bd]">
              <CarFront size={22} />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-[#263746]">
                {vehicle ? "Update Vehicle" : "Add Vehicle"}
              </h2>

              <p className="mt-0.5 text-xs text-[#8998a7]">
                {vehicle
                  ? "Update vehicle and operator information"
                  : "Enter vehicle and operator information"}
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#687b8d] transition hover:bg-slate-100 hover:text-[#263746] disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex min-h-0 flex-1 flex-col"
        >
          <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:px-7">
            {formError && (
              <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
                <AlertCircle size={17} className="mt-0.5 shrink-0" />
                {formError}
              </div>
            )}

            {/* Vehicle information */}
            <section className={sectionClass}>
              <h3 className={sectionTitleClass}>
                Vehicle Information
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>
                    Vehicle Number <span className="text-rose-500">*</span>
                  </label>

                  <input
                    value={form.vehicleNumber}
                    onChange={(e) =>
                      updateField(
                        "vehicleNumber",
                        e.target.value.toUpperCase(),
                      )
                    }
                    placeholder="UP-70-AB-1234"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Vehicle Type <span className="text-rose-500">*</span>
                  </label>

                  <CustomSelect
                    options={vehicleTypeOptions}
                    value={form.vehicleTypeId}
                    onChange={(value) =>
                      updateField("vehicleTypeId", value)
                    }
                    placeholder={
                      isLoadingTypes
                        ? "Loading vehicle types..."
                        : "Select vehicle type"
                    }
                    disabled={isLoadingTypes || isTypesError}
                    ariaLabel="Vehicle type"
                  />

                  {isTypesError && (
                    <button
                      type="button"
                      onClick={() => refetchTypes()}
                      className="mt-1 text-xs text-rose-600 hover:underline"
                    >
                      Unable to load vehicle types. Retry
                    </button>
                  )}

                  {!isLoadingTypes &&
                    !isTypesError &&
                    vehicleTypes.length === 0 && (
                      <p className="mt-1 text-xs text-amber-600">
                        No active vehicle types found.
                      </p>
                    )}
                </div>

                <div>
                  <label className={labelClass}>
                    Seating Capacity{" "}
                    <span className="text-rose-500">*</span>
                  </label>

                  <input
                    type="number"
                    min="1"
                    value={form.seatingCapacity}
                    onChange={(e) =>
                      updateField("seatingCapacity", e.target.value)
                    }
                    placeholder="e.g. 44"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    AC Type <span className="text-rose-500">*</span>
                  </label>

                  <CustomSelect
                    options={acOptions}
                    value={form.acType}
                    onChange={(value) =>
                      updateField("acType", value as VehicleAcType)
                    }
                    placeholder="Select AC type"
                    ariaLabel="AC type"
                  />
                </div>

                <div>
                  <label className={labelClass}>Model / Make</label>

                  <input
                    value={form.modelMake}
                    onChange={(e) =>
                      updateField("modelMake", e.target.value)
                    }
                    placeholder="e.g. Toyota Innova"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>Vehicle Status</label>

                  <CustomSelect
                    options={statusOptions}
                    value={form.isActive}
                    onChange={(value) =>
                      updateField("isActive", value)
                    }
                    placeholder="Select status"
                    ariaLabel="Vehicle status"
                  />
                </div>
              </div>
            </section>

            {/* Operator information */}
            <section className={sectionClass}>
              <h3 className={sectionTitleClass}>
                Operator / Agency Information
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className={labelClass}>
                    Operator / Agency Name{" "}
                    <span className="text-rose-500">*</span>
                  </label>

                  <input
                    value={form.operatorName}
                    onChange={(e) =>
                      updateField("operatorName", e.target.value)
                    }
                    placeholder="e.g. ABC Travels"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>Contact Person</label>

                  <input
                    value={form.contactPerson}
                    onChange={(e) =>
                      updateField("contactPerson", e.target.value)
                    }
                    placeholder="Contact person name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Phone</label>

                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) =>
                      updateField("phone", e.target.value)
                    }
                    placeholder="9876543210"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Email</label>

                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      updateField("email", e.target.value)
                    }
                    placeholder="operator@example.com"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>GST Number</label>

                  <input
                    value={form.gstNumber}
                    onChange={(e) =>
                      updateField(
                        "gstNumber",
                        e.target.value.toUpperCase(),
                      )
                    }
                    maxLength={15}
                    placeholder="27AAAAA0000A1Z5"
                    className={inputClass}
                  />
                </div>
              </div>
            </section>

            {/* Location */}
            <section className={sectionClass}>
              <h3 className={sectionTitleClass}>
                Location Information
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>
                    Country <span className="text-rose-500">*</span>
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
                    disabled={
                      isLoadingCountries || isCountriesError
                    }
                    ariaLabel="Country"
                  />

                  {isCountriesError && (
                    <button
                      type="button"
                      onClick={() => refetchCountries()}
                      className="mt-1 text-xs text-rose-600 hover:underline"
                    >
                      Unable to load countries. Retry
                    </button>
                  )}

                  {!isLoadingCountries &&
                    !isCountriesError &&
                    countries.length === 0 && (
                      <p className="mt-1 text-xs text-amber-600">
                        No active countries found.
                      </p>
                    )}
                </div>

                <div>
                  <label className={labelClass}>
                    Place <span className="text-rose-500">*</span>
                  </label>

                  <CustomSelect
                    options={placeOptions}
                    value={form.placeId}
                    onChange={(value) =>
                      updateField("placeId", value)
                    }
                    placeholder={
                      !form.countryId
                        ? "Select country first"
                        : isLoadingPlaces
                          ? "Loading places..."
                          : "Select place"
                    }
                    disabled={
                      !form.countryId ||
                      isLoadingPlaces ||
                      isPlacesError ||
                      places.length === 0
                    }
                    ariaLabel="Place"
                  />

                  {isPlacesError && (
                    <button
                      type="button"
                      onClick={() => refetchPlaces()}
                      className="mt-1 text-xs text-rose-600 hover:underline"
                    >
                      Unable to load places. Retry
                    </button>
                  )}

                  {form.countryId &&
                    !isLoadingPlaces &&
                    !isPlacesError &&
                    places.length === 0 && (
                      <p className="mt-1 text-xs text-amber-600">
                        No active places found for this country.
                      </p>
                    )}
                </div>
              </div>
            </section>

            {/* Rates and notes */}
            <section className={sectionClass}>
              <h3 className={sectionTitleClass}>
                Rates & Additional Information
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>
                    Rate per KM (₹)
                  </label>

                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.ratePerKm}
                    onChange={(e) =>
                      updateField("ratePerKm", e.target.value)
                    }
                    placeholder="e.g. 18.50"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Rate per Day (₹)
                  </label>

                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.ratePerDay}
                    onChange={(e) =>
                      updateField("ratePerDay", e.target.value)
                    }
                    placeholder="e.g. 2500"
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>Notes</label>

                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={(e) =>
                      updateField("notes", e.target.value)
                    }
                    placeholder="Additional vehicle details..."
                    className="w-full resize-none rounded-xl border border-[#d3dfeb] bg-white px-3.5 py-3 text-sm text-[#263746] outline-none transition placeholder:text-[#a0adba] focus:border-[#168dcc] focus:ring-2 focus:ring-[#168dcc]/10"
                  />
                </div>
              </div>
            </section>
          </div>

          <div className="flex shrink-0 items-center justify-end gap-3 border-t border-[#e5edf4] bg-white px-5 py-4 sm:px-7">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="h-10 rounded-full border border-[#d3dfeb] px-5 text-sm font-medium text-[#526577] transition hover:bg-slate-50 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={
                isSubmitting ||
                isLoadingTypes ||
                isLoadingCountries ||
                isLoadingPlaces ||
                isTypesError ||
                isCountriesError ||
                isPlacesError
              }
              className="flex h-10 items-center gap-2 rounded-xl bg-[#ff851b] px-6 text-sm font-semibold text-white transition hover:bg-[#f4770b] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Save size={16} />
              )}

              {isSubmitting
                ? "Saving..."
                : vehicle
                  ? "Update Vehicle"
                  : "Save Vehicle"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
