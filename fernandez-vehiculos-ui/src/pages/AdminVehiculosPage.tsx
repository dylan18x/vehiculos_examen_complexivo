import { useEffect, useState } from "react";
import {
  Container, Paper, Typography, TextField, Button, Stack,
  Table, TableHead, TableRow, TableCell, TableBody, IconButton, Alert
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { type Vehiculo, listVehiculosAdminApi, createVehiculoApi, updateVehiculoApi, deleteVehiculoApi } from "../api/vehiculos.api";

export default function AdminVehiculosPage() {
  const [items, setItems] = useState<Vehiculo[]>([]);
  const [plate, setPlate] = useState("");
  const [brand, setBrand] = useState("");
  const [daily_rate, setDailyRate] = useState("");
  const [is_available, setIsAvailable] = useState(true);
  const [editId, setEditId] = useState<number | null>(null);
  const [error, setError] = useState("");


  const load = async () => {
    try {
      setError("");
      const data = await listVehiculosAdminApi();
      setItems(data.results); // DRF paginado
    } catch {
      setError("No se pudo cargar vehiculos. ¿Login? ¿Token admin?");
    }
  };

  useEffect(() => { load(); }, []);

  const save = async () => {
    try {
      setError("");
      if (!plate.trim()) return setError("Placa requerida");
      if (!brand.trim()) return setError("Marca requerida");
      if (!daily_rate.trim()) return setError("Tarifa diaria requerida");

      if (editId) await updateVehiculoApi(editId, { plate: plate.trim(), brand: brand.trim(), daily_rate: parseFloat(daily_rate), is_available: is_available });
      else await createVehiculoApi({ plate: plate.trim(), brand: brand.trim(), daily_rate: parseFloat(daily_rate), is_available: is_available });

      setPlate("");
      setBrand("");
      setDailyRate("");
      setIsAvailable(true);
      setEditId(null);
      await load();
    } catch {
      setError("No se pudo guardar vehiculo. ¿Token admin?");
    }
  };

  const startEdit = (m: Vehiculo) => {
    setEditId(m.id);
    setPlate(m.plate);
    setBrand(m.brand);
    setDailyRate(m.daily_rate.toString());
    setIsAvailable(m.is_available);
  };

  const remove = async (id: number) => {
    try {
      setError("");
      await deleteVehiculoApi(id);
      await load();
    } catch {
      setError("No se pudo eliminar vehiculo. ¿Vehículos asociados? ¿Token admin?");
    }
  };

  return (
    <Container sx={{ mt: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Admin Vehiculos (Privado)</Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 2 }}>
          <TextField label="Placa vehiculo" value={plate} onChange={(e) => setPlate(e.target.value)} fullWidth />
          <TextField label="Marca" value={brand} onChange={(e) => setBrand(e.target.value)} fullWidth />
          <TextField label="Tarifa diaria" value={daily_rate} onChange={(e) => setDailyRate(e.target.value)} fullWidth />
          <Button variant="outlined" onClick={() => { setPlate(""); setEditId(null); }}>Limpiar</Button>
          <Button variant="outlined" onClick={() => { setBrand(""); setEditId(null); }}>Limpiar</Button>
          <Button variant="outlined" onClick={() => { setDailyRate(""); setEditId(null); }}>Limpiar</Button>
          <Button variant="contained" onClick={save}>{editId ? "Actualizar" : "Crear"}</Button>
          
          <Button variant="outlined" onClick={load}>Refrescar</Button>
        </Stack>

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Placa</TableCell>
              <TableCell>Marca</TableCell>
              <TableCell>Tarifa Diaria</TableCell>
              <TableCell>Disponible</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((m) => (
              <TableRow key={m.id}>
                <TableCell>{m.id}</TableCell>
                <TableCell>{m.plate}</TableCell>
                <TableCell>{m.brand}</TableCell>
                <TableCell>{m.daily_rate}</TableCell>
                <TableCell>{m.is_available}</TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => startEdit(m)}><EditIcon /></IconButton>
                  <IconButton onClick={() => remove(m.id)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}