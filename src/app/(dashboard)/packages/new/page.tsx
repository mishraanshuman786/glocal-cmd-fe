
"use client";

import { useRouter } from "next/navigation";
import { PackageForm } from "@/features/operations/packages/components/package-form";
import { useCreatePackage } from "@/features/operations/packages/hooks/use-packages";



import type { CreatePackagePayload } from "@/features/operations/packages/types/package.types";

export default function CreatePackagePage() {
  const router = useRouter();
  const createMutation = useCreatePackage();

  const handleSubmit = async (payload: CreatePackagePayload) => {
    await createMutation.mutateAsync(payload);
    router.push("/packages");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#10243a]">
          Create Package
        </h1>
        <p className="mt-1 text-sm text-[#718096]">
          Create a reusable travel package with routes and destinations.
        </p>
      </div>

      <PackageForm
        isSubmitting={createMutation.isPending}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
