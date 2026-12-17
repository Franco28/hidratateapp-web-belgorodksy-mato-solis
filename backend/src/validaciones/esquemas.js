import Joi from "joi";
export const esquemaIngreso = Joi.object({
  correo: Joi.string().email().trim().lowercase().max(120).required(),
  contrasena: Joi.string().required(),
});
