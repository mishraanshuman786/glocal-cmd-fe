
"use client";

import { useEffect, useMemo, useState } from "react";
import { useQueries, useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CalendarDays,
  Hotel as HotelIcon,
  MapPin,
  Package as PackageIcon,
  Plus,
  Trash2,
  Users,
  Route,
  ClipboardList,
  Car,
} from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { packageBuilderApi } from "@/lib/api/package-builder.api";
import type {
  CreatePackagePayload,
  PackageDetails,
  PackageDestination,
  PackagePassengerRoom,
  PackagePriceLabel,
  PackageServiceType,
  PackageStatus,
  PackageTransfer,
} from "../types/package.types";

export interface ItinerarySelection {
  templateId: string;
  dayAssignments: Record<number, string>;
}

export interface PackageFormSubmitConfig {
  itinerary: ItinerarySelection;
  transfers: PackageTransfer[];
}

interface PackageFormProps {
  initialData?: PackageDetails;
  isSubmitting: boolean;
  onSubmit: (
    payload: CreatePackagePayload,
    config: PackageFormSubmitConfig,
  ) => Promise<void>;
}

const steps = [
  { label: "Basic Details", icon: PackageIcon },
  { label: "Destinations", icon: MapPin },
  { label: "Passengers", icon: Users },
  { label: "Itinerary", icon: ClipboardList },
  { label: "Transfers", icon: Car },
  { label: "Review", icon: Check },
];

const inputClass =
  "h-11 w-full rounded-xl border border-[#d3dfeb] bg-white px-3.5 text-sm text-[#263746] outline-none transition focus:border-[#0879bd] focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50";

const labelClass =
  "mb-1.5 block text-sm font-medium text-[#475569]";

const cardClass =
  "rounded-2xl border border-[#e8edf2] bg-white p-5";

const PRICE_LABEL_OPTIONS: {
  label: string;
  value: PackagePriceLabel;
}[] = [
  { label: "Per Person", value: "PER_PERSON" },
  { label: "Per Couple", value: "PER_COUPLE" },
  { label: "Per Family", value: "PER_FAMILY" },
  { label: "Per Group", value: "PER_GROUP" },
];

const SERVICE_TYPE_OPTIONS: {
  label: string;
  value: PackageServiceType;
}[] = [
  { label: "Complete Package", value: "COMPLETE_PACKAGE" },
  { label: "Land Only", value: "LAND_ONLY" },
];

function addDays(date: string, amount: number) {
  if (!date) return "";

  const result = new Date(`${date}T00:00:00`);
  result.setDate(result.getDate() + amount);

  return [
    result.getFullYear(),
    String(result.getMonth() + 1).padStart(2, "0"),
    String(result.getDate()).padStart(2, "0"),
  ].join("-");
}

function nightsBetween(checkIn: string, checkOut: string) {
  if (!checkIn || !checkOut) return 0;

  const start = new Date(`${checkIn}T00:00:00`).getTime();
  const end = new Date(`${checkOut}T00:00:00`).getTime();

  return Math.round((end - start) / 86400000);
}

function getToday() {
  const now = new Date();

  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");
}

