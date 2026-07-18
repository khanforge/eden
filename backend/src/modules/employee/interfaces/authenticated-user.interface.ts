export interface AuthenticatedPermission {
  _id: string;
  code: string;
}

export interface AuthenticatedGroup {
  _id: string;
  name: string;
  permissions: AuthenticatedPermission[];
}

export interface AuthenticatedUser {
  id: string;
  employeeCode: string;
  email: string;
  groups: AuthenticatedGroup[];
}