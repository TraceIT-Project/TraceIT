// Worker de la web: redirige www.traceit.es a traceit.es y sirve el resto
// desde los archivos estáticos de dist/. Solo se ejecuta en las rutas que
// indica "run_worker_first" en wrangler.jsonc (las páginas, no los recursos).
const CANONICAL_HOST = "traceit.es";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === `www.${CANONICAL_HOST}`) {
      url.protocol = "https:";
      url.hostname = CANONICAL_HOST;
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
