
"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { ItineraryTemplateForm } from "@/features/masters/itinerary-templates/components/itinierary-template-form";
import { useCreateItineraryTemplate } from "@/features/masters/itinerary-templates/hooks/use-itinerary-template-mutations";

import type {
  CreateItineraryTemplatePayload,
} from "@/features/masters/itinerary-templates/types/itinerary-template.types";

export default function CreateItineraryTemplatePage() {
  const router = useRouter();
  const mutation = useCreateItineraryTemplate();

  function handleSave(payload: CreateItineraryTemplatePayload) {
    mutation.mutate(payload, {
      onSuccess: (response) => {
        toast.success(response.message || "Template created successfully.");
        router.push("/masters/itinerary-templates");
      },
      onError: () => {
        toast.error("Unable to create itinerary template.");
      },
    });
  }

  return (
    <ItineraryTemplateForm
      onSave={handleSave}
      isSaving={mutation.isPending}
      mode="create"
    />
  );
}
