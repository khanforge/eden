import { axiosInstance } from "@/utils/lib/axios";
import { Group } from "@/utils/types/groups";

export const GroupService = {
  list: async (): Promise<Group[]> => {
    const { data } = await axiosInstance.get<Group[]>("/groups");
    return data;
  },
};