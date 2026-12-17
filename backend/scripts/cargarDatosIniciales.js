import "dotenv/config";
import { baseDatos } from "../src/configuracion/baseDatos.js";
import { cifrarContrasena } from "../src/utilidades/contrasenas.js";

const cuentas = [
  { nombre: "Administrador", correo: "admin@hidratate.app", contrasena: "Admin123!", rol: "administrador" },
  { nombre: "Usuario de prueba", correo: "usuario@hidratate.app", contrasena: "Usuario123!", rol: "usuario" },
];
try {
  for (const cuenta of cuentas) {
    const existente = await baseDatos.usuario.findUnique({ where: { correo: cuenta.correo } });
    if (existente) {
      console.log(`Ya existe ${cuenta.correo}; no se modificó su contraseña.`);
      continue;
    }
    const hash = await cifrarContrasena(cuenta.contrasena);
    await baseDatos.usuario.create({
      data: { nombre: cuenta.nombre, correo: cuenta.correo, contrasena: hash, rol: cuenta.rol },
    });
    console.log(`Cuenta creada: ${cuenta.correo}`);
  }
} catch (error) {
  console.error("No se pudieron cargar las cuentas", error);
  process.exitCode = 1;
} finally {
  await baseDatos.$disconnect();
}
