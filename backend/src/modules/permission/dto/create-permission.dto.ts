import { Types } from "mongoose";

export interface createPermissionDto {
    name: string;
    code: string;
    module: string;
    description?: string;
}

export interface createPermissionData extends createPermissionDto{
    companyId: Types.ObjectId;
}