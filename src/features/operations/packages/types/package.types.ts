
export type PackagePriceLabel =
  | "PER_PERSON"
  | "PER_COUPLE"
  | "PER_FAMILY"
  | "PER_GROUP";

export type PackageServiceType =
  | "COMPLETE_PACKAGE"
  | "LAND_ONLY";

export type PackageStatus = "ACTIVE" | "INACTIVE";

export interface PackageRoute {
  startPoint: string;
  endPoint: string;
  totalDay: number;
  totalNight: number;
}

export interface PackageDestination {
  id?: string;
  destinationName: string;
  nights: number;
  displayOrder: number;
}

export interface CreatePackagePayload {
  title: string;
  description?: string;
  priceLabel: PackagePriceLabel;
  price: number;
  serviceType: PackageServiceType;
  routeDetails: PackageRoute[];
  status: PackageStatus;
  destinations: PackageDestination[];
}

export type UpdatePackagePayload = Partial<CreatePackagePayload>;

export interface PackageListItem {
  id: string;
  title: string;
  description?: string | null;
  priceLabel: PackagePriceLabel;
  price: number;
  serviceType: PackageServiceType;
  routeDetails: PackageRoute[];
  totalDays: number;
  totalNights: number;
  status: PackageStatus;
  createdAt: string;
  updatedAt: string;
}

export interface PackageDay {
  id: string;
  dayNumber: number;
  itineraryId: string;
  itinerarySnapshot: {
    title: string;
    description?: string | null;
    activities: {
      id: string;
      title: string;
      description?: string | null;
      startTime?: string | null;
      endTime?: string | null;
      activityOrder: number;
    }[];
  };
}

export interface PackageTransfer {
  id: string;
  dayNumber: number;
  vehicleTypeId: string;
  pickupLocation: string;
  dropLocation: string;
  description?: string | null;
  displayOrder: number;
}

export interface PackageDetails extends PackageListItem {
  destinations: PackageDestination[];
  days: PackageDay[];
  transfers: PackageTransfer[];
}

export interface PackageListResponse {
  success: boolean;
  message: string;
  data: PackageListItem[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface PackageDetailsResponse {
  success: boolean;
  message: string;
  data: PackageDetails;
}

export interface PackageQueryParams {
  search?: string;
  status?: PackageStatus | "";
  page?: number;
  limit?: number;
}

export interface UpdatePackageStatusPayload {
  id: string;
  status: PackageStatus;
}
