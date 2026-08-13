import { http } from "./http";
    
export type Paginated<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};


export type Alquileres = { 
    id: number;
    vehicle_id: number;
    vehicle_name: string;
    vehicle_plate: string;
    customer_name: string;
    total: number;
    status: string;
    created_at: string;
};

export async function listAlquileresPublicApi() {
  const { data } = await http.get<Paginated<Alquileres>>("/api/alquileres/");
  return data; // { count, next, previous, results }
}

export async function listAlquileresAdminApi() {
  const { data } = await http.get<Paginated<Alquileres>>("/api/alquileres/");
  return data; // { count, next, previous, results }
}

export async function createAlquilereApi(payload: Omit<Alquileres, "id">) {
  const { data } = await http.post<Alquileres>("/api/alquileres/", payload);
  return data;
}

export async function updateAlquilereApi(id: number, payload: Partial<Alquileres>) {
  const { data } = await http.put<Alquileres>(`/api/alquileres/${id}/`, payload);
  return data;
}

export async function deleteAlquilereApi(id: number) {
  await http.delete(`/api/alquileres/${id}/`);
}

