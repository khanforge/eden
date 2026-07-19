import { Types } from "mongoose";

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
  _id: Types.ObjectId;
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department?: string;
  designation?: string;
  salary?: number;
  joiningDate?: string;
  groups: AuthenticatedGroup[];
}