const CAL = 'https://cal.com/david-m.a-ari7w2';
const SITE = 'https://dejarlasdrogas.com/';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fav = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 34 34"><circle cx="17" cy="17" r="16" fill="#0f3b3a"/><circle cx="17" cy="19" r="6" fill="#c2461f"/><path d="M5 23h24" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></svg>');
// Cloudflare Web Analytics (sin cookies). Añadido el 05-12-2026. Debe ir en todas las páginas, justo antes de </body>.
const ANALYTICS = `<!-- Cloudflare Web Analytics --><script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "edca4cb3b243484cb41025244ba296d7"}'></script><!-- End Cloudflare Web Analytics -->`;
// Barra fija inferior en móvil (06-12-2026): guía gratuita + reservar. Solo se ve en pantallas ≤ 760 px.
const SBAR_CSS = `.sbar{display:none}@media(max-width:760px){.sbar{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:9;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:rgba(255,255,255,.97);border-top:1px solid #d5e2db;box-shadow:0 -4px 16px rgba(0,0,0,.08)}.sbar a{flex:1;display:flex;align-items:center;justify-content:center;text-align:center;min-height:46px;padding:6px 10px;border-radius:999px;font:700 15px/1.2 Manrope,system-ui,sans-serif;text-decoration:none;background:#0f3b3a;color:#fff !important}.sbar a.r{background:#c2461f}body{padding-bottom:76px}}`;
const SBAR = `<div class="sbar"><a href="guia-gratuita.html">Guía gratis para familias</a><a class="r" href="${CAL}" target="_blank" rel="noopener">Reservar consulta</a></div>`;
const css = `
*{box-sizing:border-box;min-width:0}
body{margin:0;background:#fff;color:#14302e;font:17px/1.7 'Source Sans 3',system-ui,sans-serif;overflow-x:clip}
a{color:#0f3b3a}a:hover{color:#c2461f}
h1,h2,h3{font-family:Manrope,system-ui,sans-serif;color:#0f3b3a;text-wrap:balance}
html{scroll-behavior:smooth;scroll-padding-top:80px}
.top{position:sticky;top:0;z-index:5;background:rgba(255,255,255,.95);backdrop-filter:blur(8px);border-bottom:1px solid #e3ebe6}
.top nav{max-width:1240px;margin:0 auto;padding:14px max(5vw,16px);display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap}
.logo{display:flex;align-items:center;gap:10px;text-decoration:none;color:#0f3b3a;font:800 19px Manrope,sans-serif}
.links{display:flex;gap:26px;font-weight:600;font-size:16px;flex-wrap:wrap}.links a{text-decoration:none}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;background:#c2461f;color:#fff !important;text-decoration:none;font-weight:700;padding:12px 22px;border-radius:999px}
.btn:hover{background:#a93b19}
.hero{background:#0f3b3a;color:#fff}
.hero div{max-width:820px;margin:0 auto;padding:clamp(36px,6vw,72px) max(5vw,16px)}
.crumbs{font-size:14px;color:#bcd4ca;margin:0 0 14px}.crumbs a{color:#bcd4ca}
.hero h1{color:#fff;margin:0;font-size:clamp(32px,4.6vw,50px);line-height:1.08;font-weight:800;letter-spacing:-.02em}
.lead{font-size:19px;color:#d6e6df;margin:20px 0 0}
.meta{font-size:15px;color:#f3b49d;margin:18px 0 0;font-weight:600}
article{max-width:720px;margin:0 auto;padding:clamp(32px,5vw,64px) max(5vw,16px)}
article h2{font-size:clamp(25px,3vw,32px);line-height:1.15;margin:44px 0 12px}
article h3{font-size:20px;margin:28px 0 6px}
article p{margin:0 0 16px}article ul{margin:0 0 18px;padding-left:22px}article li{margin-bottom:6px}
.aviso{background:#fbe9e2;color:#5a1f0c;border-radius:16px;padding:20px 22px;margin:24px 0;font-size:16px}
.cta{background:#e7efe9;border-radius:22px;padding:28px;margin:40px 0}
.cta h2{margin:0 0 8px;font-size:26px}.cta p{margin:0 0 18px}
.cta .alt{display:block;margin-top:14px;font-size:15px}
.faq details{border-bottom:1px solid #d5e2db;padding:14px 0}
.faq summary{cursor:pointer;font:700 18px Manrope,sans-serif;color:#0f3b3a;list-style:none;min-height:44px;display:flex;align-items:center}
.faq summary::-webkit-details-marker{display:none}.faq details p{margin:8px 0 0}
.rel{background:#e7efe9}.rel div{max-width:1040px;margin:0 auto;padding:clamp(36px,5vw,64px) max(5vw,16px)}
.rel h2{margin:0 0 20px;font-size:28px}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}
.cards a{background:#fff;border-radius:18px;padding:24px;text-decoration:none;display:block}
.cards strong{display:block;font:700 19px/1.3 Manrope,sans-serif;color:#0f3b3a;margin-bottom:6px}.cards span{font-size:15px;color:#3d5550}
footer{background:#0a2a29;color:#bcd4ca;font-size:15px}
footer div{max-width:1240px;margin:0 auto;padding:32px max(5vw,16px);display:flex;flex-wrap:wrap;gap:16px;justify-content:space-between}
footer a{color:#bcd4ca}
@media(max-width:760px){.links{display:none}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
${SBAR_CSS}`;
const head = ({ title, desc, url, type = 'article', ld }) => `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="${type}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<link rel="icon" href="${fav}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;700;800&family=Source+Sans+3:wght@400;600&display=swap" rel="stylesheet">
${ld ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>` : ''}
<style>${css}</style>
</head>
<body>
<header class="top"><nav>
<a class="logo" href="./"><svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="16" fill="#0f3b3a"/><circle cx="17" cy="19" r="6" fill="#c2461f"/><path d="M5 23h24" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></svg><span>DejarLasDrogas<span style="color:#c2461f">.com</span></span></a>
<div class="links"><a href="./#historia">Mi historia</a><a href="./#programa">El programa</a><a href="./#familias">Familias</a><a href="./#guias">Guías</a><a href="./#consultas">Consultas</a></div>
<a class="btn" href="${CAL}" target="_blank" rel="noopener">Reservar consulta</a>
</nav></header>`;
const footer = () => `<footer><div>
<span>© 2026 DejarLasDrogas.com · <a href="mailto:ayuda@dejarlasdrogas.com">ayuda@dejarlasdrogas.com</a></span>
<span><a href="./">Inicio</a> · <a href="aviso-legal.html">Aviso legal</a> · <a href="privacidad.html">Privacidad</a> · <a href="cookies.html">Cookies</a></span>
</div></footer>
${SBAR}
${ANALYTICS}
</body>
</html>
`;
module.exports = { CAL, SITE, esc, css, head, footer, ANALYTICS, SBAR, SBAR_CSS };
