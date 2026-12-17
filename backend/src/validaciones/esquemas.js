import Joi from "joi";
export const esquemaIngreso = Joi.object({
  correo: Joi.string().email().trim().lowercase().max(120).required(),
  contrasena: Joi.string().required(),
});

const nombre = Joi.string().trim().min(2).max(60);
const correo = Joi.string().trim().lowercase().email().max(120);
const rol = Joi.string().valid("usuario", "administrador");

export const esquemaCrearUsuario = Joi.object({
  nombre: nombre.required(),
  correo: correo.required(),
  contrasena: Joi.string().min(8).max(72).required(),
  rol: rol.required(),
});

export const esquemaEditarUsuario = Joi.object({
  nombre: nombre.required(),
  correo: correo.required(),
  contrasena: Joi.string().min(8).max(72).allow("").optional(),
  rol: rol.required(),
  activo: Joi.boolean().required(),
});

export const esquemaConsumo = Joi.object({
  cantidad: Joi.number().integer().min(1).max(5000).required(),
});

export const esquemaConfiguracion = Joi.object({
  nombre: nombre.required(),
  meta: Joi.number().integer().min(250).max(10000).multiple(250).required(),
  recordatorios: Joi.boolean().required(),
  minutosRecordatorio: Joi.number().valid(30, 60, 120).required(),
});
