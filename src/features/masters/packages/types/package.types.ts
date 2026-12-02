export type PackagePriceLabel =
  | "PER_PERSON"
  | "PER_COUPLE"
  | "PER_FAMILY"
  | "PER_GROUP";

export interface PackageRoute {
  startPoint: string;
  endPoint: string;
  totalDay: number;
  totalNight: number;
}

export interface Package {
  id: string;
  title: string;
  priceLabel: PackagePriceLabel;
  price: number;
  routeDetails: PackageRoute[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePackagePayload {
  title: string;
  priceLabel: PackagePriceLabel;
  price: number;
  routeDetails: PackageRoute[];
  isActive: boolean;
}

export type UpdatePackagePayload = Partial<CreatePackagePayload>;

export interface GetPackagesParams {
  search?: string;
  isActive?: boolean;
  page?: number;
  limit?: number;
}

export interface PackagesPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PackagesListResponse {
  success: boolean;
  message: string;
  data: Package[];
  pagination: PackagesPagination;
}

export interface PackageResponse {
  success: boolean;
  message: string;
  data: Package;
}

export interface DeletePackageResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    title: string;
  };
}