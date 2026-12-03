"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const hotelVehicleTabs = [
  {
    label: "Hotels",
    href: "/hotels-vehicles/hotels",
  },
  {
    label: "Vehicles",
    href: "/hotels-vehicles/vehicles",
  },
];

export default function HotelsVehiclesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-bold text-[#10243a]">
          Hotels & Vehicles
        </h1>
        <p className="text-sm text-[#718096]">
          Manage hotels and vehicles used across the CRM.
        </p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {hotelVehicleTabs.map((tab) => {
          const isActive = pathname.startsWith(tab.href);

          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium shadow-sm transition-colors ${
                isActive
                  ? "bg-[#0879bd] text-white"
                  : "bg-white text-[#263746] hover:bg-slate-100"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>

      {children}
    </div>
  );
}