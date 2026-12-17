
"use client";

import { useParams } from "next/navigation";

import { useItineraryTemplate } from "@/features/masters/itinerary-templates/hooks/use-itinerary-template";
import { ItineraryTemplateDetails } from "@/features/masters/itinerary-templates/components/itinerary-template-details";

export default function ItineraryTemplateDetailsPage() {
  const params = useParams<{ id: string }>();

  const { data, isLoading, isError } = useItineraryTemplate(params.id);

  if (isLoading) {
    return (
      <div className="p-6 text-sm text-[#718096]">
        Loading itinerary template...
      </div>
    );
  }

  if (isError || !data?.data) {
    return (
      <div className="p-6 text-sm text-red-500">
        Unable to load itinerary template.
      </div>
    );
  }

  return <ItineraryTemplateDetails template={data.data} />;
}
