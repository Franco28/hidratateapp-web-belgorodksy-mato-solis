import {
  listarUsuarios, buscarUsuarioPorId, buscarUsuarioPorCorreo,
  crearUsuario, actualizarUsuario, eliminarUsuario, contarAdministradoresActivos,
} from "../modelos/usuario.modelo.js";
import { cifrarContrasena } from "../utilidades/contrasenas.js";
import { esUltimoAdministrador, cambioPropioProhibido } from "../utilidades/reglasUsuarios.js";

export async function obtenerUsuarios(req, res, next) {
  try {
    res.json({ usuarios: await listarUsuarios() });
  } catch (error) {
    next(error);
  }
}

export async function agregarUsuario(req, res, next) {
  try {
    const { nombre, correo, contrasena, rol } = req.body;
    if (await buscarUsuarioPorCorreo(correo)) {
      return res.status(409).json({ mensaje: "El correo ya está registrado" });
    }
    const usuario = await crearUsuario({
      nombre, correo, rol, contrasena: await cifrarContrasena(contrasena),
    });
    res.status(201).json({ usuario });
  } catch (error) {
    next(error);
  }
}

export async function editarUsuario(req, res, next) {
  try {
    const usuario = await buscarUsuarioPorId(req.params.id);
    if (!usuario) return res.status(404).json({ mensaje: "Usuario no encontrado" });

    const { nombre, correo, contrasena, rol, activo } = req.body;
    const correoEnUso = await buscarUsuarioPorCorreo(correo);
    if (correoEnUso && correoEnUso.id !== usuario.id) {
      return res.status(409).json({ mensaje: "El correo ya está registrado" });
    }
    if (cambioPropioProhibido(usuario.id, req.usuario.id, rol, activo)) {
      return res.status(403).json({ mensaje: "No podés desactivar tu cuenta ni quitarte el rol administrador" });
    }
    if (usuario.rol === "administrador" && usuario.activo && (!activo || rol !== "administrador")) {
      if (esUltimoAdministrador(usuario, await contarAdministradoresActivos())) {
        return res.status(409).json({ mensaje: "Debe quedar al menos un administrador activo" });
      }
    }

    const cambios = { nombre, correo, rol, activo };
    if (contrasena) cambios.contrasena = await cifrarContrasena(contrasena);
    const modificado = await actualizarUsuario(usuario.id, cambios);
    res.json({ usuario: modificado });
  } catch (error) {
    next(error);
  }
}

export async function quitarUsuario(req, res, next) {
  try {
    const usuario = await buscarUsuarioPorId(req.params.id);
    if (!usuario) return res.status(404).json({ mensaje: "Usuario no encontrado" });
    if (usuario.id === req.usuario.id) {
      return res.status(403).json({ mensaje: "No podés eliminar tu propia cuenta" });
    }
    if (esUltimoAdministrador(usuario, await contarAdministradoresActivos())) {
      return res.status(409).json({ mensaje: "Debe quedar al menos un administrador activo" });
    }
    await eliminarUsuario(usuario.id);
    res.json({ mensaje: "Usuario eliminado" });
  } catch (error) {
    next(error);
  }
}
