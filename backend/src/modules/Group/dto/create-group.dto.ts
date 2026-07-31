import { Types } from "mongoose"

export interface createGroupDto{
    name: string,
    description?: string,
    permissions: string[],
    isActive: boolean
}

export interface createGroupData extends createGroupDto{
    companyId: Types.ObjectId
}