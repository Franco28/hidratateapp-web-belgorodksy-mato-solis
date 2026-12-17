import { Router } from "express";
import { autenticar } from "../middlewares/autenticacion.js";
import { validar } from "../middlewares/validar.js";
import { esquemaConfiguracion } from "../validaciones/esquemas.js";
import { obtenerConfiguracion, guardarConfiguracion } from "../controladores/configuracion.controlador.js";

export const rutasConfiguracion = Router();
rutasConfiguracion.use(autenticar);
rutasConfiguracion.get("/", obtenerConfiguracion);
rutasConfiguracion.put("/", validar(esquemaConfiguracion), guardarConfiguracion);
