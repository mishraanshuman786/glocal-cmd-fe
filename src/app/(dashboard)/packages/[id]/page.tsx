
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
  Hotel,
  Users,
  CheckCircle2,
  Plane,
  Car,
  ChevronRight,
  BedDouble,
  UserRound,
  Baby,
  CalendarCheck,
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

const formatDate = (date?: string | null) => {
  if (!date) return "Not specified";

  const parsed = new Date(`${date.slice(0, 10)}T00:00:00`);

  if (Number.isNaN(parsed.getTime())) return "Not specified";

  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export default function PackageDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const { data, isPending, isError } = usePackage(params.id);

  if (isPending) {
    return (
      <div className="flex min-h-[400px] items-center justify-center rounded-2xl border border-slate-200 bg-white">
        <div className="text-center">
          <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-blue-100 border-t-[#0879bd]" />
          <p className="mt-4 text-sm font-medium text-slate-500">
            Loading package details...
          </p>
        </div>
      </div>
    );
  }

  const item = data?.data;

  if (isError || !item) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
        <PackageIcon className="mx-auto text-slate-300" size={42} />
        <p className="mt-4 font-semibold text-slate-700">
          Package not found
        </p>
        <button
          type="button"
          onClick={() => router.push("/packages")}
          className="mt-4 text-sm font-semibold text-[#0879bd]"
        >
          Back to Packages
        </button>
      </div>
    );
  }

  const rooms = item.passengerRooms ?? [];
  const destinations = item.destinations ?? [];
  const days = item.days ?? [];
  const transfers = item.transfers ?? [];

  const totalAdults = rooms.reduce(
    (total, room) => total + Number(room.adults || 0),
    0,
  );

  const totalChildren = rooms.reduce(
    (total, room) => total + Number(room.children || 0),
    0,
  );

  const totalGuests = totalAdults + totalChildren;

  const active = item.status === "ACTIVE";

  return (
    <div className="space-y-6 pb-10">
      {/* Page header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <button
            type="button"
            onClick={() => router.push("/packages")}
            className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#0879bd]"
          >
            <ArrowLeft size={16} />
            Back to Packages
          </button>

          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-[#10243a]">
              {item.title}
            </h1>

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                active
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {active ? "Active" : "Inactive"}
            </span>
          </div>

          <p className="mt-2 text-sm text-slate-500">
            Package details, travel arrangements and itinerary.
          </p>
        </div>

        <button
          type="button"
          onClick={() => router.push(`/packages/${item.id}/edit`)}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#0879bd] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#066aa5]"
        >
          <Pencil size={16} />
          Edit Package
        </button>
      </div>

      {/* Main content + sticky sidebar */}
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_310px]">

        {/* LEFT CONTENT */}
        <div className="min-w-0 space-y-6">

          {/* Overview hero */}
          <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#075b91] via-[#0879bd] to-[#1598d0] p-6 text-white shadow-sm">
            <div className="absolute -right-12 -top-16 h-56 w-56 rounded-full border-[35px] border-white/10" />
            <div className="absolute -bottom-24 right-28 h-52 w-52 rounded-full bg-white/5" />

            <div className="relative">
              <div className="flex items-center gap-2 text-sm font-medium text-blue-100">
                <PackageIcon size={17} />
                Travel Package
              </div>

              <h2 className="mt-4 max-w-xl text-2xl font-bold">
                {item.title}
              </h2>

              {item.description && (
                <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100">
                  {item.description}
                </p>
              )}

              <div className="mt-6 flex flex-wrap gap-3">
                <div className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-sm">
                  <p className="text-xs text-blue-100">Duration</p>
                  <p className="mt-1 font-semibold">
                    {item.totalDays} Days / {item.totalNights} Nights
                  </p>
                </div>

                <div className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-sm">
                  <p className="text-xs text-blue-100">Destinations</p>
                  <p className="mt-1 font-semibold">
                    {destinations.length} Places
                  </p>
                </div>

                <div className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-sm">
                  <p className="text-xs text-blue-100">Travellers</p>
                  <p className="mt-1 font-semibold">
                    {totalGuests} Guests
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Destinations */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="flex items-center gap-2 font-bold text-[#263746]">
                  <MapPin size={19} className="text-[#0879bd]" />
                  Destinations & Hotels
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Your package travel route and accommodation details
                </p>
              </div>

              <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-[#0879bd]">
                {destinations.length} Stops
              </span>
            </div>

            <div className="mt-6 space-y-0">
              {destinations.length ? (
                destinations.map((destination, index) => (
                  <div key={destination.id ?? index} className="relative flex gap-4 pb-7 last:pb-0">
                    <div className="flex flex-col items-center">
                      <div className="z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-4 border-blue-50 bg-[#0879bd] text-sm font-bold text-white">
                        {index + 1}
                      </div>

                      {index !== destinations.length - 1 && (
                        <div className="absolute bottom-0 left-5 top-10 w-px bg-blue-100" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1 rounded-xl border border-slate-100 bg-slate-50 p-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h3 className="font-bold text-[#263746]">
                            {destination.placeName ?? "Destination"}
                          </h3>

                          <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                            <CalendarDays size={13} />
                            {formatDate(destination.checkInDate)}
                            <ChevronRight size={12} />
                            {formatDate(destination.checkOutDate)}
                          </p>
                        </div>

                        <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-[#0879bd]">
                          {destination.nights ?? 0} Nights
                        </span>
                      </div>

                      <div className="mt-4 flex items-start gap-3 border-t border-slate-200 pt-4">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#0879bd] shadow-sm">
                          <Hotel size={17} />
                        </div>

                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                            Accommodation
                          </p>
                          <p className="mt-1 text-sm font-semibold text-slate-700">
                            {destination.hotel?.hotelName ??
                              "No hotel assigned"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="py-6 text-center text-sm text-slate-400">
                  No destinations added.
                </p>
              )}
            </div>
          </section>

          {/* Passenger rooms */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div>
              <h2 className="flex items-center gap-2 font-bold text-[#263746]">
                <Users size={19} className="text-[#0879bd]" />
                Passenger & Room Details
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Room allocation and passenger breakdown
              </p>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {rooms.map((room, index) => (
                <div
                  key={room.id ?? index}
                  className="rounded-xl border border-slate-100 bg-slate-50 p-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#0879bd] shadow-sm">
                      <BedDouble size={18} />
                    </div>
                    <span className="text-xs font-semibold text-slate-400">
                      ROOM {room.roomNumber}
                    </span>
                  </div>

                  <div className="mt-4 flex gap-5">
                    <div>
                      <p className="flex items-center gap-1.5 text-xs text-slate-500">
                        <UserRound size={13} />
                        Adults
                      </p>
                      <p className="mt-1 text-lg font-bold text-[#263746]">
                        {room.adults}
                      </p>
                    </div>

                    <div>
                      <p className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Baby size={13} />
                        Children
                      </p>
                      <p className="mt-1 text-lg font-bold text-[#263746]">
                        {room.children}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {!rooms.length && (
                <p className="text-sm text-slate-400">
                  No passenger rooms configured.
                </p>
              )}
            </div>
          </section>

          {/* Itineraries */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div>
              <h2 className="flex items-center gap-2 font-bold text-[#263746]">
                <CalendarCheck size={19} className="text-[#0879bd]" />
                Day-wise Itinerary
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Activities and sightseeing planned for each day
              </p>
            </div>

            <div className="mt-5 space-y-4">
              {days.length ? (
                days.map((day) => (
                  <div
                    key={day.id}
                    className="overflow-hidden rounded-xl border border-slate-100"
                  >
                    <div className="flex items-center gap-3 bg-blue-50/70 px-4 py-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0879bd] text-sm font-bold text-white">
                        {day.dayNumber}
                      </span>

                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-[#0879bd]">
                          Day {day.dayNumber}
                        </p>
                        <h3 className="truncate font-bold text-[#263746]">
                          {day.itinerarySnapshot?.title ?? "Itinerary"}
                        </h3>
                      </div>
                    </div>

                    <div className="p-4">
                      {day.itinerarySnapshot?.description && (
                        <p className="mb-4 text-sm leading-6 text-slate-500">
                          {day.itinerarySnapshot.description}
                        </p>
                      )}

                      <div className="space-y-3">
                        {day.itinerarySnapshot?.activities?.map(
                          (activity, index) => (
                            <div
                              key={activity.id ?? index}
                              className="flex gap-3"
                            >
                              <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                                <CheckCircle2 size={14} />
                              </div>

                              <div>
                                <p className="text-sm font-semibold text-slate-700">
                                  {activity.title}
                                </p>

                                {activity.description && (
                                  <p className="mt-1 text-xs text-slate-500">
                                    {activity.description}
                                  </p>
                                )}
                              </div>
                            </div>
                          ),
                        )}

                        {!day.itinerarySnapshot?.activities?.length && (
                          <p className="text-xs text-slate-400">
                            No activities listed.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="py-5 text-center text-sm text-slate-400">
                  No itineraries assigned yet.
                </p>
              )}
            </div>
          </section>

          {/* Transfers */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div>
              <h2 className="flex items-center gap-2 font-bold text-[#263746]">
                <Car size={19} className="text-[#0879bd]" />
                Package Transfers
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Transportation and pickup arrangements
              </p>
            </div>

            <div className="mt-5 space-y-3">
              {transfers.length ? (
                transfers.map((transfer) => (
                  <div
                    key={transfer.id}
                    className="rounded-xl border border-slate-100 bg-slate-50 p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-md bg-white px-3 py-1.5 text-xs font-bold text-[#0879bd] shadow-sm">
                        DAY {transfer.dayNumber}
                      </span>
                      <Car size={17} className="text-slate-400" />
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                          Pickup
                        </p>
                        <p className="mt-1 text-sm font-semibold text-slate-700">
                          {transfer.pickupLocation}
                        </p>
                      </div>

                      <ChevronRight className="shrink-0 text-[#0879bd]" size={18} />

                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                          Drop
                        </p>
                        <p className="mt-1 text-sm font-semibold text-slate-700">
                          {transfer.dropLocation}
                        </p>
                      </div>
                    </div>

                    {transfer.description && (
                      <p className="mt-3 border-t border-slate-200 pt-3 text-xs text-slate-500">
                        {transfer.description}
                      </p>
                    )}
                  </div>
                ))
              ) : (
                <p className="py-5 text-center text-sm text-slate-400">
                  No transfers assigned yet.
                </p>
              )}
            </div>
          </section>
        </div>

        {/* RIGHT STICKY SIDEBAR */}
        <aside className="space-y-5 lg:sticky lg:top-6">

          {/* Price card */}
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="bg-gradient-to-r from-[#0879bd] to-[#1196d0] p-5 text-white">
              <p className="text-sm font-medium text-blue-100">
                Package Price
              </p>

              <div className="mt-2 flex items-center gap-1">
                <IndianRupee size={23} />
                <span className="text-3xl font-bold tracking-tight">
                  {Number(item.price).toLocaleString("en-IN")}
                </span>
              </div>

              <p className="mt-2 text-xs text-blue-100">
                {PRICE_LABELS[item.priceLabel] ?? item.priceLabel}
              </p>
            </div>

            <div className="space-y-4 p-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Service Type</span>
                <span className="font-semibold text-slate-700">
                  {SERVICE_LABELS[item.serviceType] ?? item.serviceType}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Status</span>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                    active
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {active ? "Active" : "Inactive"}
                </span>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => router.push(`/packages/${item.id}/edit`)}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#0879bd] text-sm font-semibold text-white transition hover:bg-[#066aa5]"
                >
                  <Pencil size={16} />
                  Edit Package
                </button>
              </div>
            </div>
          </section>

          {/* Travel information */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-bold text-[#263746]">
              Travel Information
            </h3>

            <div className="mt-5 space-y-5">
              <div className="flex gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0879bd]">
                  <CalendarDays size={17} />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Travel Date</p>
                  <p className="mt-1 text-sm font-semibold text-slate-700">
                    {formatDate(item.travelDate)}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0879bd]">
                  <Clock size={17} />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Package Duration</p>
                  <p className="mt-1 text-sm font-semibold text-slate-700">
                    {item.totalDays} Days / {item.totalNights} Nights
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0879bd]">
                  <MapPin size={17} />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Destinations</p>
                  <p className="mt-1 text-sm font-semibold text-slate-700">
                    {destinations.length} Places
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0879bd]">
                  <Plane size={17} />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Travel Type</p>
                  <p className="mt-1 text-sm font-semibold text-slate-700">
                    {SERVICE_LABELS[item.serviceType] ?? item.serviceType}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Passenger summary */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-bold text-[#263746]">
              Passenger Summary
            </h3>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-blue-50 p-3">
                <p className="text-xs text-slate-500">Adults</p>
                <p className="mt-1 text-xl font-bold text-[#0879bd]">
                  {totalAdults}
                </p>
              </div>

              <div className="rounded-xl bg-orange-50 p-3">
                <p className="text-xs text-slate-500">Children</p>
                <p className="mt-1 text-xl font-bold text-orange-600">
                  {totalChildren}
                </p>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
              <span className="text-sm text-slate-500">Total Guests</span>
              <span className="font-bold text-[#263746]">
                {totalGuests}
              </span>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <span className="text-sm text-slate-500">Total Rooms</span>
              <span className="font-bold text-[#263746]">
                {rooms.length}
              </span>
            </div>
          </section>

          {/* Quick statistics */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-bold text-[#263746]">
              Package Configuration
            </h3>

            <div className="mt-4 space-y-3">
              {[
                {
                  label: "Destinations",
                  value: destinations.length,
                  icon: MapPin,
                },
                {
                  label: "Hotels Assigned",
                  value: destinations.filter((destination) => destination.hotel).length,
                  icon: Hotel,
                },
                {
                  label: "Itinerary Days",
                  value: days.length,
                  icon: CalendarCheck,
                },
                {
                  label: "Transfers",
                  value: transfers.length,
                  icon: Car,
                },
              ].map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.label}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <Icon size={15} />
                      {stat.label}
                    </div>
                    <span className="text-sm font-bold text-[#263746]">
                      {stat.value}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
