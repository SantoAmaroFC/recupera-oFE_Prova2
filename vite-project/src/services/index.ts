import { api } from "../api";
// import type { CargoCredentials } from "../types/position.types";

export async function peoples(): Promise<any[]> {
    const response = await api.get<any[]>("/people");
    return response.data;
}