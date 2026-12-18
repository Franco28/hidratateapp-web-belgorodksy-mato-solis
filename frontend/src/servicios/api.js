const urlApi = import.meta.env.VITE_URL_API || "http://localhost:3000/api";

// Todas las consultas al backend pasan por esta función.
export async function solicitar(ruta, { metodo = "GET", datos, token } = {}) {
  const encabezados = { Accept: "application/json" };
  if (datos !== undefined) encabezados["Content-Type"] = "application/json";
  if (token) encabezados.Authorization = `Bearer ${token}`;

  let respuesta;
  try {
    respuesta = await fetch(`${urlApi}${ruta}`, {
      method: metodo,
      headers: encabezados,
      body: datos === undefined ? undefined : JSON.stringify(datos),
    });
  } catch {
    throw new Error("No se pudo conectar con el servidor. Comprobá que la API esté encendida.");
  }

  const resultado = await respuesta.json();
  if (!respuesta.ok) {
    const error = new Error(resultado.mensaje || "No se pudo completar la operación");
    error.estado = respuesta.status;
    throw error;
  }
  return resultado;
}
