export interface createGroupDto{
    name: string,
    description?: string,
    permissions: string[],
    isActive: boolean
}