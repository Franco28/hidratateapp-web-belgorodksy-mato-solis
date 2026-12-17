import { Router } from "express";
import { ingresar, perfil } from "../controladores/autenticacion.controlador.js";
import { autenticar } from "../middlewares/autenticacion.js";
import { validar } from "../middlewares/validar.js";
import { esquemaIngreso } from "../validaciones/esquemas.js";
export const rutasAutenticacion = Router();
rutasAutenticacion.post("/login", validar(esquemaIngreso), ingresar);
rutasAutenticacion.get("/perfil", autenticar, perfil);
