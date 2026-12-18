
"use client";

import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";

import { PackageForm } from "@/features/operations/packages/components/package-form";
import {
  usePackage,
  useUpdatePackage,
} from "@/features/operations/packages/hooks/use-packages";
import { packagesApi } from "@/lib/api/package.api";

import type { CreatePackagePayload } from "@/features/operations/packages/types/package.types";
import type { PackageFormSubmitConfig } from "@/features/operations/packages/components/package-form";

export default function EditPackagePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = params.id;

  const { data, isPending, isError } = usePackage(id);
  const updateMutation = useUpdatePackage();

  const handleSubmit = async (
    payload: CreatePackagePayload,
    config: PackageFormSubmitConfig,
  ) => {
    try {
      await updateMutation.mutateAsync({
        id,
        payload,
      });

      if (config.itinerary.templateId) {
        await packagesApi.applyItineraryTemplate(
          id,
          config.itinerary.templateId,
        );
      } else {
        const totalNights = payload.destinations.reduce(
          (total, destination) => {
            const start = new Date(
              `${destination.checkInDate}T00:00:00`,
            );
            const end = new Date(
              `${destination.checkOutDate}T00:00:00`,
            );

            return total + Math.round(
              (end.getTime() - start.getTime()) / 86400000,
            );
          },
          0,
        );

        await packagesApi.assignItineraryDays(id, {
          days: Array.from(
            { length: totalNights + 1 },
            (_, index) => ({
              dayNumber: index + 1,
              itineraryId: config.itinerary.dayAssignments[index + 1],
            }),
          ),
        });
      }

      await packagesApi.replaceTransfers(id, {
        transfers: config.transfers,
      });

      toast.success("Package updated successfully.");
      router.push(`/packages/${id}`);
    } catch {
      toast.error(
        "Package update or configuration failed. Check the package before trying again.",
      );
    }
  };

  if (isPending) {
    return (
      <div className="rounded-2xl border border-[#e8edf2] bg-white p-10 text-center text-sm text-[#718096]">
        Loading package details...
      </div>
    );
  }

  if (isError || !data?.data) {
    return (
      <div className="rounded-2xl border border-[#e8edf2] bg-white p-10 text-center">
        <h2 className="font-semibold text-[#263746]">
          Package not found
        </h2>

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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#10243a]">
          Edit Package
        </h1>
        <p className="mt-1 text-sm text-[#718096]">
          Update package information, destinations, hotels, passengers, itineraries and transfers.
        </p>
      </div>

      <PackageForm
        initialData={data.data}
        isSubmitting={updateMutation.isPending}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
