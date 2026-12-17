import { Router } from "express";
import { autenticar } from "../middlewares/autenticacion.js";
import { validar } from "../middlewares/validar.js";
import { esquemaConsumo } from "../validaciones/esquemas.js";
import { obtenerConsumos, agregarConsumo, quitarConsumo } from "../controladores/consumos.controlador.js";

export const rutasConsumos = Router();
rutasConsumos.use(autenticar);
rutasConsumos.get("/", obtenerConsumos);
rutasConsumos.post("/", validar(esquemaConsumo), agregarConsumo);
rutasConsumos.delete("/:id", quitarConsumo);
