import { createContext, useContext, useEffect, useState } from "react";
import { solicitar } from "../servicios/api.js";
import { fechaLocal, totalDelDia, validarCantidad } from "../utilidades/funciones.js";

const ContextoAplicacion = createContext(null);
const CLAVE_TOKEN = "hidratate_token";
const datosVacios = { usuarios: [], consumos: [] };

export function ProveedorAplicacion({ children }) {
  const [token, setToken] = useState(() => sessionStorage.getItem(CLAVE_TOKEN));
  const [usuarioActual, setUsuarioActual] = useState(null);
  const [datos, setDatos] = useState(datosVacios);
  const [cargandoSesion, setCargandoSesion] = useState(Boolean(sessionStorage.getItem(CLAVE_TOKEN)));
  const [aviso, setAviso] = useState("");
  const [errorGuardado, setErrorGuardado] = useState("");

  function salir() {
    sessionStorage.removeItem(CLAVE_TOKEN);
    setToken(null);
    setUsuarioActual(null);
    setDatos({ usuarios: [], consumos: [] });
    setAviso("");
  }

  async function obtenerDatos(tokenActual, usuario) {
    const respuestaConsumos = await solicitar("/consumos", { token: tokenActual });
    let usuarios = [];
    if (usuario.rol === "administrador") {
      const respuestaUsuarios = await solicitar("/usuarios", { token: tokenActual });
      usuarios = respuestaUsuarios.usuarios;
    }
    return { consumos: respuestaConsumos.consumos, usuarios };
  }

  useEffect(() => {
    const tokenGuardado = sessionStorage.getItem(CLAVE_TOKEN);
    if (!tokenGuardado) return;
    let vigente = true;

    async function restaurarSesion() {
      try {
        const { usuario } = await solicitar("/autenticacion/perfil", { token: tokenGuardado });
        const informacion = await obtenerDatos(tokenGuardado, usuario);
        if (vigente) {
          setUsuarioActual(usuario);
          setDatos(informacion);
        }
      } catch (error) {
        if (vigente) {
          salir();
          setErrorGuardado(error.message);
        }
      } finally {
        if (vigente) setCargandoSesion(false);
      }
    }

    restaurarSesion();
    return () => { vigente = false; };
  }, []);

  async function ingresar(correo, contrasena) {
    const respuesta = await solicitar("/autenticacion/login", {
      metodo: "POST",
      datos: { correo, contrasena },
    });
    const informacion = await obtenerDatos(respuesta.token, respuesta.usuario);
    sessionStorage.setItem(CLAVE_TOKEN, respuesta.token);
    setToken(respuesta.token);
    setUsuarioActual(respuesta.usuario);
    setDatos(informacion);
    setErrorGuardado("");
    return true;
  }

  async function agregarConsumo(cantidad) {
    if (!usuarioActual) throw new Error("Tenés que iniciar sesión");
    validarCantidad(cantidad);
    const totalAnterior = totalDelDia(datos.consumos, usuarioActual.id, fechaLocal());
    const { consumo } = await solicitar("/consumos", {
      metodo: "POST", datos: { cantidad }, token,
    });
    setDatos((anterior) => ({ ...anterior, consumos: [consumo, ...anterior.consumos] }));
    setAviso(totalAnterior < usuarioActual.meta && totalAnterior + cantidad >= usuarioActual.meta
      ? "¡Llegaste a tu meta de hoy!" : `Agregaste ${cantidad} ml.`);
  }

  async function eliminarConsumo(id) {
    await solicitar(`/consumos/${id}`, { metodo: "DELETE", token });
    setDatos((anterior) => ({
      ...anterior,
      consumos: anterior.consumos.filter((consumo) => consumo.id !== id),
    }));
    setAviso("Eliminaste un consumo.");
  }

  async function guardarConfiguracion(nombre, meta, recordatorios, minutos) {
    const { usuario } = await solicitar("/configuracion", {
      metodo: "PUT", token,
      datos: { nombre, meta: Number(meta), recordatorios, minutosRecordatorio: Number(minutos) },
    });
    setUsuarioActual(usuario);
    setAviso("Guardaste la configuración.");
  }

  async function crearUsuario(formulario) {
    const { usuario } = await solicitar("/usuarios", {
      metodo: "POST", token, datos: formulario,
    });
    setDatos((anterior) => ({ ...anterior, usuarios: [...anterior.usuarios, usuario] }));
    setAviso("Creaste un usuario.");
  }

  async function modificarUsuario(id, formulario) {
    const { usuario } = await solicitar(`/usuarios/${id}`, {
      metodo: "PUT", token, datos: formulario,
    });
    setDatos((anterior) => ({
      ...anterior,
      usuarios: anterior.usuarios.map((item) => item.id === id ? usuario : item),
    }));
    if (id === usuarioActual.id) setUsuarioActual(usuario);
    setAviso("Actualizaste el usuario.");
  }

  async function eliminarUsuario(id) {
    await solicitar(`/usuarios/${id}`, { metodo: "DELETE", token });
    setDatos((anterior) => ({
      ...anterior,
      usuarios: anterior.usuarios.filter((item) => item.id !== id),
    }));
    setAviso("Eliminaste el usuario y sus registros.");
  }

  return (
    <ContextoAplicacion.Provider value={{
      datos, usuarioActual, cargandoSesion, ingresar, salir,
      agregarConsumo, eliminarConsumo, guardarConfiguracion,
      crearUsuario, modificarUsuario, eliminarUsuario,
      aviso, setAviso, errorGuardado,
    }}>
      {children}
    </ContextoAplicacion.Provider>
  );
}

export function usarAplicacion() {
  const contexto = useContext(ContextoAplicacion);
  if (!contexto) throw new Error("Falta el proveedor de la aplicación.");
  return contexto;
}
