import { useEffect, useState } from "react";
import {
  Container, Paper, Typography, TextField, Button, Stack,
  Table, TableHead, TableRow, TableCell, TableBody, IconButton, Alert,
  FormControl, InputLabel, Select, MenuItem
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { type Vehiculo, listVehiculosAdminApi } from "../api/vehiculos.api";
import { type Alquileres, listAlquileresAdminApi, createAlquilereApi, updateAlquilereApi, deleteAlquilereApi } from "../api/alquileres.api";

export default function AdminAlquileresPage() {
  const [items, setItems] = useState<Alquileres[]>([]);
  const [vehiculos, setVehiculos] = useState<Vehiculo[]>([]);
  const [error, setError] = useState("");

  const [editId, setEditId] = useState<number | null>(null);
  const [plate, setPlate] = useState("");
  const [brand, setBrand] = useState("");
  const [daily_rate, setDailyRate] = useState("");
  const [is_available, setIsAvailable] = useState(true);
    

  const load = async () => {
    try {
      setError("");
      const data = await listAlquileresAdminApi();
      setItems(data.results); // DRF paginado
    } catch {
      setError("No se pudo cargar vehículos. ¿Login? ¿Token admin?");
    }
  };

  const loadVehiculos = async () => {
    try {
      const data = await listVehiculosAdminApi();
      setVehiculos(data.results); // DRF paginado
      if (!vehiculos && data.results.length > 0) setVehiculos(data.results[0].id);
      //ERROR: Argument of type 'number' is not assignable to parameter of type 'SetStateAction<Vehiculo[]>'.
    } catch {
      // si falla, no bloquea la pantalla
    }
  };

  useEffect(() => { load(); loadVehiculos(); }, []);

  const save = async () => {
    try {
      setError("");
      if (!vehiculos) return setError("Seleccione una vehiculo");
      if (!plate.trim() || !brand.trim()) return setError("Placa y marca son requeridos");

      const payload = {
        vehiculo: Number(vehiculos),
        plate: plate.trim(),
        brand: brand.trim(),
        is_available: is_available,
        daily_rate: Number(daily_rate),
      };

      if (editId) await updateAlquilereApi(editId, payload);
      else await createAlquilereApi(payload as any);

      setEditId(null);
      setPlate("");
      setBrand("");
      setIsAvailable(true);
      setDailyRate("");
      await load();
    } catch {
      setError("No se pudo guardar vehículo. ¿Token admin?");
    }
  };

  const startEdit = (v: Alquileres) => {
    setEditId(v.id);
    setPlate(v.plate);
    setBrand(v.brand);
    setIsAvailable(v.is_available);
    setDailyRate(v.daily_rate.toString());
  };

  const remove = async (id: number) => {
    try {
      setError("");
      await deleteAlquilereApi(id);
      await load();
    } catch {
      setError("No se pudo eliminar vehículo. ¿Token admin?");
    }
  };

  return (
    <Container sx={{ mt: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Admin Vehículos (Privado)</Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Stack spacing={2} sx={{ mb: 2 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>

            <FormControl sx={{ width: 260 }}>
              <InputLabel id="vehiculo-label">Vehiculo</InputLabel>
              <Select
                labelId="vehiculo-label"
                label="Vehiculo"
                value={vehiculos}
                onChange={(e) => setVehiculos(Number(e.target.value))}
                //ERROR: Argument of type 'number' is not assignable to parameter of type 'SetStateAction<Vehiculo[]>'.
              >
                {vehiculos.map((m) => (
                  <MenuItem key={m.id} value={m.id}>
                    {m.nombre} (#{m.id})
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField label="Modelo" value={modelo} onChange={(e) => setModelo(e.target.value)} fullWidth />
            <TextField label="Año" type="number" value={anio} onChange={(e) => setAnio(Number(e.target.value))} sx={{ width: 160 }} />
          </Stack>

          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
            <TextField label="Placa" value={placa} onChange={(e) => setPlaca(e.target.value)} sx={{ width: 220 }} />
            <TextField label="Color" value={color} onChange={(e) => setColor(e.target.value)} sx={{ width: 220 }} />

            <Button variant="contained" onClick={save}>{editId ? "Actualizar" : "Crear"}</Button>
            <Button variant="outlined" onClick={() => { setEditId(null); setModelo(""); setPlaca(""); setColor(""); }}>Limpiar</Button>
            <Button variant="outlined" onClick={() => { load(); loadVehiculos(); }}>Refrescar</Button>
          </Stack>
        </Stack>

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Vehiculo</TableCell>
              <TableCell>Modelo</TableCell>
              <TableCell>Año</TableCell>
              <TableCell>Placa</TableCell>
              <TableCell>Color</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((v) => (
              <TableRow key={v.id}>
                <TableCell>{v.id}</TableCell>
                <TableCell>{v.vehiculo_nombre ?? v.vehiculo}</TableCell>
                <TableCell>{v.modelo}</TableCell>
                <TableCell>{v.anio}</TableCell>
                <TableCell>{v.placa}</TableCell>
                <TableCell>{v.color || "-"}</TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => startEdit(v)}><EditIcon /></IconButton>
                  <IconButton onClick={() => remove(v.id)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}