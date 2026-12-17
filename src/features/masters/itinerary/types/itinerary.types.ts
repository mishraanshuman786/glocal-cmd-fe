export type ItineraryStatus = "ACTIVE" | "INACTIVE";

export interface ItineraryActivity {
  id: string;
  title: string;
  description: string | null;
  startTime: string | null;
  endTime: string | null;
  activityOrder: number;
}

export interface ItineraryActivityPayload {
  title: string;
  description?: string;
  startTime?: string;
  endTime?: string;
}

export interface CreateItineraryPayload {
  title: string;
  description?: string;
  status?: ItineraryStatus;
  activities: ItineraryActivityPayload[];
}

export interface UpdateItineraryPayload {
  title?: string;
  description?: string;
  activities?: ItineraryActivityPayload[];
}

export interface UpdateItineraryStatusRequest {
  status: ItineraryStatus;
}

export interface ItineraryListItem {
  id: string;
  title: string;
  description: string | null;
  status: ItineraryStatus;
  createdAt: string;
  updatedAt: string;
  totalActivities: number;
  activities?: Pick<ItineraryActivity, "id" | "title" | "activityOrder">[];
}

export interface ItineraryPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ItineraryListResponse {
  success: boolean;
  message: string;
  data: ItineraryListItem[];
  pagination: ItineraryPagination;
}

export interface ItineraryDetails {
  id: string;
  title: string;
  description: string | null;
  status: ItineraryStatus;
  createdAt: string;
  updatedAt: string;
  totalActivities: number;
  activities: ItineraryActivity[];
}

export interface ItineraryDetailsResponse {
  success: boolean;
  message: string;
  data: ItineraryDetails;
}

export interface GetItinerariesParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: ItineraryStatus;
}

export interface ItineraryActivityInput {
  title: string;
  description?: string;
  startTime?: string;
  endTime?: string;
}