export function PackageForm({
  initialData,
  isSubmitting,
  onSubmit,
}: PackageFormProps) {
  const router = useRouter();

  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Basic details
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [countryId, setCountryId] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [priceLabel, setPriceLabel] =
    useState<PackagePriceLabel>("PER_PERSON");
  const [price, setPrice] = useState("");
  const [serviceType, setServiceType] =
    useState<PackageServiceType>("COMPLETE_PACKAGE");
  const [status, setStatus] = useState<PackageStatus>("ACTIVE");

  // Destinations and passenger rooms
  const [destinations, setDestinations] =
    useState<PackageDestination[]>([]);
  const [passengerRooms, setPassengerRooms] =
    useState<PackagePassengerRoom[]>([
      { roomNumber: 1, adults: 2, children: 0 },
    ]);

  // Itinerary configuration
  const [templateId, setTemplateId] = useState("");
  const [dayAssignments, setDayAssignments] =
    useState<Record<number, string>>({});

  // Transfers
  const [transfers, setTransfers] = useState<PackageTransfer[]>([]);

  // Master queries
  const countriesQuery = useQuery({
    queryKey: ["package-builder", "countries"],
    queryFn: packageBuilderApi.getCountries,
  });

  const placesQuery = useQuery({
    queryKey: ["package-builder", "places", countryId],
    queryFn: () => packageBuilderApi.getPlaces(countryId),
    enabled: Boolean(countryId),
  });

  const itinerariesQuery = useQuery({
    queryKey: ["package-builder", "itineraries"],
    queryFn: packageBuilderApi.getItineraries,
  });

  const templatesQuery = useQuery({
    queryKey: ["package-builder", "templates"],
    queryFn: packageBuilderApi.getTemplates,
  });

  const vehicleTypesQuery = useQuery({
    queryKey: ["package-builder", "vehicle-types"],
    queryFn: packageBuilderApi.getVehicleTypes,
  });

  // Each destination gets its own hotel query.
  const hotelQueries = useQueries({
    queries: destinations.map((destination) => ({
      queryKey: [
        "package-builder",
        "hotels",
        destination.placeId,
      ],
      queryFn: () =>
        packageBuilderApi.getHotels(destination.placeId),
      enabled: Boolean(destination.placeId),
    })),
  });

  const countries = countriesQuery.data ?? [];
  const places = placesQuery.data ?? [];
  const itineraries = itinerariesQuery.data ?? [];
  const templates = templatesQuery.data ?? [];
  const vehicleTypes = vehicleTypesQuery.data ?? [];

  const totalNights = useMemo(
    () =>
      destinations.reduce(
        (total, destination) =>
          total +
          Math.max(
            0,
            nightsBetween(
              destination.checkInDate,
              destination.checkOutDate,
            ),
          ),
        0,
      ),
    [destinations],
  );

  const totalDays = totalNights + 1;

  const totalAdults = passengerRooms.reduce(
    (total, room) => total + Number(room.adults || 0),
    0,
  );

  const totalChildren = passengerRooms.reduce(
    (total, room) => total + Number(room.children || 0),
    0,
  );

  // Hydrate form when editing.
  useEffect(() => {
    if (!initialData) return;

    setTitle(initialData.title ?? "");
    setDescription(initialData.description ?? "");
    setCountryId(initialData.countryId ?? "");
    setTravelDate(initialData.travelDate ?? "");
    setPriceLabel(initialData.priceLabel);
    setPrice(String(initialData.price));
    setServiceType(initialData.serviceType);
    setStatus(initialData.status);

    setDestinations(
      (initialData.destinations ?? []).map((destination, index) => ({
        id: destination.id,
        placeId: destination.placeId,
        placeName: destination.placeName,
        checkInDate: destination.checkInDate?.slice(0, 10) ?? "",
        checkOutDate: destination.checkOutDate?.slice(0, 10) ?? "",
        displayOrder: index + 1,
        hotelId: destination.hotel?.id ?? destination.hotelId ?? null,
        hotel: destination.hotel ?? null,
      })),
    );

    setPassengerRooms(
      initialData.passengerRooms?.length
        ? initialData.passengerRooms.map((room, index) => ({
            id: room.id,
            roomNumber: index + 1,
            adults: room.adults,
            children: room.children,
          }))
        : [{ roomNumber: 1, adults: 2, children: 0 }],
    );

    setDayAssignments(
      Object.fromEntries(
        (initialData.days ?? []).map((day) => [
          day.dayNumber,
          day.itineraryId,
        ]),
      ),
    );

    setTransfers(
      (initialData.transfers ?? []).map((transfer) => ({
        dayNumber: transfer.dayNumber,
        vehicleTypeId: transfer.vehicleTypeId,
        pickupLocation: transfer.pickupLocation,
        dropLocation: transfer.dropLocation,
        description: transfer.description ?? "",
        displayOrder: transfer.displayOrder,
      })),
    );
  }, [initialData]);

  const updateDestination = (
    index: number,
    changes: Partial<PackageDestination>,
  ) => {
    setDestinations((previous) =>
      previous.map((destination, currentIndex) =>
        currentIndex === index
          ? { ...destination, ...changes }
          : destination,
      ),
    );
  };

  const addDestination = () => {
    const previous = destinations[destinations.length - 1];

    const nextCheckIn = previous?.checkOutDate || travelDate;

    setDestinations((current) => [
      ...current,
      {
        placeId: "",
        checkInDate: nextCheckIn,
        checkOutDate: addDays(nextCheckIn, 1),
        displayOrder: current.length + 1,
        hotelId: null,
      },
    ]);
  };

  const removeDestination = (index: number) => {
    setDestinations((current) =>
      current
        .filter((_, currentIndex) => currentIndex !== index)
        .map((destination, currentIndex) => ({
          ...destination,
          displayOrder: currentIndex + 1,
        })),
    );
  };

  const changeCountry = (value: string) => {
    setCountryId(value);
    setDestinations([]);
  };

  const updateRoom = (
    index: number,
    changes: Partial<PackagePassengerRoom>,
  ) => {
    setPassengerRooms((previous) =>
      previous.map((room, currentIndex) =>
        currentIndex === index ? { ...room, ...changes } : room,
      ),
    );
  };

  const addRoom = () => {
    setPassengerRooms((previous) => [
      ...previous,
      {
        roomNumber: previous.length + 1,
        adults: 2,
        children: 0,
      },
    ]);
  };

  const removeRoom = (index: number) => {
    setPassengerRooms((previous) =>
      previous
        .filter((_, currentIndex) => currentIndex !== index)
        .map((room, currentIndex) => ({
          ...room,
          roomNumber: currentIndex + 1,
        })),
    );
  };

  const updateTransfer = (
    index: number,
    changes: Partial<PackageTransfer>,
  ) => {
    setTransfers((previous) =>
      previous.map((transfer, currentIndex) =>
        currentIndex === index
          ? { ...transfer, ...changes }
          : transfer,
      ),
    );
  };

  const addTransfer = () => {
    setTransfers((previous) => [
      ...previous,
      {
        dayNumber: 1,
        vehicleTypeId: "",
        pickupLocation: "",
        dropLocation: "",
        description: "",
        displayOrder: previous.length + 1,
      },
    ]);
  };

  const removeTransfer = (index: number) => {
    setTransfers((previous) =>
      previous
        .filter((_, currentIndex) => currentIndex !== index)
        .map((transfer, currentIndex) => ({
          ...transfer,
          displayOrder: currentIndex + 1,
        })),
    );
  };

  const validateStep = (stepToValidate: number) => {
    const nextErrors: Record<string, string> = {};

    if (stepToValidate === 0) {
      if (!title.trim()) nextErrors.title = "Package title is required";
      if (!countryId) nextErrors.countryId = "Select a country";
      if (!travelDate) nextErrors.travelDate = "Select a travel date";
      if (!price || Number(price) <= 0) {
        nextErrors.price = "Enter a valid package price";
      }
    }

    if (stepToValidate === 1) {
      if (!destinations.length) {
        nextErrors.destinations = "Add at least one destination";
      }

      destinations.forEach((destination, index) => {
        if (!destination.placeId) {
          nextErrors.destinations =
            `Select a place for destination ${index + 1}`;
        }

        if (!destination.checkInDate || !destination.checkOutDate) {
          nextErrors.destinations =
            `Select check-in and check-out dates for destination ${index + 1}`;
        } else if (
          nightsBetween(
            destination.checkInDate,
            destination.checkOutDate,
          ) <= 0
        ) {
          nextErrors.destinations =
            `Check-out must be after check-in for destination ${index + 1}`;
        }
      });

      if (
        destinations.length &&
        destinations[0].checkInDate !== travelDate
      ) {
        nextErrors.destinations =
          "The first destination check-in date must match the package travel date.";
      }
    }

    if (stepToValidate === 2) {
      if (!passengerRooms.length) {
        nextErrors.passengerRooms = "Add at least one room";
      }

      passengerRooms.forEach((room, index) => {
        if (room.adults < 1 || room.children < 0) {
          nextErrors.passengerRooms =
            `Enter valid passenger counts for room ${index + 1}`;
        }
      });
    }

    if (stepToValidate === 3 && !templateId) {
      for (let day = 1; day <= totalDays; day += 1) {
        if (!dayAssignments[day]) {
          nextErrors.itinerary =
            `Please select an itinerary for Day ${day}, or choose a template.`;
          break;
        }
      }
    }

    if (stepToValidate === 4) {
      transfers.forEach((transfer, index) => {
        if (
          !transfer.vehicleTypeId ||
          !transfer.pickupLocation.trim() ||
          !transfer.dropLocation.trim() ||
          transfer.dayNumber < 1 ||
          transfer.dayNumber > totalDays
        ) {
          nextErrors.transfers =
            `Complete the vehicle, day, pickup and drop details for transfer ${index + 1}.`;
        }
      });
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const goNext = () => {
    if (!validateStep(step)) return;
    setStep((current) => Math.min(current + 1, steps.length - 1));
  };

  const goBack = () => {
    setStep((current) => Math.max(current - 1, 0));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    for (let currentStep = 0; currentStep <= 4; currentStep += 1) {
      if (!validateStep(currentStep)) {
        setStep(currentStep);
        return;
      }
    }

    const payload: CreatePackagePayload = {
      title: title.trim(),
      description: description.trim(),
      countryId,
      travelDate,
      priceLabel,
      price: Number(price),
      serviceType,
      status,
      destinations: destinations.map((destination, index) => ({
        ...(destination.id ? { id: destination.id } : {}),
        placeId: destination.placeId,
        checkInDate: destination.checkInDate,
        checkOutDate: destination.checkOutDate,
        ...(destination.hotelId
          ? { hotelId: destination.hotelId }
          : {}),
        displayOrder: index + 1,
      })),
      passengerRooms: passengerRooms.map((room, index) => ({
        ...(room.id ? { id: room.id } : {}),
        roomNumber: index + 1,
        adults: Number(room.adults),
        children: Number(room.children),
      })),
    };

    try {
      await onSubmit(payload, {
        itinerary: {
          templateId,
          dayAssignments,
        },
        transfers: transfers.map((transfer, index) => ({
          ...transfer,
          dayNumber: Number(transfer.dayNumber),
          displayOrder: index + 1,
          description: transfer.description?.trim() || undefined,
        })),
      });
    } catch {
      // Mutation hooks display the API error.
    }
  };

  const isLoadingMasters =
    countriesQuery.isPending ||
    itinerariesQuery.isPending ||
    templatesQuery.isPending ||
    vehicleTypesQuery.isPending;

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Step navigation */}
      <div className="overflow-x-auto rounded-2xl border border-[#e8edf2] bg-white p-4">
        <div className="flex min-w-[700px] items-center">
          {steps.map((item, index) => {
            const Icon = item.icon;
            const active = index === step;
            const completed = index < step;

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  if (index <= step) setStep(index);
                }}
                className="flex flex-1 flex-col items-center gap-2"
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full border text-sm ${
                    active
                      ? "border-[#0879bd] bg-[#0879bd] text-white"
                      : completed
                        ? "border-green-500 bg-green-50 text-green-600"
                        : "border-slate-200 bg-slate-50 text-slate-400"
                  }`}
                >
                  {completed ? <Check size={17} /> : <Icon size={17} />}
                </span>

                <span
                  className={`text-xs font-semibold ${
                    active ? "text-[#0879bd]" : "text-[#718096]"
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {isLoadingMasters && (
        <div className="rounded-xl border border-blue-100 bg-blue-50 p-3 text-sm text-blue-700">
          Loading package master data...
        </div>
      )}

      {/* STEP 1: BASIC DETAILS */}
      {step === 0 && (
        <section className={cardClass}>
          <div className="mb-5">
            <h2 className="text-lg font-bold text-[#263746]">
              Basic Package Information
            </h2>
            <p className="mt-1 text-sm text-[#718096]">
              Define the package, destination country, travel date and pricing.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className={labelClass}>Package Title *</label>
              <input
                className={inputClass}
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="e.g. Kerala Family Holiday"
              />
              {errors.title && (
                <p className="mt-1 text-xs text-red-500">{errors.title}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Description</label>
              <textarea
                rows={3}
                className="w-full rounded-xl border border-[#d3dfeb] px-3.5 py-3 text-sm outline-none focus:border-[#0879bd]"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Describe the package..."
              />
            </div>

            <div>
              <label className={labelClass}>Country *</label>
              <select
                className={inputClass}
                value={countryId}
                onChange={(event) => changeCountry(event.target.value)}
              >
                <option value="">Select country</option>
                {countries.map((country) => (
                  <option key={country.id} value={country.id}>
                    {country.name}
                  </option>
                ))}
              </select>
              {errors.countryId && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.countryId}
                </p>
              )}
            </div>

            <div>
              <label className={labelClass}>Travel Date *</label>
              <input
                type="date"
                min={getToday()}
                className={inputClass}
                value={travelDate}
                onChange={(event) => setTravelDate(event.target.value)}
              />
              {errors.travelDate && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.travelDate}
                </p>
              )}
            </div>

            <div>
              <label className={labelClass}>Service Type *</label>
              <select
                className={inputClass}
                value={serviceType}
                onChange={(event) =>
                  setServiceType(
                    event.target.value as PackageServiceType,
                  )
                }
              >
                {SERVICE_TYPE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>Price Label *</label>
              <select
                className={inputClass}
                value={priceLabel}
                onChange={(event) =>
                  setPriceLabel(event.target.value as PackagePriceLabel)
                }
              >
                {PRICE_LABEL_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>Package Price (₹) *</label>
              <input
                type="number"
                min="1"
                className={inputClass}
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                placeholder="45000"
              />
              {errors.price && (
                <p className="mt-1 text-xs text-red-500">{errors.price}</p>
              )}
            </div>

            <div>
              <label className={labelClass}>Status</label>
              <select
                className={inputClass}
                value={status}
                onChange={(event) =>
                  setStatus(event.target.value as PackageStatus)
                }
              >
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
              </select>
            </div>
          </div>
        </section>
      )}

      {/* STEP 2: DESTINATIONS AND HOTELS */}
      {step === 1 && (
        <section className={cardClass}>
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-[#263746]">
                Destinations & Hotels
              </h2>
              <p className="mt-1 text-sm text-[#718096]">
                Choose places in the selected country and optionally assign a hotel to each place.
              </p>
            </div>

            <button
              type="button"
              disabled={!countryId}
              onClick={addDestination}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#0879bd] px-4 text-sm font-semibold text-white disabled:opacity-50"
            >
              <Plus size={16} />
              Add Destination
            </button>
          </div>

          {!countryId && (
            <p className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-700">
              Select a country in Basic Details before adding destinations.
            </p>
          )}

          <div className="mt-5 space-y-4">
            {destinations.map((destination, index) => {
              const hotelQuery = hotelQueries[index];
              const hotels = hotelQuery?.data ?? [];

              return (
                <div
                  key={destination.id ?? `destination-${index}`}
                  className="rounded-xl border border-[#e5ebf1] bg-[#fbfdff] p-4"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-[#0879bd]">
                        {index + 1}
                      </span>
                      <h3 className="font-semibold text-[#263746]">
                        Destination {index + 1}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeDestination(index)}
                      className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                      title="Remove destination"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className={labelClass}>Place *</label>
                      <select
                        className={inputClass}
                        value={destination.placeId}
                        onChange={(event) =>
                          updateDestination(index, {
                            placeId: event.target.value,
                            placeName:
                              places.find(
                                (place) => place.id === event.target.value,
                              )?.name,
                            // A hotel from the previous place must never remain selected.
                            hotelId: null,
                            hotel: null,
                          })
                        }
                      >
                        <option value="">Select place</option>
                        {places.map((place) => (
                          <option key={place.id} value={place.id}>
                            {place.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className={labelClass}>
                        Hotel (Optional)
                      </label>
                      <select
                        className={inputClass}
                        value={destination.hotelId ?? ""}
                        disabled={
                          !destination.placeId ||
                          hotelQuery?.isPending ||
                          !hotels.length
                        }
                        onChange={(event) =>
                          updateDestination(index, {
                            hotelId: event.target.value || null,
                          })
                        }
                      >
                        <option value="">
                          {!destination.placeId
                            ? "Select a place first"
                            : hotelQuery?.isPending
                              ? "Loading hotels..."
                              : hotels.length
                                ? "No hotel selected"
                                : "No active hotels for this place"}
                        </option>

                        {hotels.map((hotel) => (
                          <option key={hotel.id} value={hotel.id}>
                            {hotel.hotelName}
                          </option>
                        ))}
                      </select>
                      {destination.placeId && (
                        <p className="mt-1 text-xs text-[#94a3b8]">
                          Only active hotels in this place are displayed.
                        </p>
                      )}
                    </div>

                    <div>
                      <label className={labelClass}>Check-in *</label>
                      <input
                        type="date"
                        className={inputClass}
                        value={destination.checkInDate}
                        onChange={(event) =>
                          updateDestination(index, {
                            checkInDate: event.target.value,
                          })
                        }
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Check-out *</label>
                      <input
                        type="date"
                        min={destination.checkInDate || undefined}
                        className={inputClass}
                        value={destination.checkOutDate}
                        onChange={(event) =>
                          updateDestination(index, {
                            checkOutDate: event.target.value,
                          })
                        }
                      />
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-blue-50 px-3 py-2">
                    <span className="text-xs font-medium text-[#475569]">
                      Stay duration
                    </span>
                    <span className="text-sm font-bold text-[#0879bd]">
                      {Math.max(
                        0,
                        nightsBetween(
                          destination.checkInDate,
                          destination.checkOutDate,
                        ),
                      )}{" "}
                      Nights
                    </span>
                  </div>
                </div>
              );
            })}

            {!destinations.length && countryId && (
              <div className="rounded-xl border border-dashed border-[#d3dfeb] py-10 text-center">
                <MapPin className="mx-auto text-slate-300" size={30} />
                <p className="mt-2 text-sm font-medium text-[#475569]">
                  No destinations added
                </p>
                <p className="mt-1 text-xs text-[#94a3b8]">
                  Add the first place for this package.
                </p>
              </div>
            )}
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-[#718096]">Destinations</p>
              <p className="mt-1 text-xl font-bold text-[#263746]">
                {destinations.length}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-[#718096]">Total Nights</p>
              <p className="mt-1 text-xl font-bold text-[#263746]">
                {totalNights}
              </p>
            </div>
            <div className="rounded-xl bg-blue-50 p-4">
              <p className="text-xs text-[#0879bd]">Package Duration</p>
              <p className="mt-1 text-xl font-bold text-[#0879bd]">
                {totalDays} Days / {totalNights} Nights
              </p>
            </div>
          </div>

          {errors.destinations && (
            <p className="mt-3 text-sm text-red-500">
              {errors.destinations}
            </p>
          )}
        </section>
      )}

      {/* STEP 3: PASSENGERS */}
      {step === 2 && (
        <section className={cardClass}>
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-[#263746]">
                Passenger Rooms
              </h2>
              <p className="mt-1 text-sm text-[#718096]">
                Configure the number of adults and children in each room.
              </p>
            </div>

            <button
              type="button"
              onClick={addRoom}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#0879bd] px-4 text-sm font-semibold text-white"
            >
              <Plus size={16} />
              Add Room
            </button>
          </div>

          <div className="mt-5 space-y-3">
            {passengerRooms.map((room, index) => (
              <div
                key={room.id ?? `room-${index}`}
                className="grid gap-4 rounded-xl border border-[#e5ebf1] bg-[#fbfdff] p-4 sm:grid-cols-[1fr_1fr_1fr_44px] sm:items-end"
              >
                <div>
                  <p className="mb-1 text-sm font-semibold text-[#263746]">
                    Room {index + 1}
                  </p>
                  <p className="text-xs text-[#94a3b8]">
                    Passenger allocation
                  </p>
                </div>

                <div>
                  <label className={labelClass}>Adults *</label>
                  <input
                    type="number"
                    min={1}
                    className={inputClass}
                    value={room.adults}
                    onChange={(event) =>
                      updateRoom(index, {
                        adults: Math.max(1, Number(event.target.value)),
                      })
                    }
                  />
                </div>

                <div>
                  <label className={labelClass}>Children</label>
                  <input
                    type="number"
                    min={0}
                    className={inputClass}
                    value={room.children}
                    onChange={(event) =>
                      updateRoom(index, {
                        children: Math.max(0, Number(event.target.value)),
                      })
                    }
                  />
                </div>

                <button
                  type="button"
                  disabled={passengerRooms.length === 1}
                  onClick={() => removeRoom(index)}
                  className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-30"
                  title="Remove room"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            ))}
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-[#718096]">Rooms</p>
              <p className="mt-1 text-xl font-bold text-[#263746]">
                {passengerRooms.length}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-[#718096]">Adults</p>
              <p className="mt-1 text-xl font-bold text-[#263746]">
                {totalAdults}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-[#718096]">Children</p>
              <p className="mt-1 text-xl font-bold text-[#263746]">
                {totalChildren}
              </p>
            </div>
          </div>

          {errors.passengerRooms && (
            <p className="mt-3 text-sm text-red-500">
              {errors.passengerRooms}
            </p>
          )}
        </section>
      )}

      {/* STEP 4: ITINERARY */}
      {step === 3 && (
        <section className={cardClass}>
          <div>
            <h2 className="text-lg font-bold text-[#263746]">
              Day-wise Itinerary
            </h2>
            <p className="mt-1 text-sm text-[#718096]">
              Assign an itinerary to each package day, or use an existing itinerary template.
            </p>
          </div>

          <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50 p-4">
            <label className={labelClass}>
              Apply an itinerary template (optional)
            </label>
            <select
              className={inputClass}
              value={templateId}
              onChange={(event) => {
                setTemplateId(event.target.value);
                if (event.target.value) setDayAssignments({});
              }}
            >
              <option value="">Assign itineraries day by day</option>
              {templates.map((template) => (
                <option key={template.id} value={template.id}>
                  {template.title}
                </option>
              ))}
            </select>
            <p className="mt-2 text-xs text-[#64748b]">
              The backend checks that the selected template matches the package duration.
              Template assignment replaces individual day assignments.
            </p>
          </div>

          {!templateId && (
            <div className="mt-5 space-y-3">
              {Array.from({ length: totalDays }, (_, index) => {
                const dayNumber = index + 1;

                return (
                  <div
                    key={dayNumber}
                    className="grid gap-3 rounded-xl border border-[#e5ebf1] p-4 sm:grid-cols-[120px_1fr]"
                  >
                    <div className="flex items-center gap-2">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-[#0879bd]">
                        {dayNumber}
                      </span>
                      <span className="text-sm font-semibold text-[#263746]">
                        Day {dayNumber}
                      </span>
                    </div>

                    <select
                      className={inputClass}
                      value={dayAssignments[dayNumber] ?? ""}
                      onChange={(event) =>
                        setDayAssignments((previous) => ({
                          ...previous,
                          [dayNumber]: event.target.value,
                        }))
                      }
                    >
                      <option value="">Select itinerary for this day</option>
                      {itineraries.map((itinerary) => (
                        <option key={itinerary.id} value={itinerary.id}>
                          {itinerary.title}
                        </option>
                      ))}
                    </select>
                  </div>
                );
              })}
            </div>
          )}

          {templateId && (
            <div className="mt-5 rounded-xl border border-green-100 bg-green-50 p-4 text-sm text-green-700">
              Template selected. Individual day assignments are not required.
            </div>
          )}

          {errors.itinerary && (
            <p className="mt-3 text-sm text-red-500">{errors.itinerary}</p>
          )}
        </section>
      )}

      {/* STEP 5: TRANSFERS */}
      {step === 4 && (
        <section className={cardClass}>
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-[#263746]">
                Package Transfers
              </h2>
              <p className="mt-1 text-sm text-[#718096]">
                Add airport pickups, intercity transfers and other transport.
              </p>
            </div>

            <button
              type="button"
              onClick={addTransfer}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#0879bd] px-4 text-sm font-semibold text-white"
            >
              <Plus size={16} />
              Add Transfer
            </button>
          </div>

          <div className="mt-5 space-y-4">
            {transfers.map((transfer, index) => (
              <div
                key={index}
                className="rounded-xl border border-[#e5ebf1] bg-[#fbfdff] p-4"
              >
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-semibold text-[#263746]">
                    Transfer {index + 1}
                  </h3>

                  <button
                    type="button"
                    onClick={() => removeTransfer(index)}
                    className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className={labelClass}>Package Day *</label>
                    <select
                      className={inputClass}
                      value={transfer.dayNumber}
                      onChange={(event) =>
                        updateTransfer(index, {
                          dayNumber: Number(event.target.value),
                        })
                      }
                    >
                      {Array.from({ length: totalDays }, (_, dayIndex) => (
                        <option key={dayIndex + 1} value={dayIndex + 1}>
                          Day {dayIndex + 1}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>Vehicle Type *</label>
                    <select
                      className={inputClass}
                      value={transfer.vehicleTypeId}
                      onChange={(event) =>
                        updateTransfer(index, {
                          vehicleTypeId: event.target.value,
                        })
                      }
                    >
                      <option value="">Select vehicle type</option>
                      {vehicleTypes.map((vehicle) => (
                        <option key={vehicle.id} value={vehicle.id}>
                          {vehicle.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>Pickup Location *</label>
                    <input
                      className={inputClass}
                      value={transfer.pickupLocation}
                      onChange={(event) =>
                        updateTransfer(index, {
                          pickupLocation: event.target.value,
                        })
                      }
                      placeholder="e.g. Cochin Airport"
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Drop Location *</label>
                    <input
                      className={inputClass}
                      value={transfer.dropLocation}
                      onChange={(event) =>
                        updateTransfer(index, {
                          dropLocation: event.target.value,
                        })
                      }
                      placeholder="e.g. Munnar Hotel"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className={labelClass}>Description</label>
                    <input
                      className={inputClass}
                      value={transfer.description ?? ""}
                      onChange={(event) =>
                        updateTransfer(index, {
                          description: event.target.value,
                        })
                      }
                      placeholder="Optional transfer details"
                    />
                  </div>
                </div>
              </div>
            ))}

            {!transfers.length && (
              <div className="rounded-xl border border-dashed border-[#d3dfeb] py-10 text-center">
                <Car className="mx-auto text-slate-300" size={30} />
                <p className="mt-2 text-sm font-medium text-[#475569]">
                  No transfers added
                </p>
                <p className="mt-1 text-xs text-[#94a3b8]">
                  Transfers are optional. You can continue without adding one.
                </p>
              </div>
            )}
          </div>

          {errors.transfers && (
            <p className="mt-3 text-sm text-red-500">{errors.transfers}</p>
          )}
        </section>
      )}

      {/* STEP 6: REVIEW */}
      {step === 5 && (
        <section className="space-y-5">
          <div className={cardClass}>
            <h2 className="text-lg font-bold text-[#263746]">
              Review Package
            </h2>
            <p className="mt-1 text-sm text-[#718096]">
              Check the information before saving.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Duration", `${totalDays} Days / ${totalNights} Nights`],
                ["Destinations", String(destinations.length)],
                ["Rooms", String(passengerRooms.length)],
                ["Passengers", String(totalAdults + totalChildren)],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl bg-slate-50 p-4">
                  <p className="text-xs text-[#718096]">{label}</p>
                  <p className="mt-1 font-bold text-[#263746]">{value}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-3">
              <div className="rounded-xl border border-[#e5ebf1] p-4">
                <p className="font-semibold text-[#263746]">
                  {title || "Untitled package"}
                </p>
                <p className="mt-1 text-sm text-[#718096]">
                  {countries.find((country) => country.id === countryId)?.name}
                  {" · "}
                  {travelDate}
                </p>
                <p className="mt-2 text-sm font-semibold text-[#0879bd]">
                  ₹{Number(price || 0).toLocaleString("en-IN")} · {priceLabel.replaceAll("_", " ")}
                </p>
              </div>

              <div className="rounded-xl border border-[#e5ebf1] p-4">
                <h3 className="mb-3 font-semibold text-[#263746]">
                  Destination plan
                </h3>
                {destinations.map((destination, index) => {
                  const placeName =
                    places.find((place) => place.id === destination.placeId)?.name ??
                    destination.placeName ??
                    "Place";

                  const selectedHotel =
                    hotelQueries[index]?.data?.find(
                      (hotel) => hotel.id === destination.hotelId,
                    )?.hotelName ??
                    destination.hotel?.hotelName ??
                    "No hotel selected";

                  return (
                    <div
                      key={index}
                      className="border-t border-[#edf1f5] py-3 first:border-0"
                    >
                      <p className="text-sm font-semibold text-[#263746]">
                        {index + 1}. {placeName}
                      </p>
                      <p className="mt-1 text-xs text-[#718096]">
                        {destination.checkInDate} to {destination.checkOutDate}
                        {" · "}
                        {nightsBetween(
                          destination.checkInDate,
                          destination.checkOutDate,
                        )}{" "}
                        nights
                      </p>
                      <p className="mt-1 text-xs text-[#718096]">
                        Hotel: {selectedHotel}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="rounded-xl border border-[#e5ebf1] p-4">
                <h3 className="mb-2 font-semibold text-[#263746]">
                  Passenger rooms
                </h3>
                {passengerRooms.map((room, index) => (
                  <p key={index} className="py-1 text-sm text-[#475569]">
                    Room {index + 1}: {room.adults} adults, {room.children} children
                  </p>
                ))}
              </div>

              <div className="rounded-xl border border-[#e5ebf1] p-4">
                <h3 className="mb-2 font-semibold text-[#263746]">
                  Itinerary
                </h3>
                {templateId ? (
                  <p className="text-sm text-[#475569]">
                    Template:{" "}
                    {templates.find((item) => item.id === templateId)?.title}
                  </p>
                ) : (
                  Array.from({ length: totalDays }, (_, index) => {
                    const dayNumber = index + 1;
                    const itinerary = itineraries.find(
                      (item) => item.id === dayAssignments[dayNumber],
                    );

                    return (
                      <p key={dayNumber} className="py-1 text-sm text-[#475569]">
                        Day {dayNumber}: {itinerary?.title ?? "Not selected"}
                      </p>
                    );
                  })
                )}
              </div>

              <div className="rounded-xl border border-[#e5ebf1] p-4">
                <h3 className="mb-2 font-semibold text-[#263746]">
                  Transfers
                </h3>
                {transfers.length ? (
                  transfers.map((transfer, index) => (
                    <p key={index} className="py-1 text-sm text-[#475569]">
                      Day {transfer.dayNumber}: {transfer.pickupLocation} →{" "}
                      {transfer.dropLocation}
                    </p>
                  ))
                ) : (
                  <p className="text-sm text-[#718096]">
                    No transfers added.
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Footer navigation */}
      <div className="flex flex-col-reverse justify-between gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => router.back()}
          disabled={isSubmitting}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#d3dfeb] px-5 text-sm font-semibold text-[#475569] hover:bg-slate-50 disabled:opacity-50"
        >
          Cancel
        </button>

        <div className="flex flex-col-reverse gap-3 sm:flex-row">
          {step > 0 && (
            <button
              type="button"
              onClick={goBack}
              disabled={isSubmitting}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#d3dfeb] px-5 text-sm font-semibold text-[#475569] hover:bg-slate-50"
            >
              <ArrowLeft size={16} />
              Previous
            </button>
          )}

          {step < steps.length - 1 ? (
            <button
              type="button"
              onClick={goNext}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#0879bd] px-6 text-sm font-semibold text-white hover:bg-[#066aa5]"
            >
              Continue
              <ArrowRight size={16} />
            </button>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#ff851b] px-6 text-sm font-semibold text-white hover:bg-[#f4770b] disabled:opacity-50"
            >
              <Check size={17} />
              {isSubmitting
                ? "Saving Package..."
                : initialData
                  ? "Update Package"
                  : "Create Package"}
            </button>
          )}
        </div>
      </div>
    </form>
  );
}
