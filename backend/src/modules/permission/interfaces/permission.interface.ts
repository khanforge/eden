export interface Permission {
  _id: string;
  name: string;
  code: string;
  module: string;
  description: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface GroupPermission {
    permissionId: string;
    groupId: string;
    createdAt: Date;
}