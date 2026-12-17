
"use client";

import { useParams, useRouter } from "next/navigation";

import { PackageForm } from "@/features/operations/packages/components/package-form";
import { usePackage, useUpdatePackage } from "@/features/operations/packages/hooks/use-packages";
import type { CreatePackagePayload } from "@/features/operations/packages/types/package.types";



export default function EditPackagePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const id = params.id;

  const {
    data,
    isPending,
    isError,
  } = usePackage(id);

  const updateMutation = useUpdatePackage();

  const handleSubmit = async (payload: CreatePackagePayload) => {
    await updateMutation.mutateAsync({
      id,
      payload,
    });

    router.push("/packages");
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
          Update package information, routes and destinations.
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
