
"use client";

import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  MapPin,
  Pencil,
  IndianRupee,
  Package as PackageIcon,
} from "lucide-react";

import { usePackage } from "@/features/operations/packages/hooks/use-packages";

const PRICE_LABELS: Record<string, string> = {
  PER_PERSON: "Per Person",
  PER_COUPLE: "Per Couple",
  PER_FAMILY: "Per Family",
  PER_GROUP: "Per Group",
};

const SERVICE_LABELS: Record<string, string> = {
  COMPLETE_PACKAGE: "Complete Package",
  LAND_ONLY: "Land Only",
};

export default function PackageDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const { data, isPending, isError } = usePackage(params.id);

  if (isPending) {
    return (
      <div className="rounded-2xl border border-[#e8edf2] bg-white p-10 text-center text-sm text-[#718096]">
        Loading package...
      </div>
    );
  }

  const item = data?.data;

  if (isError || !item) {
    return (
      <div className="rounded-2xl border border-[#e8edf2] bg-white p-10 text-center">
        <p className="font-semibold text-[#263746]">
          Package not found
        </p>

        <button
          type="button"
          onClick={() => router.push("/packages")}
          className="mt-3 text-sm font-semibold text-[#0879bd]"
        >
          Back to Packages
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <button
            type="button"
            onClick={() => router.push("/packages")}
            className="mb-3 inline-flex items-center gap-2 text-sm text-[#718096] hover:text-[#0879bd]"
          >
            <ArrowLeft size={16} />
            Back to Packages
          </button>

          <h1 className="text-2xl font-bold text-[#10243a]">
            {item.title}
          </h1>

          <p className="mt-1 text-sm text-[#718096]">
            Package details and configuration.
          </p>
        </div>

        <button
          type="button"
          onClick={() => router.push(`/packages/${item.id}/edit`)}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#0879bd] px-5 text-sm font-semibold text-white transition hover:bg-[#066aa5]"
        >
          <Pencil size={16} />
          Edit Package
        </button>
      </div>

      {/* Overview */}
      <section className="rounded-2xl border border-[#e8edf2] bg-white p-5">
        <div className="flex items-center gap-2">
          <PackageIcon size={19} className="text-[#0879bd]" />
          <h2 className="font-bold text-[#263746]">
            Package Overview
          </h2>
        </div>

        {item.description && (
          <p className="mt-3 text-sm leading-6 text-[#718096]">
            {item.description}
          </p>
        )}

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs text-[#718096]">Package Price</p>
            <p className="mt-1 flex items-center gap-1 text-lg font-bold text-[#263746]">
              <IndianRupee size={17} />
              {Number(item.price).toLocaleString("en-IN")}
            </p>
            <p className="mt-1 text-xs text-[#94a3b8]">
              {PRICE_LABELS[item.priceLabel] ?? item.priceLabel}
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs text-[#718096]">Duration</p>
            <p className="mt-1 flex items-center gap-1 text-lg font-bold text-[#263746]">
              <CalendarDays size={17} />
              {item.totalDays} Days
            </p>
            <p className="mt-1 text-xs text-[#94a3b8]">
              {item.totalNights} Nights
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs text-[#718096]">Service Type</p>
            <p className="mt-1 text-base font-bold text-[#263746]">
              {SERVICE_LABELS[item.serviceType] ?? item.serviceType}
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs text-[#718096]">Status</p>
            <span
              className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                item.status === "ACTIVE"
                  ? "bg-green-50 text-green-700"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {item.status === "ACTIVE" ? "Active" : "Inactive"}
            </span>
          </div>
        </div>
      </section>

      {/* Routes */}
      <section className="rounded-2xl border border-[#e8edf2] bg-white p-5">
        <h2 className="flex items-center gap-2 font-bold text-[#263746]">
          <MapPin size={18} className="text-[#0879bd]" />
          Routes
        </h2>

        <div className="mt-4 space-y-3">
          {item.routeDetails?.length ? (
            item.routeDetails.map((route, index) => (
              <div
                key={index}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-4"
              >
                <div>
                  <p className="font-semibold text-[#263746]">
                    {route.startPoint}{" "}
                    <span className="text-[#0879bd]">→</span>{" "}
                    {route.endPoint}
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-[#718096]">
                    <Clock size={13} />
                    {route.totalDay} Days / {route.totalNight} Nights
                  </p>
                </div>

                <span className="text-xs font-medium text-[#0879bd]">
                  Route {index + 1}
                </span>
              </div>
            ))
          ) : (
            <p className="text-sm text-[#94a3b8]">
              No routes added.
            </p>
          )}
        </div>
      </section>

      {/* Destinations */}
      <section className="rounded-2xl border border-[#e8edf2] bg-white p-5">
        <h2 className="flex items-center gap-2 font-bold text-[#263746]">
          <MapPin size={18} className="text-[#0879bd]" />
          Destinations
        </h2>

        <div className="mt-4 space-y-3">
          {item.destinations?.length ? (
            item.destinations.map((destination, index) => (
              <div
                key={destination.id ?? index}
                className="flex items-center justify-between rounded-xl bg-slate-50 p-4"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-[#0879bd]">
                    {index + 1}
                  </span>
                  <p className="font-medium text-[#263746]">
                    {destination.destinationName}
                  </p>
                </div>

                <span className="text-sm text-[#718096]">
                  {destination.nights} Nights
                </span>
              </div>
            ))
          ) : (
            <p className="text-sm text-[#94a3b8]">
              No destinations added.
            </p>
          )}
        </div>
      </section>

      {/* Assigned itineraries */}
      <section className="rounded-2xl border border-[#e8edf2] bg-white p-5">
        <h2 className="font-bold text-[#263746]">
          Day-wise Itineraries
        </h2>

        <div className="mt-4 space-y-3">
          {item.days?.length ? (
            item.days.map((day) => (
              <div
                key={day.id}
                className="rounded-xl border border-[#edf1f5] p-4"
              >
                <p className="font-semibold text-[#263746]">
                  Day {day.dayNumber}:{" "}
                  {day.itinerarySnapshot?.title ?? "Itinerary"}
                </p>

                {day.itinerarySnapshot?.description && (
                  <p className="mt-1 text-sm text-[#718096]">
                    {day.itinerarySnapshot.description}
                  </p>
                )}

                <div className="mt-3 space-y-2">
                  {day.itinerarySnapshot?.activities?.map((activity) => (
                    <div
                      key={activity.id}
                      className="rounded-lg bg-slate-50 px-3 py-2"
                    >
                      <p className="text-sm font-medium text-[#263746]">
                        {activity.title}
                      </p>

                      {activity.description && (
                        <p className="mt-1 text-xs text-[#718096]">
                          {activity.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-[#94a3b8]">
              No itineraries assigned yet.
            </p>
          )}
        </div>
      </section>

      {/* Transfers */}
      <section className="rounded-2xl border border-[#e8edf2] bg-white p-5">
        <h2 className="font-bold text-[#263746]">
          Package Transfers
        </h2>

        <div className="mt-4 space-y-3">
          {item.transfers?.length ? (
            item.transfers.map((transfer) => (
              <div
                key={transfer.id}
                className="rounded-xl bg-slate-50 p-4"
              >
                <p className="font-semibold text-[#263746]">
                  Day {transfer.dayNumber}
                </p>

                <p className="mt-1 text-sm text-[#475569]">
                  {transfer.pickupLocation}{" "}
                  <span className="text-[#0879bd]">→</span>{" "}
                  {transfer.dropLocation}
                </p>

                {transfer.description && (
                  <p className="mt-1 text-xs text-[#718096]">
                    {transfer.description}
                  </p>
                )}
              </div>
            ))
          ) : (
            <p className="text-sm text-[#94a3b8]">
              No transfers assigned yet.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
