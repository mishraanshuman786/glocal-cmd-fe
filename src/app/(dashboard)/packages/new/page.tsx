
"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { PackageForm } from "@/features/operations/packages/components/package-form";
import { useCreatePackage } from "@/features/operations/packages/hooks/use-packages";
import { packagesApi } from "@/lib/api/package.api";

import type { CreatePackagePayload } from "@/features/operations/packages/types/package.types";
import type { PackageFormSubmitConfig } from "@/features/operations/packages/components/package-form";

export default function CreatePackagePage() {
  const router = useRouter();
  const createMutation = useCreatePackage();

  const handleSubmit = async (
    payload: CreatePackagePayload,
    config: PackageFormSubmitConfig,
  ) => {
    let createdPackageId: string | null = null;

    try {
      const result = await createMutation.mutateAsync(payload);
      const packageId = result.data.id;

      createdPackageId = packageId;

      if (config.itinerary.templateId) {
        await packagesApi.applyItineraryTemplate(
          packageId,
          config.itinerary.templateId,
        );
      } else {
        const totalNights = payload.destinations.reduce(
          (total, destination) => {
            const start = new Date(`${destination.checkInDate}T00:00:00`);
            const end = new Date(`${destination.checkOutDate}T00:00:00`);

            return (
              total +
              Math.round(
                (end.getTime() - start.getTime()) / 86400000,
              )
            );
          },
          0,
        );

        await packagesApi.assignItineraryDays(packageId, {
          days: Array.from({ length: totalNights + 1 }, (_, index) => ({
            dayNumber: index + 1,
            itineraryId: config.itinerary.dayAssignments[index + 1],
          })),
        });
      }

      await packagesApi.replaceTransfers(packageId, {
        transfers: config.transfers,
      });

      toast.success("Package created and configured successfully.");
      router.push(`/packages/${packageId}`);
    } catch (error) {
      if (createdPackageId) {
        toast.error(
          "Package created, but itinerary or transfer configuration failed. Please review the package.",
        );

        router.push(`/packages/${createdPackageId}/edit`);
        return;
      }

      throw error;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#10243a]">
          Create Package
        </h1>

        <p className="mt-1 text-sm text-[#718096]">
          Build a package step by step, from destinations and hotels to
          itineraries and transfers.
        </p>
      </div>

      <PackageForm
        isSubmitting={createMutation.isPending}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
