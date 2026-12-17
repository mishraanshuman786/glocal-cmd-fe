
"use client";

import { Plus, Trash2 } from "lucide-react";

import type { PackageRoute } from "../types/package.types";

interface PackageRouteFieldsProps {
  routes: PackageRoute[];
  onChange: (routes: PackageRoute[]) => void;
  disabled?: boolean;
  onAddRouteScroll: (type: string, id: string) => void;
  onCancelScroll: () => void;
}

const inputClass =
  "h-11 w-full rounded-xl border border-[#d3dfeb] bg-[#f8fafc] px-3.5 text-sm text-[#263746] outline-none transition focus:border-[#1685c7] focus:ring-2 focus:ring-[#1685c7]/10 disabled:opacity-60";

const labelClass =
  "mb-1.5 block text-sm font-medium text-[#64748b]";

export function PackageRouteFields({
  routes,
  onChange,
  disabled = false,
  onAddRouteScroll,
  onCancelScroll,
}: PackageRouteFieldsProps) {
  const updateRoute = (
    index: number,
    field: keyof PackageRoute,
    value: string,
  ) => {
    const updatedRoutes = [...routes];

    updatedRoutes[index] = {
      ...updatedRoutes[index],
      [field]:
        field === "totalDay" || field === "totalNight"
          ? Number(value)
          : value,
    };

    onChange(updatedRoutes);
  };

  const addRoute = () => {
    const newIndex = routes.length;
    const newRouteId = `package-route-${newIndex}`;

    onAddRouteScroll("package-route", newRouteId);

    onChange([
      ...routes,
      {
        startPoint: "",
        endPoint: "",
        totalDay: 1,
        totalNight: 0,
      },
    ]);
  };

  const removeRoute = (index: number) => {
    onCancelScroll();

    onChange(routes.filter((_, routeIndex) => routeIndex !== index));
  };

  return (
    <div className="overflow-visible rounded-[20px] border border-[#e5eaf0] border-t-4 border-t-[#0879bd] bg-white shadow-sm">
      {/* Header */}
      <div className="border-b border-[#e5eaf0] px-5 py-4">
        <h2 className="text-lg font-bold text-[#142b40]">
          Route Details
        </h2>

        <p className="mt-1 text-sm text-[#718096]">
          Add one or more routes for this package.
        </p>
      </div>

      {/* Route rows */}
      <div className="space-y-4 p-5">
        {routes.map((route, index) => {
          const routeId = `package-route-${index}`;

          return (
            <div
              key={routeId}
              data-scroll-type="package-route"
              data-scroll-id={routeId}
              className="rounded-xl border border-[#e5eaf0] bg-[#fbfdff] p-4"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#142b40]">
                  Route {index + 1}
                </h3>

                <button
                  type="button"
                  onClick={() => removeRoute(index)}
                  disabled={disabled || routes.length === 1}
                  title={
                    routes.length === 1
                      ? "At least one route is required"
                      : "Remove route"
                  }
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-red-500 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {/* Start Point */}
                <div>
                  <label className={labelClass}>
                    Start Point <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="text"
                    value={route.startPoint}
                    onChange={(event) =>
                      updateRoute(index, "startPoint", event.target.value)
                    }
                    placeholder="e.g. Delhi"
                    disabled={disabled}
                    required
                    data-scroll-focus
                    className={inputClass}
                  />
                </div>

                {/* End Point */}
                <div>
                  <label className={labelClass}>
                    End Point <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="text"
                    value={route.endPoint}
                    onChange={(event) =>
                      updateRoute(index, "endPoint", event.target.value)
                    }
                    placeholder="e.g. Shimla"
                    disabled={disabled}
                    required
                    className={inputClass}
                  />
                </div>

                {/* Total Days */}
                <div>
                  <label className={labelClass}>
                    Total Days <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="number"
                    min="1"
                    step="1"
                    value={route.totalDay}
                    onChange={(event) =>
                      updateRoute(index, "totalDay", event.target.value)
                    }
                    disabled={disabled}
                    required
                    className={inputClass}
                  />
                </div>

                {/* Total Nights */}
                <div>
                  <label className={labelClass}>
                    Total Nights <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={route.totalNight}
                    onChange={(event) =>
                      updateRoute(index, "totalNight", event.target.value)
                    }
                    disabled={disabled}
                    required
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          );
        })}

        {/* Add Route Button - Bottom */}
        <button
          type="button"
          onClick={addRoute}
          disabled={disabled}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#0879bd] bg-[#f0f8fd] px-4 text-sm font-semibold text-[#0879bd] transition hover:bg-[#e5f3fc] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Plus size={17} />
          Add Another Route
        </button>

        <p className="text-xs text-[#94a3b8]">
          You can add multiple routes to a single package.
        </p>
      </div>
    </div>
  );
}
