import {
  listarConsumos, crearConsumo, buscarConsumoPropio, eliminarConsumo,
} from "../modelos/consumo.modelo.js";

function mostrarConsumo(consumo) {
  return {
    id: consumo.id,
    idUsuario: consumo.usuarioId,
    cantidad: consumo.cantidad,
    fecha: consumo.fecha.toISOString(),
  };
}

export async function obtenerConsumos(req, res, next) {
  try {
    const consumos = await listarConsumos(req.usuario.id);
    res.json({ consumos: consumos.map(mostrarConsumo) });
  } catch (error) {
    next(error);
  }
}

export async function agregarConsumo(req, res, next) {
  try {
    const consumo = await crearConsumo(req.usuario.id, req.body.cantidad);
    res.status(201).json({ consumo: mostrarConsumo(consumo) });
  } catch (error) {
    next(error);
  }
}

export async function quitarConsumo(req, res, next) {
  try {
    const consumo = await buscarConsumoPropio(req.usuario.id, req.params.id);
    if (!consumo) return res.status(404).json({ mensaje: "Consumo no encontrado" });
    await eliminarConsumo(consumo.id);
    res.json({ mensaje: "Consumo eliminado" });
  } catch (error) {
    next(error);
  }
}
