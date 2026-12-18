
export type PackagePriceLabel =
  | "PER_PERSON"
  | "PER_COUPLE"
  | "PER_FAMILY"
  | "PER_GROUP";

export type PackageServiceType = "COMPLETE_PACKAGE" | "LAND_ONLY";
export type PackageStatus = "ACTIVE" | "INACTIVE";

export interface PackageDestination {
  id?: string;
  placeId: string;
  placeName?: string;
  checkInDate: string;
  checkOutDate: string;
  nights?: number;
  displayOrder: number;
  hotelId?: string | null;
  hotel?: {
    id: string;
    hotelName: string;
  } | null;
}

export interface PackagePassengerRoom {
  id?: string;
  roomNumber: number;
  adults: number;
  children: number;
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
  id?: string;
  dayNumber: number;
  vehicleTypeId: string;
  pickupLocation: string;
  dropLocation: string;
  description?: string | null;
  displayOrder: number;
}

export interface CreatePackagePayload {
  title: string;
  description?: string;
  countryId: string;
  travelDate: string;
  priceLabel: PackagePriceLabel;
  price: number;
  serviceType: PackageServiceType;
  status: PackageStatus;
  destinations: PackageDestination[];
  passengerRooms: PackagePassengerRoom[];
}

export type UpdatePackagePayload = Partial<CreatePackagePayload>;

export interface PackageListItem {
  id: string;
  title: string;
  description?: string | null;
  countryId: string;
  travelDate: string;
  priceLabel: PackagePriceLabel;
  price: number;
  serviceType: PackageServiceType;
  totalDays: number;
  totalNights: number;
  status: PackageStatus;
  createdAt: string;
  updatedAt: string;
}

export interface PackageDetails extends PackageListItem {
  destinations: PackageDestination[];
  passengerRooms: PackagePassengerRoom[];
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

export interface AssignPackageDaysPayload {
  days: {
    dayNumber: number;
    itineraryId: string;
  }[];
}

export interface ReplacePackageTransfersPayload {
  transfers: PackageTransfer[];
}

// Master data types used by the package builder

export interface Country {
  id: string;
  name: string;
  countryCode: string;
  isActive: boolean;
}

export interface Place {
  id: string;
  countryId: string;
  name: string;
  type?: string | null;
  isActive: boolean;
}

export interface Hotel {
  id: string;
  hotelName: string;
  placeId: string;
  placeName?: string;
  isActive: boolean;
}

export interface Itinerary {
  id: string;
  title: string;
  description?: string | null;
  isActive: boolean;
}

export interface ItineraryTemplate {
  id: string;
  title: string;
  description?: string | null;
  isActive: boolean;
}

export interface VehicleType {
  id: string;
  name: string;
  isActive: boolean;
}

export interface MasterListResponse<T> {
  success: boolean;
  message: string;
  data: T[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
