
"use client";

import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";

import { ItineraryTemplateForm } from "@/features/masters/itinerary-templates/components/itinierary-template-form";
import { useItineraryTemplate } from "@/features/masters/itinerary-templates/hooks/use-itinerary-template";
import { useUpdateItineraryTemplate } from "@/features/masters/itinerary-templates/hooks/use-itinerary-template-mutations";

import type {
  CreateItineraryTemplatePayload,
} from "@/features/masters/itinerary-templates/types/itinerary-template.types";

export default function EditItineraryTemplatePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const { data, isLoading, isError } = useItineraryTemplate(params.id);
  const mutation = useUpdateItineraryTemplate();

  function handleSave(payload: CreateItineraryTemplatePayload) {
    mutation.mutate(
      {
        id: params.id,
        payload,
      },
      {
        onSuccess: (response) => {
          toast.success(response.message || "Template updated successfully.");
          router.push(`/masters/itinerary-templates/${params.id}`);
        },
        onError: () => {
          toast.error("Unable to update itinerary template.");
        },
      },
    );
  }

  if (isLoading) {
    return <div className="p-6 text-sm text-[#718096]">Loading template...</div>;
  }

  if (isError || !data?.data) {
    return <div className="p-6 text-sm text-red-500">Unable to load itinerary template.</div>;
  }

  return (
    <ItineraryTemplateForm
      initialData={data.data}
      onSave={handleSave}
      isSaving={mutation.isPending}
      mode="edit"
    />
  );
}
