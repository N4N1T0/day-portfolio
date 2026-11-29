# Plan de acciÃ³n

## Fase 1: CrÃ­ticos (semana 1)

1. Arreglar slug `undefined` en `/blog` y `/projects` (usar `entry.id`/`entry.slug` segÃºn la versiÃ³n de content collections; en Astro 5+ `post.id`, no `post.slug`). Corrige tambiÃ©n el RSS.
2. Corregir rutas de nav: `/info/about`, `/info/contact`, `/contact` (quitar `.mdx` de los slugs / generar pÃ¡ginas).
3. Sitemap: excluir `.mdx` y regenerar con URLs limpias; filtrar 404s.
4. robots.txt: `Sitemap: https://www.dayanaabuinrios.marketing/sitemap-index.xml`.
5. JSON-LD Person: `url` real (usar `Astro.site`), email vÃ¡lido, quitar `birthDate`, aÃ±adir `sameAs` (LinkedIn, Threads).

## Fase 2: Altos (semanas 2-3)

6. Canonical + meta description Ãºnicos en todas las pÃ¡ginas (layout base).
7. Quitar `author/creator/designer/publisher` de otra persona o ponerlo bien.
8. Reescribir title/description de la home con keywords (p. ej. "Dayana Abuin Rios | Marketing, copywriting y localizaciÃ³n").
9. Apex â†’ www con 308/301 (config de dominio en Vercel).
10. Arreglar encoding UTF-8 (`Iï¿½m`).

## Fase 3: Contenido y autoridad (mes 2)

11. Ampliar home y About (experiencia, servicios, CTA); aÃ±adir Article schema a posts, ProfilePage/Person en About.
12. Alt descriptivos, `og:image` con dimensiones, favicon con MIME correcto.
13. Cabeceras de seguridad en `vercel.ts`/`vercel.json`.
14. Definir idioma objetivo; `hreflang` si hay versiÃ³n ES.

## Fase 4: MonitorizaciÃ³n

15. Alta en Google Search Console + Bing; enviar `sitemap-index.xml`.
16. Medir CWV (PageSpeed/CrUX) tras fixes; re-auditar.
