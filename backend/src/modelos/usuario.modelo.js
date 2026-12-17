import { baseDatos } from "../configuracion/baseDatos.js";

// Estos campos se pueden enviar al frontend, sin incluir el hash de contraseña.
export const camposUsuario = {
  id: true, nombre: true, correo: true, rol: true, activo: true,
  meta: true, recordatorios: true, minutosRecordatorio: true,
};
export function buscarUsuarioPorCorreo(correo) {
  return baseDatos.usuario.findUnique({ where: { correo } });
}
export function buscarUsuarioPorId(id) {
  return baseDatos.usuario.findUnique({ where: { id }, select: camposUsuario });
}

export function listarUsuarios() {
  return baseDatos.usuario.findMany({ select: camposUsuario, orderBy: { nombre: "asc" } });
}

export function crearUsuario(datos) {
  return baseDatos.usuario.create({ data: datos, select: camposUsuario });
}

export function actualizarUsuario(id, datos) {
  return baseDatos.usuario.update({ where: { id }, data: datos, select: camposUsuario });
}

export function eliminarUsuario(id) {
  return baseDatos.usuario.delete({ where: { id } });
}

export function contarAdministradoresActivos() {
  return baseDatos.usuario.count({ where: { rol: "administrador", activo: true } });
}
