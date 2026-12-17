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
