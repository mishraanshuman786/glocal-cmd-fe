
"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";

import { CustomSelect } from "@/components/ui/custom-select";
import { useAutoScrollFocus } from "@/hooks/use-auto-scroll-focus";
import { PackageRouteFields } from "./package-route-fields";

import type {
  CreatePackagePayload,
  Package,
  PackagePriceLabel,
  PackageRoute,
} from "../types/package.types";

interface PackageFormProps {
  initialPackage?: Package | null;
  isSubmitting: boolean;
  onSubmit: (payload: CreatePackagePayload) => void;
}

const PRICE_LABEL_OPTIONS = [
  { label: "Per Person", value: "PER_PERSON" },
  { label: "Per Couple", value: "PER_COUPLE" },
  { label: "Per Family", value: "PER_FAMILY" },
  { label: "Per Group", value: "PER_GROUP" },
];

const EMPTY_ROUTE: PackageRoute = {
  startPoint: "",
  endPoint: "",
  totalDay: 1,
  totalNight: 0,
};

const inputClass =
  "h-11 w-full rounded-xl border border-[#d3dfeb] bg-[#f8fafc] px-3.5 text-sm text-[#263746] outline-none transition focus:border-[#1685c7] focus:ring-2 focus:ring-[#1685c7]/10 disabled:opacity-60";

const labelClass =
  "mb-1.5 block text-sm font-medium text-[#64748b]";

export function PackageForm({
  initialPackage = null,
  isSubmitting,
  onSubmit,
}: PackageFormProps) {
  const [title, setTitle] = useState("");
  const [priceLabel, setPriceLabel] =
    useState<PackagePriceLabel>("PER_PERSON");
  const [price, setPrice] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [routes, setRoutes] = useState<PackageRoute[]>([
    { ...EMPTY_ROUTE },
  ]);

  const { scrollTo, cancelScroll } = useAutoScrollFocus({
    behavior: "smooth",
    block: "center",
  });

  useEffect(() => {
    if (initialPackage) {
      setTitle(initialPackage.title);
      setPriceLabel(initialPackage.priceLabel);
      setPrice(String(initialPackage.price));
      setIsActive(initialPackage.isActive);

      setRoutes(
        initialPackage.routeDetails?.length
          ? initialPackage.routeDetails.map((route) => ({
              ...route,
            }))
          : [{ ...EMPTY_ROUTE }],
      );
    } else {
      setTitle("");
      setPriceLabel("PER_PERSON");
      setPrice("");
      setIsActive(true);
      setRoutes([{ ...EMPTY_ROUTE }]);
    }

    cancelScroll();
  }, [initialPackage, cancelScroll]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const payload: CreatePackagePayload = {
      title: title.trim(),
      priceLabel,
      price: Number(price),
      isActive,
      routeDetails: routes.map((route) => ({
        startPoint: route.startPoint.trim(),
        endPoint: route.endPoint.trim(),
        totalDay: Number(route.totalDay),
        totalNight: Number(route.totalNight),
      })),
    };

    onSubmit(payload);
  };

  const isInvalid =
    !title.trim() ||
    !price ||
    !Number.isFinite(Number(price)) ||
    Number(price) <= 0 ||
    routes.length === 0 ||
    routes.some(
      (route) =>
        !route.startPoint.trim() ||
        !route.endPoint.trim() ||
        !Number.isInteger(Number(route.totalDay)) ||
        Number(route.totalDay) < 1 ||
        !Number.isInteger(Number(route.totalNight)) ||
        Number(route.totalNight) < 0,
    );

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-[#142b40]">
            {initialPackage ? "Update Package" : "Create Package"}
          </h1>

          <p className="mt-1 text-sm text-[#718096]">
            {initialPackage
              ? "Update package information and its route details."
              : "Add a package and configure one or more routes."}
          </p>
        </div>

        <Link
          href="/masters/packages"
          className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-xl border border-[#d3dfeb] px-4 text-sm font-medium text-[#64748b] transition hover:bg-[#f8fafc] sm:self-auto"
        >
          <ArrowLeft size={16} />
          Back to Packages
        </Link>
      </div>

      {/* Package Information */}
      <div className="overflow-visible rounded-[20px] border border-[#e5eaf0] border-t-4 border-t-[#ff851b] bg-white shadow-sm">
        <div className="border-b border-[#e5eaf0] px-5 py-4">
          <h2 className="text-lg font-bold text-[#142b40]">
            Package Information
          </h2>

          <p className="mt-1 text-sm text-[#718096]">
            Enter the package title and pricing information.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className={labelClass}>
              Package Title <span className="text-red-500">*</span>
            </label>

            <input
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g. Rajasthan Tour Package"
              maxLength={150}
              required
              disabled={isSubmitting}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>
              Price Label <span className="text-red-500">*</span>
            </label>

            <CustomSelect
              options={PRICE_LABEL_OPTIONS}
              value={priceLabel}
              onChange={(value) =>
                setPriceLabel(value as PackagePriceLabel)
              }
              placeholder="Select price label"
              disabled={isSubmitting}
              ariaLabel="Select package price label"
            />
          </div>

          <div>
            <label className={labelClass}>
              Price (₹) <span className="text-red-500">*</span>
            </label>

            <input
              type="number"
              min="0.01"
              step="0.01"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
              placeholder="Enter package price"
              required
              disabled={isSubmitting}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Status</label>

            <CustomSelect
              options={[
                { label: "Active", value: "ACTIVE" },
                { label: "Inactive", value: "INACTIVE" },
              ]}
              value={isActive ? "ACTIVE" : "INACTIVE"}
              onChange={(value) => setIsActive(value === "ACTIVE")}
              placeholder="Select status"
              disabled={isSubmitting}
              ariaLabel="Select package status"
            />
          </div>
        </div>
      </div>

      {/* Dynamic Route Details */}
      <PackageRouteFields
        routes={routes}
        onChange={setRoutes}
        disabled={isSubmitting}
        onAddRouteScroll={scrollTo}
        onCancelScroll={cancelScroll}
      />

      {/* Actions */}
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Link
          href="/masters/packages"
          className="flex h-11 items-center justify-center rounded-xl border border-[#d3dfeb] px-6 text-sm font-medium text-[#64748b] transition hover:bg-[#f8fafc]"
        >
          Cancel
        </Link>

        <button
          type="submit"
          disabled={isSubmitting || isInvalid}
          className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#ff851b] px-6 text-sm font-semibold text-[#111827] transition hover:bg-[#f4770b] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Save size={17} />

          {isSubmitting
            ? "Saving..."
            : initialPackage
              ? "Update Package"
              : "Save Package"}
        </button>
      </div>
    </form>
  );
}
