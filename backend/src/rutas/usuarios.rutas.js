import { Router } from "express";
import { autenticar } from "../middlewares/autenticacion.js";
import { autorizar } from "../middlewares/autorizar.js";
import { validar } from "../middlewares/validar.js";
import { esquemaCrearUsuario, esquemaEditarUsuario } from "../validaciones/esquemas.js";
import { obtenerUsuarios, agregarUsuario, editarUsuario, quitarUsuario } from "../controladores/usuarios.controlador.js";

export const rutasUsuarios = Router();
rutasUsuarios.use(autenticar, autorizar("administrador"));
rutasUsuarios.get("/", obtenerUsuarios);
rutasUsuarios.post("/", validar(esquemaCrearUsuario), agregarUsuario);
rutasUsuarios.put("/:id", validar(esquemaEditarUsuario), editarUsuario);
rutasUsuarios.delete("/:id", quitarUsuario);
