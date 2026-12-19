// Genera las páginas de artículos y el sitemap a partir de articulos.js
const fs = require('fs');
const { CAL, SITE, esc, head, footer } = require('./shell.js');
const arts = require('./articulos.js');
const OUT = process.env.OUT || 'web';
const TODAY = process.env.TODAY || new Date().toISOString().slice(0, 10);

// Páginas fijas que no son artículos y deben estar en el sitemap (05-12-2026: guía gratuita para familias)
const EXTRA_URLS = ['guia-gratuita.html'];

// Bloque de captación de la guía gratuita (05-12-2026). Va antes del CTA de reserva en todos los artículos.
const LEAD_CSS = '.lead-box{display:flex;gap:20px;align-items:center;background:#0f3b3a;color:#fff;border-radius:22px;padding:22px 24px;margin:36px 0}.lead-box img{width:84px;flex:none;border-radius:6px;box-shadow:0 6px 18px rgba(0,0,0,.3);transform:rotate(-3deg)}.lead-box strong{display:block;font:800 19px/1.25 Manrope,sans-serif;color:#fff;margin-bottom:4px}.lead-box span{display:block;font-size:15px;color:#d6e6df;margin-bottom:12px}.lead-box a.btn{min-height:40px;padding:9px 18px;font-size:15px}@media(max-width:560px){.lead-box{flex-direction:column;text-align:center}}';
const leadBox = (a) => {
  const k = a.leadKicker || (a.cta && a.cta.k === 'familias' ? 'Guía gratuita para padres y familiares' : '¿Es un familiar tuyo quien consume?');
  return `<style>${LEAD_CSS}</style>
<div class="lead-box"><img src="descargas/portada-guia-72-horas.jpg" alt="" width="84" height="119"><div><strong>${esc(k)}</strong><span>Descarga gratis la guía «Mi hijo consume drogas: qué hacer en las primeras 72 horas». 9 páginas, con un plan para imprimir.</span><a class="btn" href="guia-gratuita.html">Descargar la guía gratis</a></div></div>`;
};
// Recuadro intermedio (06-12-2026): solo en artículos para familias (cta.k = familias), antes del 3.er h2 del cuerpo.
const MID_CSS = '.lead-mid{border:2px solid #0f3b3a;border-radius:18px;padding:18px 20px;margin:28px 0;background:#f4f8f5}.lead-mid strong{display:block;font:800 18px/1.3 Manrope,sans-serif;color:#0f3b3a;margin-bottom:4px}.lead-mid p{margin:0 0 10px;font-size:16px}.lead-mid a{font-weight:700;color:#c2461f}';
const midBox = () => `<style>${MID_CSS}</style>
<div class="lead-mid"><strong>¿Acabas de descubrirlo? Empieza por aquí</strong><p>Te envío gratis la guía «Qué hacer en las primeras 72 horas»: qué decir, qué evitar y un plan para imprimir.</p><a href="guia-gratuita.html">Quiero la guía gratis →</a></div>`;
const withMid = (a) => {
  const body = a.body.trim();
  if (!(a.cta && a.cta.k === 'familias')) return body;
  let n = 0;
  const i = body.replace(/<h2/g, (m) => (++n === 3 ? '\u0000' : m)).indexOf('\u0000');
  return i < 0 ? body : body.slice(0, i) + midBox() + '\n' + body.slice(i);
};

const page = (a) => {
  const url = SITE + a.slug + '.html';
  const others = arts.filter((x) => x.slug !== a.slug).slice(-3);
  const date = a.date || TODAY;
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Article', headline: a.title, description: a.desc, inLanguage: 'es', mainEntityOfPage: url, datePublished: date, dateModified: date,
      author: { '@type': 'Person', name: 'David', url: SITE + '#historia', description: 'Persona en recuperación con más de 17 años sin consumir.' },
      publisher: { '@type': 'Organization', name: 'DejarLasDrogas.com', url: SITE } },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE }, { '@type': 'ListItem', position: 2, name: a.title, item: url }] },
    { '@type': 'FAQPage', mainEntity: a.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ] };
  const ctaUrl = { orientacion: CAL + '/llamada-de-orientacion', individual: CAL + '/sesion-individual', familias: CAL + '/sesion-para-familias', acompanamiento: CAL + '/acompanamiento-completo' }[a.cta.k] || CAL;
  return head({ title: a.seoTitle, desc: a.desc, url, ld }) + `
<section class="hero"><div>
<p class="crumbs"><a href="./">Inicio</a> › Guías</p>
<h1>${esc(a.title)}</h1>
<p class="lead">${esc(a.lead)}</p>
<p class="meta">Por David · Más de 17 años en recuperación · Lectura de ${a.read}</p>
</div></section>
<article>
${withMid(a)}
${leadBox(a)}
<div class="cta">
<h2>${esc(a.cta.t)}</h2>
<p>${esc(a.cta.d)}</p>
<a class="btn" href="${ctaUrl}" target="_blank" rel="noopener">${esc(a.cta.b)}</a>
<a class="alt" href="mailto:ayuda@dejarlasdrogas.com">O escríbeme a ayuda@dejarlasdrogas.com</a>
</div>
<section class="faq">
<h2>Preguntas frecuentes</h2>
${a.faqs.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n')}
</section>
<p style="font-size:14px;color:#5b6f69;margin-top:32px">Este contenido se basa en la experiencia personal del autor y no sustituye el consejo de un médico o psicólogo. Ante cualquier duda sobre tu salud, consulta con un profesional sanitario.</p>
</article>
<section class="rel"><div>
<h2>Sigue leyendo</h2>
<div class="cards">
${others.map((o) => `<a href="${o.slug}.html"><strong>${esc(o.title)}</strong><span>${esc(o.desc)}</span></a>`).join('\n')}
<a href="./#historia"><strong>Mi historia: de la heroína a más de 17 años limpio</strong><span>Cómo salí después de 18 años atrapado en las drogas.</span></a>
</div>
</div></section>
` + footer();
};

fs.mkdirSync(OUT, { recursive: true });
const only = process.env.ONLY; // generar solo un slug (opcional)
for (const a of arts) if (!a.stub && (!only || a.slug === only)) fs.writeFileSync(`${OUT}/${a.slug}.html`, page(a));
const urls = ['', ...EXTRA_URLS, ...arts.map((a) => a.slug + '.html')];
fs.writeFileSync(`${OUT}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>\n    <loc>${SITE}${u}</loc>\n    <lastmod>${TODAY}</lastmod>\n  </url>`).join('\n')}
</urlset>
`);
console.log('OK:', arts.map((a) => a.slug).join(', '));
