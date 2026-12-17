export function validar(esquema) {
  return (req, res, next) => {
    const { error, value } = esquema.validate(req.body, { abortEarly: false });
    if (error) return res.status(400).json({ mensaje: error.details[0].message });
    req.body = value;
    next();
  };
}
