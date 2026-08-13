import { http } from "./http";
import type { Paginated } from "../types/drf";
import type { Alquiler } from "../types/alquiler";

export async function listAlquileresApi(): Promise<Paginated<Alquiler> | Alquiler[]> {
  const { data } = await http.get<Paginated<Alquiler> | Alquiler[]>("/api/alquileres/");
  return data;
}