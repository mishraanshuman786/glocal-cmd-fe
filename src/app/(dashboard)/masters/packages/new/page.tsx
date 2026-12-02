"use client";

import { useRouter } from "next/navigation";

import { PackageForm } from "@/features/masters/packages/components/package-form";
import { useCreatePackage } from "@/features/masters/packages/hooks/use-create-package";

import type { CreatePackagePayload } from "@/features/masters/packages/types/package.types";

export default function CreatePackagePage() {
  const router = useRouter();
  const createMutation = useCreatePackage();

  const handleSubmit = (payload: CreatePackagePayload) => {
    createMutation.mutate(payload, {
      onSuccess: () => {
        router.push("/masters/packages");
      },
    });
  };

  return (
    <div className="space-y-5">
      <PackageForm
        isSubmitting={createMutation.isPending}
        onSubmit={handleSubmit}
      />
    </div>
  );
}