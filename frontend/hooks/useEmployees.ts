"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { EmployeeService } from "@/services/EmployeeService";
import {
  AssignGroupsPayload,
  CreateEmployeePayload,
  EmployeeListParams,
  UpdateEmployeePayload,
} from "@/utils/types/employee";

export function useEmployees(params: EmployeeListParams) {
    console.log("from use employees >>>>>> ", params);
  return useQuery({
    queryKey: ["employees", params],
    queryFn: () => EmployeeService.list(params),
    placeholderData: (previousData) => previousData,
  });
}

export function useEmployee(code: string) {
  return useQuery({
    queryKey: ["employee", code],
    queryFn: () => EmployeeService.getByCode(code),
    enabled: !!code,
  });
}

export function useCreateEmployee() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateEmployeePayload) => EmployeeService.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
    },
  });
}

export function useUpdateEmployee(code: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateEmployeePayload) => EmployeeService.update(code, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      queryClient.invalidateQueries({ queryKey: ["employee", code] });
    },
  });
}

export function useAssignGroups(code: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: AssignGroupsPayload) => EmployeeService.assignGroups(code, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employee", code] });
    },
  });
}