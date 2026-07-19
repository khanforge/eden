import { axiosInstance } from "@/utils/lib/axios";

type data = {
    total: number,
    totalActive: number,
    deleted: number,
}

type stat = {
    success: boolean,
    message: string,
    data: data
}

export const DashboardService = {
    stat: async ():Promise<data>  => {
        const { data } = await axiosInstance.get<stat>("/dashboard/stat");
        console.log(data.data);
        return data.data;
    }
}