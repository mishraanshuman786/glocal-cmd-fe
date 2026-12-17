
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  CalendarDays,
  CarFront,
  CheckCircle2,
  ClipboardList,
  Clock3,
  Hotel,
  MapPin,
  Settings2,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

import { useAuth } from "@/features/auth/context/auth-context";

const modules = [
  {
    title: "Authentication",
    description: "Login, session refresh and protected routes",
    icon: ShieldCheck,
    status: "Completed",
    color: "blue",
  },
  {
    title: "Master Management",
    description: "States, districts, itineraries and reference data",
    icon: Settings2,
    status: "In Progress",
    color: "orange",
    href: "/masters/states",
  },
  {
    title: "Hotels",
    description: "Manage hotel details and availability records",
    icon: Hotel,
    status: "Completed",
    color: "blue",
    href: "/hotels-vehicles/hotels",
  },
  {
    title: "Vehicles",
    description: "Manage vehicles, operators and travel rates",
    icon: CarFront,
    status: "Completed",
    color: "blue",
    href: "/hotels-vehicles/vehicles",
  },
  {
    title: "Itineraries",
    description: "Manage travel plans and itinerary information",
    icon: MapPin,
    status: "Completed",
    color: "blue",
    href: "/masters/itineraries",
  },
  {
    title: "Enquiry Management",
    description: "Build the enquiry and lead management workflow",
    icon: ClipboardList,
    status: "Upcoming",
    color: "gray",
  },
];

const quickLinks = [
  {
    title: "Manage Hotels",
    description: "Add and update hotel information",
    href: "/hotels-vehicles/hotels",
    icon: Hotel,
  },
  {
    title: "Manage Vehicles",
    description: "View vehicles and operator details",
    href: "/hotels-vehicles/vehicles",
    icon: CarFront,
  },
  {
    title: "Master Data",
    description: "Manage states and other reference data",
    href: "/masters/states",
    icon: Settings2,
  },
  {
    title: "Itineraries",
    description: "Manage travel itineraries",
    href: "/masters/itineraries",
    icon: MapPin,
  },
  {
    title:"Itinerary Templates",
  description: "Manage travel itineraries templates",
  href: "/masters/itinerary-templates",
  icon: CalendarDays,
}
];

