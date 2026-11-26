export interface DistrictState{
    id:string;
    name:string;
}

export interface District{
    id:string;
    name:string;
    stateId:string;
    isActive:boolean;
    createdAt:string;
    updatedAt:string;
    state: DistrictState;
}

export interface GetDistrictsParams{
    search?:string;
    stateId?:string;
    isActive?:boolean;
    page?:number;
    limit?:number;
}

export interface CreateDistrictPayload {
  name: string;
  stateId: string;
  isActive?: boolean;
}

export interface UpdateDistrictPayload{
    name?:string;
    stateId?:string;
    isActive?:boolean;
}



export interface UpdateDistrictStatusPayload{
    isActive:boolean;
}

export interface DistrictsListResponse{
    success:boolean;
    message:string;
    data:District[];
    pagination:{
        page:number;
        limit:number;
        total:number;
        totalPages:number;
    }
}

export interface DistrictDetailsResponse{
    success:boolean;
    message:string;
    data:District;
}

export interface CreateDistrictResponse{
    success:boolean;
    message:string;
    data:District;
}

export interface UpdateDistrictStatusResponse{
    success:boolean;
    message:string;
    data:District;
}

export interface DeleteDistrictResponse{
    success:boolean;
    message:string;
    data:{
        id:string;
        name:string;
    }
}

export interface CreateDistrictsBulkPayload {
  stateId: string;
  districts: {
    name: string;
    isActive?: boolean;
  }[];
}

export interface CreateDistrictsBulkResponse {
  success: boolean;
  message: string;
  data: District[];
}