export function manejarError(error, req, res, next) {
  if (error.code === "P2002") {
    return res.status(409).json({ mensaje: "Ya existe un registro con esos datos" });
  }
  if (error.code === "P2025") {
    return res.status(404).json({ mensaje: "Registro no encontrado" });
  }
  if (error.code === "P2023") {
    return res.status(400).json({ mensaje: "Identificador inválido" });
  }
  console.error("Error de la API:", error);
  res.status(500).json({ mensaje: "Ocurrió un error en el servidor" });
}
