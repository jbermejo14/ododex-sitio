// Worker principal de ododex.com. Solo se ejecuta en las rutas que wrangler.jsonc lista en
// `run_worker_first` (secciones retiradas); el resto del sitio lo sirve Cloudflare como estático.
// Responde 410 (Gone) porque le dice a Google que la retirada es definitiva y desindexa antes que un 404.

/** Estado HTTP de una página retirada a propósito. */
export const ESTADO_RETIRADA = 410;

export default {
  /**
   * Devuelve la página 404 del sitio con estado 410 y `noindex`.
   * @param {Request} peticion
   * @param {{ ASSETS: { fetch: (peticion: Request) => Promise<Response> } }} entorno
   * @returns {Promise<Response>}
   */
  async fetch(peticion, entorno) {
    // La ruta ya no existe en los estáticos: ASSETS responde con la 404.html más cercana.
    const pagina404 = await entorno.ASSETS.fetch(peticion);
    const cabeceras = new Headers(pagina404.headers);
    cabeceras.set("X-Robots-Tag", "noindex");
    return new Response(pagina404.body, { status: ESTADO_RETIRADA, headers: cabeceras });
  },
};
