import { Router } from "express";
import { baseDatos } from "../configuracion/baseDatos.js";

export const rutasBaseDatos = Router();

rutasBaseDatos.get("/estado", async (req, res) => {
  try {
    await baseDatos.$queryRaw`SELECT 1`;
    res.json({ mensaje: "Conexión a PostgreSQL correcta" });
  } catch (error) {
    console.error("Error al conectar a PostgreSQL", error);
    res.status(503).json({ mensaje: "No se pudo conectar a la base de datos" });
  }
});
