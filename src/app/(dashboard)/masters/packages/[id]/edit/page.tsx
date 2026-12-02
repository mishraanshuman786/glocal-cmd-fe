"use client";

import { useParams, useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

import { PackageForm } from "@/features/masters/packages/components/package-form";
import { usePackage } from "@/features/masters/packages/hooks/use-package";
import { useUpdatePackage } from "@/features/masters/packages/hooks/use-update-package";

import type { UpdatePackagePayload } from "@/features/masters/packages/types/package.types";

export default function EditPackagePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const packageId = params.id;

  const { data, isLoading, isError } = usePackage(packageId);
  const updateMutation = useUpdatePackage();

  const handleSubmit = (payload: UpdatePackagePayload) => {
    updateMutation.mutate(
      {
        id: packageId,
        payload,
      },
      {
        onSuccess: () => {
          router.push("/masters/packages");
        },
      },
    );
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <Loader2 className="animate-spin text-[#0879bd]" size={28} />
      </div>
    );
  }

  if (isError || !data?.data) {
    return (
      <div className="rounded-xl border border-red-100 bg-white p-8 text-center">
        <p className="text-sm font-medium text-red-600">
          Unable to load package details.
        </p>

        <button
          type="button"
          onClick={() => router.push("/masters/packages")}
          className="mt-4 text-sm font-semibold text-[#0879bd] hover:underline"
        >
          Back to Packages
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <PackageForm
        initialPackage={data.data}
        isSubmitting={updateMutation.isPending}
        onSubmit={handleSubmit}
      />
    </div>
  );
}