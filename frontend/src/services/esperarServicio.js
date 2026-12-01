export async function esperarServicio(consultar, { signal, alEsperar } = {}) {
  const limite = Date.now() + 240000;
  while (true) {
    signal?.throwIfAborted();
    const intento = AbortSignal.timeout(Math.min(30000, Math.max(1, limite - Date.now())));
    try {
      return await consultar(signal ? AbortSignal.any([signal, intento]) : intento);
    } catch (error) {
      signal?.throwIfAborted();
      const temporal = intento.aborted || error.cause instanceof TypeError ||
        [502, 503, 504].includes(error.status);
      if (!temporal || !navigator.onLine) throw error;
      if (Date.now() >= limite) {
        throw new Error("El servidor sigue sin responder. Vuelve a intentarlo en unos minutos.");
      }
      alEsperar?.();
      await new Promise(resolve => setTimeout(resolve, 5000));
    }
  }
}
