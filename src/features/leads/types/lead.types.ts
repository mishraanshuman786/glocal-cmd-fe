
export type EnquiryStatus =
  | "PENDING"
  | "QUALIFIED"
  | "DISQUALIFIED"
  | "WIN"
  | "LOST";

export interface Lead {
  id: string;
  enquiryNumber: string;
  clientName: string;
  companyName: string | null;
  mobile: string | null;
  alternateMobile: string | null;
  email: string | null;

  stateId: string | null;
  stateName?: string | null;

  districtId: string | null;
  districtName?: string | null;

  city: string | null;
  pincode: string | null;
  address: string | null;

  enquiryTypeId: string | null;
  enquiryTypeName?: string | null;
  enquiryTypeColor?: string | null;

  enquiryCategoryId: string | null;
  enquiryCategoryName?: string | null;
  enquiryCategoryColor?: string | null;

  enquirySourceId: string;
  enquirySourceName?: string | null;
  enquirySourceColor?: string | null;

  sourceProvider: "FACEBOOK" | "GOOGLE_ADS" | "WEBSITE" | null;
  integrationId: string | null;

  status: EnquiryStatus;
  capturedAt: string | null;
  createdAt: string;
  updatedAt: string;

  customFields?: Record<string, unknown>;
}

export interface LeadListParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: EnquiryStatus;
  enquirySourceId?: string;
  stateId?: string;
}

export interface LeadPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface LeadListResponse {
  data: Lead[];
  pagination: LeadPagination;
}

export interface LeadDetailResponse extends Lead {
  externalLeadId?: string | null;
  externalFormId?: string | null;
  externalCampaignId?: string | null;
  externalAdId?: string | null;
  rawPayload?: Record<string, unknown>;
}

export interface LeadStatusPayload {
  status: EnquiryStatus;
}
