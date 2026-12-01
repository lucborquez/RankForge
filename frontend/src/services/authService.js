import { request } from "./api.js";

// Iniciar sesión
export async function iniciarSesion(email, password, { signal, alEsperar } = {}) {
  const limite = Date.now() + 240000;
  while (true) {
    signal?.throwIfAborted();
    const intento = AbortSignal.timeout(Math.min(30000, Math.max(1, limite - Date.now())));
    try {
      return await request("/api/auth/login", {
        method: "POST",
        json: { email, password },
        signal: signal ? AbortSignal.any([signal, intento]) : intento,
      });
    } catch (error) {
      signal?.throwIfAborted();
      const temporal = intento.aborted || error.cause instanceof TypeError ||
        [502, 503, 504].includes(error.status);
      if (!temporal || !navigator.onLine) throw error;
      if (Date.now() >= limite) {
        throw new Error("El servicio de acceso sigue sin responder. Vuelve a intentarlo en unos minutos.");
      }
      alEsperar?.();
      await new Promise(resolve => setTimeout(resolve, 5000));
    }
  }
}

// Registrar una nueva cuenta
export async function registrarCuenta(email, password) {
  return request("/api/auth/registro", {
    method: "POST",
    json: {
      email,
      password,
    },
  });
}

// Convertir los roles del backend al formato del frontend
export function normalizarRol(rol) {
  switch (rol?.toUpperCase()) {
    case "ADMIN":
      return "administrador";
    case "ORGANIZADOR":
      return "organizador";
    case "JUGADOR":
      return "jugador";
    default:
      return "visitante";
  }
}
