import { verificarToken } from "../utilidades/tokens.js";
import { buscarUsuarioPorId } from "../modelos/usuario.modelo.js";

export async function autenticar(req, res, next) {
  const coincidencia = /^Bearer (\S+)$/.exec(req.headers.authorization || "");
  if (!coincidencia) return res.status(401).json({ mensaje: "Debés iniciar sesión" });

  let datosToken;
  try {
    datosToken = verificarToken(coincidencia[1]);
  } catch {
    return res.status(401).json({ mensaje: "La sesión venció o no es válida" });
  }
  if (typeof datosToken.id !== "string") {
    return res.status(401).json({ mensaje: "Token inválido" });
  }

  try {
    const usuario = await buscarUsuarioPorId(datosToken.id);
    if (!usuario?.activo) {
      return res.status(401).json({ mensaje: "La cuenta no está disponible" });
    }
    req.usuario = usuario;
    next();
  } catch (error) {
    next(error);
  }
}
