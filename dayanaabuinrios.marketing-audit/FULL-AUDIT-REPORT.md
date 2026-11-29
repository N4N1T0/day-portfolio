# SEO Audit: https://www.dayanaabuinrios.marketing/ (2026-11-29)

Tipo: portfolio personal (Astro 7, Vercel). Alcance: homepage + 6 URLs del sitemap + rutas de nav. Sin CWV de campo, sin screenshots (runtime claude-seo no listo; auditorÃ­a manual con curl).

## SEO Health Score: ~42/100

| CategorÃ­a   | Peso | Nota                                            |
| ------------ | ---- | ----------------------------------------------- |
| Technical    | 22%  | 40                                              |
| Content      | 23%  | 40                                              |
| On-page      | 20%  | 45                                              |
| Schema       | 10%  | 25                                              |
| Performance  | 10%  | 85 (TTFB 0,27 s, HTML 38 KB; sin medir LCP/INP) |
| AI readiness | 10%  | 35                                              |
| Images       | 5%   | 60                                              |

## CrÃ­ticos

1. **Enlaces a posts y proyectos rotos**: `/blog/` y `/projects/` enlazan a `/blog/undefined/` y `/projects/undefined/` (404). El RSS tambiÃ©n emite `/blog/undefined`. NingÃºn post ni proyecto es alcanzable desde la UI.
2. **NavegaciÃ³n 404**: la home enlaza `/info/about`, `/info/contact` y `/contact` â†’ todos 404. About/Contact solo responden en `/info/about.mdx/`.
3. **Sitemap con URLs errÃ³neas**: lista `.mdx/` (`/blog/Blog_1_The%20Advantages...mdx/`, `/info/about.mdx/`, `/projects/project-1.mdx/`), con espacios codificados y mayÃºsculas. Las URLs limpias de posts devuelven 404. Fugan el nombre de archivo y estÃ¡n indexables.
4. **robots.txt apunta a `/sitemap.xml` (404)**. El real es `/sitemap-index.xml`.
5. **Schema Person con `url: "http://localhost:4321"`**, `email: "dayana.abuinr@gmailcom"` (falta punto) y `birthDate` publicado (dato personal). Sin `sameAs`.

## Altos

- PÃ¡ginas internas (`/blog/`, `/projects/`, `/info/about.mdx/`) sin `meta description` ni `canonical` (solo la home los tiene).
- Home: 1 `<h1>` bien, pero `<title>` genÃ©rico ("Dayana Abuin Rios - Portfolio") sin keywords ni propuesta. Description de 53 caracteres, sin valor.
- TÃ­tulos de pÃ¡gina: `/projects/` se titula "Portfolio | ..." (inconsistente con la ruta).
- `<meta name="author/creator/designer/publisher">` = otra persona (Adrian Alvarez Alonso) en un sitio de Dayana. SeÃ±al E-E-A-T contradictoria.
- Apex â†’ www con **307 temporal**; deberÃ­a ser 308/301.
- Contenido home: 224 palabras. Sin ubicaciÃ³n, servicios ni CTA indexable con keywords.
- Encoding: caracteres rotos (`Iï¿½m`, `ï¿½`) en el HTML (charset/UTF-8 en origen).

## Medios

- `<link rel="icon" type="image/svg+xml" href="/favicon/favicon.ico">`: tipo MIME incorrecto.
- RSS con `title="Your Site's Title"` (plantilla sin cambiar) y link duplicado.
- Imagen de perfil: `alt="Dayana's Profile"` (mejorable), `loading=eager` correcto, `og:image` presente. Falta `og:image:width/height`.
- Sin `hreflang`/`lang`: `<html lang="en">` pero el nombre/contacto sugiere audiencia ES/BE; decidir idioma objetivo.
- `Cache-Control: max-age=0, must-revalidate` en HTML: OK; faltan cabeceras de seguridad (CSP, X-Content-Type-Options, X-Frame-Options, Referrer-Policy). HSTS presente.
- `/llms.txt` ausente (opcional, Google lo ignora).
- Blog: 4 posts visibles en el Ã­ndice, pero sitemap lista 4 con nombres distintos (uno no coincide con el tÃ­tulo "Is AI Transforming Language Professions?"). Revisar.

## QuÃ© funciona

HTTPS + HSTS, respuesta rÃ¡pida, HTML ligero, canonical y OG/Twitter en home, `robots.txt` permisivo, sitemap generado, RSS existente, 1 H1 en home.

## Limitaciones

No se midiÃ³ CrUX/Lighthouse, no hay GSC/GA4, no se rastreÃ³ contenido de posts (inaccesibles por el bug `undefined`), no se evaluÃ³ backlinks.
