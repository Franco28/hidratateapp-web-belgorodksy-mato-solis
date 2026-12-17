import { baseDatos } from "../configuracion/baseDatos.js";

export function listarConsumos(usuarioId) {
  return baseDatos.consumo.findMany({
    where: { usuarioId },
    orderBy: { fecha: "desc" },
  });
}

export function crearConsumo(usuarioId, cantidad) {
  return baseDatos.consumo.create({ data: { usuarioId, cantidad } });
}

export function buscarConsumoPropio(usuarioId, id) {
  return baseDatos.consumo.findFirst({ where: { id, usuarioId } });
}

export function eliminarConsumo(id) {
  return baseDatos.consumo.delete({ where: { id } });
}
