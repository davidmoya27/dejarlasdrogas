# dejarlasdrogas

Publicación automática de https://dejarlasdrogas.com/.

- `src/articulos/`: un archivo por artículo (los de `00-publicados-a-mano.js` ya estaban en la web y no se regeneran).
- `src/build_articulos.js` + `src/shell.js`: generan la página de cada artículo y el `sitemap.xml`.
- `web/`: archivos fijos que se suben tal cual (la clave de IndexNow).
- `.github/workflows/publicar.yml`: en cada cambio en `main` genera las páginas, las sube por FTP a la raíz de la web (nunca borra nada del servidor), comprueba que responden y avisa a Bing (IndexNow) de los artículos nuevos.

Datos del FTP: Settings → Secrets and variables → Actions (`FTP_HOST`, `FTP_USER`, `FTP_PASS`).

La tarea programada «Artículo DejarLasDrogas» añade cada jueves un archivo nuevo en `src/articulos/`.
