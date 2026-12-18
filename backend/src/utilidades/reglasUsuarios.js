// Restricciones simples para no perder el último administrador del sistema.
export function esUltimoAdministrador(usuario, cantidadAdministradores) {
  return usuario.rol === "administrador" && usuario.activo && cantidadAdministradores <= 1;
}

export function cambioPropioProhibido(idEditado, idActual, rol, activo) {
  return idEditado === idActual && (!activo || rol !== "administrador");
}
