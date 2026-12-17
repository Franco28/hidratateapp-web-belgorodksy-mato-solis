import { buscarUsuarioPorCorreo, buscarUsuarioPorId } from "../modelos/usuario.modelo.js";
import { verificarContrasena } from "../utilidades/contrasenas.js";
import { generarToken } from "../utilidades/tokens.js";

export async function ingresar(req, res, next) {
  try {
    const { correo, contrasena } = req.body;
    const usuario = await buscarUsuarioPorCorreo(correo);
    const valida = usuario?.activo && await verificarContrasena(contrasena, usuario.contrasena);
    if (!valida) return res.status(401).json({ mensaje: "Correo o contraseña incorrectos" });
    res.json({ token: generarToken(usuario.id), usuario: await buscarUsuarioPorId(usuario.id) });
  } catch (error) {
    next(error);
  }
}
export function perfil(req, res) {
  res.json({ usuario: req.usuario });
}