export default function DashboardPage() {
  const { user } = useAuth();

  const [greeting, setGreeting] = useState("Welcome back");
  const [today, setToday] = useState("");

  useEffect(() => {
    const now = new Date();
    const hour = now.getHours();

    if (hour < 12) {
      setGreeting("Good morning");
    } else if (hour < 17) {
      setGreeting("Good afternoon");
    } else {
      setGreeting("Good evening");
    }

    setToday(
      new Intl.DateTimeFormat("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(now),
    );
  }, []);

  const displayName = user?.email
    ? user.email.split("@")[0].replace(/[._-]/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase())
    : "Admin";

  const roleName = user?.roleName
    ? user.roleName.replace(/_/g, " ")
    : "User";

  const completedCount = modules.filter(
    (module) => module.status === "Completed",
  ).length;

  return (
    <main className="min-h-screen space-y-7 bg-[#f5f8fc] p-4 sm:p-6 lg:p-8">
      {/* Welcome section */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#075d96] via-[#0879bd] to-[#1595cf] p-6 text-white shadow-sm sm:p-8">
        <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />
        <div className="pointer-events-none absolute -bottom-32 right-48 h-64 w-64 rounded-full border-[30px] border-white/10" />

        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/90">
              <Sparkles size={14} />
              Glocal Holiday CRM
            </div>

            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {greeting}, {displayName}!
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-blue-50 sm:text-base">
              Welcome to your workspace. Here's an overview of
              what has been built so far and what's coming next.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-blue-100 sm:text-sm">
              <span className="flex items-center gap-2">
                <CalendarDays size={15} />
                {today || "Your CRM workspace"}
              </span>

              <span className="flex items-center gap-2">
                <ShieldCheck size={15} />
                {roleName}
              </span>
            </div>
          </div>

          <div className="flex h-20 w-20 shrink-0 items-center justify-center self-start rounded-2xl border border-white/20 bg-white/10 text-3xl font-bold text-white shadow-sm lg:self-center">
            {displayName.charAt(0).toUpperCase()}
          </div>
        </div>
      </section>

      {/* Overview cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <OverviewCard
          title="Modules Built"
          value={String(completedCount)}
          description="Successfully implemented"
          icon={CheckCircle2}
          iconClass="bg-emerald-50 text-emerald-600"
        />

        <OverviewCard
          title="In Progress"
          value={String(
            modules.filter((m) => m.status === "In Progress").length,
          )}
          description="Currently being developed"
          icon={Clock3}
          iconClass="bg-orange-50 text-[#f28a24]"
        />

        <OverviewCard
          title="Upcoming"
          value={String(
            modules.filter((m) => m.status === "Upcoming").length,
          )}
          description="Planned for development"
          icon={ClipboardList}
          iconClass="bg-purple-50 text-purple-600"
        />

        <OverviewCard
          title="Account Status"
          value="Active"
          description="You are successfully logged in"
          icon={ShieldCheck}
          iconClass="bg-blue-50 text-[#0879bd]"
        />
      </section>

      {/* Development progress */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="rounded-2xl border border-[#e5edf4] bg-white p-5 shadow-sm sm:p-6 xl:col-span-2">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-[#263746]">
                Development Progress
              </h2>
              <p className="mt-1 text-sm text-[#8998a7]">
                Overview of the CRM modules
              </p>
            </div>

            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#0879bd]">
              Project Overview
            </span>
          </div>

          <div className="space-y-3">
            {modules.map((module) => {
              const Icon = module.icon;

              const statusStyles = {
                Completed: "bg-emerald-50 text-emerald-700",
                "In Progress": "bg-orange-50 text-orange-700",
                Upcoming: "bg-gray-100 text-gray-500",
              };

              return (
                <div
                  key={module.title}
                  className="flex flex-col gap-3 rounded-xl border border-[#edf1f5] p-4 transition hover:border-[#cbddeb] sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        module.color === "blue"
                          ? "bg-blue-50 text-[#0879bd]"
                          : module.color === "orange"
                            ? "bg-orange-50 text-[#f28a24]"
                            : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      <Icon size={19} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#34495b]">
                        {module.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#8998a7]">
                        {module.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 sm:justify-end">
                    <span
                      className={`whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-semibold ${
                        statusStyles[
                          module.status as keyof typeof statusStyles
                        ]
                      }`}
                    >
                      {module.status}
                    </span>

                    {module.href && (
                      <Link
                        href={module.href}
                        aria-label={`Open ${module.title}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-[#8998a7] transition hover:bg-blue-50 hover:text-[#0879bd]"
                      >
                        <ArrowUpRight size={17} />
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Account card */}
        <div className="flex flex-col rounded-2xl border border-[#e5edf4] bg-white p-5 shadow-sm sm:p-6">
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#0879bd]">
              <Users size={21} />
            </div>

            <h2 className="mt-4 text-lg font-semibold text-[#263746]">
              Your Account
            </h2>

            <p className="mt-1 text-sm text-[#8998a7]">
              Logged-in user information
            </p>
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-[#9aa8b5]">
                Display Name
              </p>
              <p className="mt-1 text-sm font-semibold text-[#34495b]">
                {displayName}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-[#9aa8b5]">
                Email Address
              </p>
              <p className="mt-1 break-all text-sm font-medium text-[#34495b]">
                {user?.email || "Not available"}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-[#9aa8b5]">
                Role
              </p>
              <span className="mt-1 inline-flex rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-[#0879bd]">
                {roleName}
              </span>
            </div>
          </div>

          <div className="mt-auto pt-6">
            <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-xs font-medium text-emerald-700">
              <CheckCircle2 size={16} />
              Authentication successful
            </div>
          </div>
        </div>
      </section>

      {/* Quick access */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-[#263746]">
            Quick Access
          </h2>
          <p className="mt-1 text-sm text-[#8998a7]">
            Quickly navigate to your developed modules
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {quickLinks.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                href={item.href}
                className="group flex items-center justify-between rounded-2xl border border-[#e5edf4] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#b9d9ed] hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf5fc] text-[#0879bd] transition group-hover:bg-[#0879bd] group-hover:text-white">
                    <Icon size={20} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-[#34495b]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#8998a7]">
                      {item.description}
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  size={17}
                  className="shrink-0 text-[#a6b3bf] transition group-hover:text-[#0879bd]"
                />
              </Link>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#e5edf4] pt-5 text-center text-xs text-[#9aa8b5]">
        Glocal Holiday CRM · Your travel business management workspace
      </footer>
    </main>
  );
}

function OverviewCard({
  title,
  value,
  description,
  icon: Icon,
  iconClass,
}: {
  title: string;
  value: string;
  description: string;
  icon: React.ElementType;
  iconClass: string;
}) {
  return (
    <div className="rounded-2xl border border-[#e5edf4] bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-[#8998a7]">
            {title}
          </p>
          <h3 className="mt-2 text-2xl font-bold text-[#263746]">
            {value}
          </h3>
          <p className="mt-1 text-xs text-[#9aa8b5]">
            {description}
          </p>
        </div>

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconClass}`}
        >
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}
