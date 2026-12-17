
import type {
  ItineraryStatus,
  ItineraryDetails,
  ItineraryPagination,
} from "@/features/masters/itinerary/types/itinerary.types";

export type { ItineraryStatus };

export interface ItineraryTemplateDayInput {
  itineraryId: string;
}

export interface CreateItineraryTemplatePayload {
  title: string;
  description?: string;
  status?: ItineraryStatus;
  days: ItineraryTemplateDayInput[];
}

export interface UpdateItineraryTemplatePayload {
  title?: string;
  description?: string;
  days?: ItineraryTemplateDayInput[];
}

export interface UpdateItineraryTemplateStatusRequest {
  status: ItineraryStatus;
}

export interface ItineraryTemplateDay {
  id: string;
  dayNumber: number;
  itineraryId: string;
  itineraryTitle?: string;
  itinerary?: ItineraryDetails;
}

export interface ItineraryTemplateListItem {
  id: string;
  title: string;
  description: string | null;
  status: ItineraryStatus;
  createdAt: string;
  updatedAt: string;
  totalDays: number;
  days?: ItineraryTemplateDay[];
}

export interface ItineraryTemplateDetails
  extends ItineraryTemplateListItem {
  days: ItineraryTemplateDay[];
}

export interface ItineraryTemplateListResponse {
  success: boolean;
  message: string;
  data: ItineraryTemplateListItem[];
  pagination: ItineraryPagination;
}

export interface ItineraryTemplateDetailsResponse {
  success: boolean;
  message: string;
  data: ItineraryTemplateDetails;
}

export interface GetItineraryTemplatesParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: ItineraryStatus;
}

export interface CopyItineraryTemplateRequest {
  title: string;
}
