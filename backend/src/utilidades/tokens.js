import jwt from "jsonwebtoken";
function secreto() {
  const valor = process.env.JWT_SECRETO;
  if (!valor || valor.length < 32 || valor.startsWith("reemplazar_")) {
    throw new Error("Configurá JWT_SECRETO con al menos 32 caracteres en .env");
  }
  return valor;
}
export function generarToken(idUsuario) {
  return jwt.sign({ id: idUsuario }, secreto(), { algorithm: "HS256", expiresIn: "2h" });
}
export function verificarToken(token) {
  return jwt.verify(token, secreto(), { algorithms: ["HS256"] });
}
export function verificarConfiguracionJwt() {
  secreto();
}
