// Cloudflare Pages Function solo para "/": manda a /es/ o /en/ según el idioma del navegador,
// como la redirección con "has: accept-language" de vercel.json. El resto del sitio es estático
// y no pasa por ninguna función (no consume la cuota de Workers).
export function onRequestGet({ request }) {
  const idioma = request.headers.get('accept-language') ?? ''
  const destino = /^\s*es/i.test(idioma) ? '/es/' : '/en/'
  return new Response(null, { status: 302, headers: { Location: destino, Vary: 'Accept-Language', 'Cache-Control': 'private, max-age=0' } })
}
