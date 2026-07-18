export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  groups: string[];
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
    sucess: true;
    message: string;
    data: Record<string, string>
    employee: Record<string, string>
}