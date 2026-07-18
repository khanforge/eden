import { axiosInstance } from "@/utils/lib/axios";
import { LoginPayload, LoginResponse, User } from "@/utils/types/auth.types";

export const AuthService = {
  login: async (payload: LoginPayload): Promise<LoginResponse> => {
    const { data } = await axiosInstance.post<LoginResponse>("/auth/login", payload);
    localStorage.setItem("token", data.data.token);
    return data;
  },

  logout: (): void => {
    localStorage.removeItem("token");
  },

  getCurrentUser: async (): Promise<User> => {
      const { data } = await axiosInstance.get<User>("/auth/me");
      console.log(data);
    return data;
  },
};