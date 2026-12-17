import { buscarUsuarioPorId, actualizarUsuario } from "../modelos/usuario.modelo.js";

export function obtenerConfiguracion(req, res) {
  res.json({ usuario: req.usuario });
}

export async function guardarConfiguracion(req, res, next) {
  try {
    const { nombre, meta, recordatorios, minutosRecordatorio } = req.body;
    const usuario = await actualizarUsuario(req.usuario.id, {
      nombre, meta, recordatorios, minutosRecordatorio,
    });
    res.json({ usuario });
  } catch (error) {
    next(error);
  }
}
