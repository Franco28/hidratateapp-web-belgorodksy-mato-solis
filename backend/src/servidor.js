import "dotenv/config";
import express from "express";
import cors from "cors";
import { rutasBaseDatos } from "./rutas/baseDatos.rutas.js";
import { rutasAutenticacion } from "./rutas/autenticacion.rutas.js";
import { verificarConfiguracionJwt } from "./utilidades/tokens.js";
import { rutasUsuarios } from "./rutas/usuarios.rutas.js";
import { rutasConsumos } from "./rutas/consumos.rutas.js";
import { rutasConfiguracion } from "./rutas/configuracion.rutas.js";
import { manejarError } from "./middlewares/manejarError.js";

const aplicacion = express();
const puerto = Number(process.env.PUERTO || 3000);

aplicacion.use(cors({ origin: process.env.ORIGEN_FRONTEND || "http://localhost:5173" }));
aplicacion.use(express.json());

aplicacion.get("/api/salud", (req, res) => {
  res.json({ mensaje: "HidratateApp API funcionando" });
});

aplicacion.use("/api/base-datos", rutasBaseDatos);
aplicacion.use("/api/autenticacion", rutasAutenticacion);
aplicacion.use("/api/usuarios", rutasUsuarios);
aplicacion.use("/api/consumos", rutasConsumos);
aplicacion.use("/api/configuracion", rutasConfiguracion);

aplicacion.use((req, res) => {
  res.status(404).json({ mensaje: "Ruta no encontrada" });
});

aplicacion.use(manejarError);

verificarConfiguracionJwt();

aplicacion.listen(puerto, () => {
  console.log(`API disponible en http://localhost:${puerto}`);
});
