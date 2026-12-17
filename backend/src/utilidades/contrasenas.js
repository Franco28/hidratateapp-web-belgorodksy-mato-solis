import bcrypt from "bcrypt";
export async function cifrarContrasena(contrasena) {
  return bcrypt.hash(contrasena, 10);
}
export async function verificarContrasena(contrasena, hash) {
  return bcrypt.compare(contrasena, hash);
}
