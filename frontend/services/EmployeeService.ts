import { axiosInstance } from "@/utils/lib/axios";
import {
  AssignGroupsPayload,
  CreateEmployeePayload,
  Employee,
  EmployeeListParams,
  PaginatedResponse,
  UpdateEmployeePayload,
} from "@/utils/types/employee";

export const EmployeeService = {
    list: async (params: EmployeeListParams): Promise<PaginatedResponse<Employee>> => {
    const { data } = await axiosInstance.get<PaginatedResponse<Employee>>("/employee", {
      params,
    });
    console.log("print use employees  ",data);
    return data;
  },

  getByCode: async (code: string): Promise<Employee> => {
    const { data } = await axiosInstance.get<Employee>(`/employee/${code}`);
    return data;
  },

  create: async (payload: CreateEmployeePayload): Promise<Employee> => {
    const { data } = await axiosInstance.post<Employee>("/employee", payload);
    return data;
  },

  update: async (code: string, payload: UpdateEmployeePayload): Promise<Employee> => {
    const { data } = await axiosInstance.patch<Employee>(`/employee/${code}`, payload);
    return data;
  },

  delete: async (code: string): Promise<void> => {
    await axiosInstance.delete(`/employee/${code}`);
  },

  assignGroups: async (code: string, payload: AssignGroupsPayload): Promise<Employee> => {
    const { data } = await axiosInstance.patch<Employee>(
      `/groups/assign/${code}`,
      payload
    );
    return data;
  },
};