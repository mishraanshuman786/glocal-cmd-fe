export interface FacebookPage {
  id: string;
  name: string;
  tasks: string[];
}

export interface FacebookPagesResponse {
  pages: FacebookPage[];
}

export interface FacebookConnectResponse {
  authorizationUrl: string;
}

export interface SelectFacebookPagePayload {
  sessionId: string;
  pageId: string;
  enquirySourceId: string;
  name?: string;
}

export interface SelectFacebookPageResponse {
  message: string;
  page: {
    id: string;
    name: string;
  };
}

export type LeadIntegrationStatus =
  | "PENDING"
  | "ACTIVE"
  | "INACTIVE"
  | "ERROR";

export interface LeadIntegration {
  id: string;
  provider: "FACEBOOK" | "GOOGLE_ADS" | "WEBSITE";
  name: string;
  externalAccountId: string | null;
  externalAccountName: string | null;
  enquirySourceId: string;
  status: LeadIntegrationStatus;
  tokenExpiresAt?: string | null;
  tokenLastValidatedAt?: string | null;
  lastSyncedAt?: string | null;
  lastError?: string | null;
  createdAt?: string;
  updatedAt?: string;
}