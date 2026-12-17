
"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, Plus, Route, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";

import { CustomSelect } from "@/components/ui/custom-select";
import { ToggleSwitch } from "@/components/ui/toggle-switch";

import { PackageDestinationsFields } from "./package-destinations-fields";

import type {
  CreatePackagePayload,
  PackageDetails,
  PackagePriceLabel,
  PackageRoute,
  PackageServiceType,
  PackageDestination,
  PackageStatus,
} from "../types/package.types";

interface PackageFormProps {
  initialData?: PackageDetails;
  isSubmitting: boolean;
  onSubmit: (payload: CreatePackagePayload) => void;
}

const PRICE_LABEL_OPTIONS = [
  { label: "Per Person", value: "PER_PERSON" },
  { label: "Per Couple", value: "PER_COUPLE" },
  { label: "Per Family", value: "PER_FAMILY" },
  { label: "Per Group", value: "PER_GROUP" },
];

const SERVICE_TYPE_OPTIONS = [
  { label: "Complete Package", value: "COMPLETE_PACKAGE" },
  { label: "Land Only", value: "LAND_ONLY" },
];

const EMPTY_ROUTE: PackageRoute = {
  startPoint: "",
  endPoint: "",
  totalDay: 1,
  totalNight: 0,
};

export function PackageForm({
  initialData,
  isSubmitting,
  onSubmit,
}: PackageFormProps) {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priceLabel, setPriceLabel] =
    useState<PackagePriceLabel>("PER_PERSON");
  const [price, setPrice] = useState("");
  const [serviceType, setServiceType] =
    useState<PackageServiceType>("COMPLETE_PACKAGE");
  const [routeDetails, setRouteDetails] =
    useState<PackageRoute[]>([{ ...EMPTY_ROUTE }]);
  const [destinations, setDestinations] =
    useState<PackageDestination[]>([]);
  const [status, setStatus] = useState<PackageStatus>("ACTIVE");
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!initialData) return;

    setTitle(initialData.title ?? "");
    setDescription(initialData.description ?? "");
    setPriceLabel(initialData.priceLabel);
    setPrice(String(initialData.price));
    setServiceType(initialData.serviceType);

    setRouteDetails(
      initialData.routeDetails?.length
        ? initialData.routeDetails
        : [{ ...EMPTY_ROUTE }],
    );

    setDestinations(
      initialData.destinations?.map((destination) => ({
        ...destination,
      })) ?? [],
    );

    setStatus(initialData.status);
  }, [initialData]);

  const updateRoute = (
    index: number,
    field: keyof PackageRoute,
    value: string | number,
  ) => {
    setRouteDetails((previous) =>
      previous.map((route, currentIndex) =>
        currentIndex === index
          ? { ...route, [field]: value }
          : route,
      ),
    );
  };

  const addRoute = () => {
    setRouteDetails((previous) => [
      ...previous,
      { ...EMPTY_ROUTE },
    ]);
  };

  const removeRoute = (index: number) => {
    setRouteDetails((previous) =>
      previous.filter((_, currentIndex) => currentIndex !== index),
    );
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};

    if (!title.trim()) {
      nextErrors.title = "Package title is required";
    }

    if (!price || Number(price) <= 0) {
      nextErrors.price = "Enter a valid package price";
    }

    if (routeDetails.length === 0) {
      nextErrors.routes = "Add at least one route";
    } else {
      routeDetails.forEach((route, index) => {
        if (!route.startPoint.trim() || !route.endPoint.trim()) {
          nextErrors.routes = `Complete the start and end points for route ${index + 1}`;
        }

        if (route.totalDay < 1 || route.totalNight < 0) {
          nextErrors.routes = `Enter valid duration details for route ${index + 1}`;
        }
      });
    }

    if (destinations.length === 0) {
      nextErrors.destinations = "Add at least one destination";
    } else {
      destinations.forEach((destination, index) => {
        if (!destination.destinationName.trim()) {
          nextErrors.destinations = `Enter a name for destination ${index + 1}`;
        }

        if (destination.nights < 0) {
          nextErrors.destinations = "Destination nights cannot be negative";
        }
      });
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validate()) return;

    const payload: CreatePackagePayload = {
      title: title.trim(),
      description: description.trim(),
      priceLabel,
      price: Number(price),
      serviceType,
      routeDetails: routeDetails.map((route) => ({
        ...route,
        startPoint: route.startPoint.trim(),
        endPoint: route.endPoint.trim(),
        totalDay: Number(route.totalDay),
        totalNight: Number(route.totalNight),
      })),
      status,
      destinations: destinations.map((destination, index) => ({
        ...(destination.id ? { id: destination.id } : {}),
        destinationName: destination.destinationName.trim(),
        nights: Number(destination.nights),
        displayOrder: index + 1,
      })),
    };

    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Basic information */}
      <section className="rounded-2xl border border-[#e8edf2] bg-white p-5">
        <h2 className="text-base font-bold text-[#263746]">
          Basic Information
        </h2>

        <p className="mt-1 text-sm text-[#718096]">
          Enter the package details and pricing.
        </p>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium text-[#475569]">
              Package Title <span className="text-red-500">*</span>
            </label>

            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Enter package title"
              className="h-11 w-full rounded-xl border border-[#d3dfeb] px-4 text-sm outline-none transition focus:border-[#168dcc] focus:ring-2 focus:ring-blue-100"
            />

            {errors.title && (
              <p className="mt-1 text-xs text-red-500">{errors.title}</p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium text-[#475569]">
              Description
            </label>

            <textarea
              rows={3}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Describe this package..."
              className="w-full rounded-xl border border-[#d3dfeb] px-4 py-3 text-sm outline-none transition focus:border-[#168dcc] focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#475569]">
              Service Type <span className="text-red-500">*</span>
            </label>

            <CustomSelect
              options={SERVICE_TYPE_OPTIONS}
              value={serviceType}
              onChange={(value) =>
                setServiceType(value as PackageServiceType)
              }
              placeholder="Select service type"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#475569]">
              Price Label <span className="text-red-500">*</span>
            </label>

            <CustomSelect
              options={PRICE_LABEL_OPTIONS}
              value={priceLabel}
              onChange={(value) =>
                setPriceLabel(value as PackagePriceLabel)
              }
              placeholder="Select price label"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#475569]">
              Package Price (₹) <span className="text-red-500">*</span>
            </label>

            <input
              type="number"
              min="1"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
              placeholder="Enter package price"
              className="h-11 w-full rounded-xl border border-[#d3dfeb] px-4 text-sm outline-none transition focus:border-[#168dcc] focus:ring-2 focus:ring-blue-100"
            />

            {errors.price && (
              <p className="mt-1 text-xs text-red-500">{errors.price}</p>
            )}
          </div>

          <div className="flex items-center justify-between rounded-xl border border-[#edf1f5] px-4 py-3">
            <div>
              <p className="text-sm font-medium text-[#263746]">
                Package Status
              </p>
              <p className="mt-0.5 text-xs text-[#94a3b8]">
                Enable or disable this package.
              </p>
            </div>

            <ToggleSwitch
              checked={status === "ACTIVE"}
              onChange={(checked) =>
                setStatus(checked ? "ACTIVE" : "INACTIVE")
              }
              size="sm"
            />
          </div>
        </div>
      </section>

      {/* Route details */}
      <section className="rounded-2xl border border-[#e8edf2] bg-white p-5">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="flex items-center gap-2 text-base font-bold text-[#263746]">
              <Route size={18} className="text-[#0879bd]" />
              Route Details
            </h2>
            <p className="mt-1 text-sm text-[#718096]">
              Add the travel routes included in this package.
            </p>
          </div>

          <button
            type="button"
            onClick={addRoute}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-[#0879bd]/20 px-4 text-sm font-semibold text-[#0879bd] hover:bg-blue-50"
          >
            <Plus size={16} />
            Add Route
          </button>
        </div>

        <div className="mt-5 space-y-4">
          {routeDetails.map((route, index) => (
            <div
              key={index}
              className="rounded-xl border border-[#edf1f5] bg-[#fafcfe] p-4"
            >
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm font-semibold text-[#263746]">
                  Route {index + 1}
                </p>

                {routeDetails.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeRoute(index)}
                    className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#475569]">
                    Start Point
                  </label>
                  <input
                    value={route.startPoint}
                    onChange={(event) =>
                      updateRoute(index, "startPoint", event.target.value)
                    }
                    placeholder="e.g. Bangkok"
                    className="h-11 w-full rounded-xl border border-[#d3dfeb] bg-white px-4 text-sm outline-none focus:border-[#168dcc]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#475569]">
                    End Point
                  </label>
                  <input
                    value={route.endPoint}
                    onChange={(event) =>
                      updateRoute(index, "endPoint", event.target.value)
                    }
                    placeholder="e.g. Phuket"
                    className="h-11 w-full rounded-xl border border-[#d3dfeb] bg-white px-4 text-sm outline-none focus:border-[#168dcc]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#475569]">
                    Total Days
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={route.totalDay}
                    onChange={(event) =>
                      updateRoute(
                        index,
                        "totalDay",
                        Math.max(1, Number(event.target.value)),
                      )
                    }
                    className="h-11 w-full rounded-xl border border-[#d3dfeb] bg-white px-4 text-sm outline-none focus:border-[#168dcc]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#475569]">
                    Total Nights
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={route.totalNight}
                    onChange={(event) =>
                      updateRoute(
                        index,
                        "totalNight",
                        Math.max(0, Number(event.target.value)),
                      )
                    }
                    className="h-11 w-full rounded-xl border border-[#d3dfeb] bg-white px-4 text-sm outline-none focus:border-[#168dcc]"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {errors.routes && (
          <p className="mt-3 text-xs text-red-500">{errors.routes}</p>
        )}
      </section>

      {/* Destinations */}
      <PackageDestinationsFields
        destinations={destinations}
        onChange={setDestinations}
      />

      {errors.destinations && (
        <p className="text-xs text-red-500">{errors.destinations}</p>
      )}

      {/* Footer */}
      <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => router.back()}
          disabled={isSubmitting}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#d3dfeb] px-5 text-sm font-medium text-[#475569] transition hover:bg-slate-50 disabled:opacity-50"
        >
          <ArrowLeft size={16} />
          Cancel
        </button>

        <button
          type="submit"
          disabled={isSubmitting}
          className="h-11 rounded-xl bg-[#ff851b] px-6 text-sm font-semibold text-white transition hover:bg-[#f4770b] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting
            ? "Saving..."
            : initialData
              ? "Update Package"
              : "Create Package"}
        </button>
      </div>
    </form>
  );
}
