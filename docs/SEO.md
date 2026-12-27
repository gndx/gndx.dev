# SEO de gndx.dev

## Publicación

1. Edita las versiones del artículo en `src/content/blog/{es,en,pt}`. Conserva el slug al mejorar el título. Si una traducción usa otro slug, verifica que la fecha original coincida y que la página se enlace con la traducción correcta.
2. Usa un título y una descripción específicos en cada idioma. Revisa el H1, los enlaces a artículos relacionados y el texto alternativo de las imágenes. Cambia `updatedDate` cuando hayas revisado el contenido de forma sustancial.
3. Reutiliza los temas definidos en [categories.ts](../src/i18n/categories.ts). Para añadir un tema, registra el slug, el nombre y el resumen de cada idioma y asigna el tema a las versiones correspondientes del artículo. La categoría de IA usa `ia`, `ai` e `ia` en español, inglés y portugués.
4. Enlaza directamente a la URL canónica de cada página, con la barra final. Si una ruta cambia, agrega una redirección 301 al destino final en [public/_redirects](../public/_redirects). Actualiza también las reglas antiguas que apuntaban a la URL reemplazada.
5. Ejecuta `npm test` antes de subir los cambios. Tras el despliegue de la misma revisión en Cloudflare, ejecuta `npm run seo:live` desde la carpeta del proyecto.

## Señales que se verifican

- El [índice de sitemaps](https://gndx.dev/sitemap-index.xml) se declara en `robots.txt`. Astro incluye páginas canónicas e indexables. Las etiquetas siguen disponibles con `noindex,follow`.
- El HTML declara los enlaces recíprocos `hreflang` para español, inglés y portugués. La versión predeterminada es la española. Los enlaces del selector deben coincidir con ellos. Consulta la [guía de versiones localizadas de Google](https://developers.google.com/search/docs/specialty/international/localized-versions?hl=es).
- Las pruebas revisan el HTML compilado, los enlaces internos, los metadatos únicos, las traducciones, el marcado de artículos y colecciones y los destinos locales de las redirecciones permanentes.
- `seo:live` compara el sitemap publicado con `dist/client`. Descarga las páginas sin seguir redirecciones, comprueba las respuestas HTTP y compara título, descripción, robots, canónica y enlaces de idioma. Requiere una compilación local de la misma revisión y acceso a Internet.

## Seguimiento en Google

En [Indexación de páginas](https://search.google.com/search-console/index?resource_id=sc-domain%3Agndx.dev&hl=es), filtra primero por `sitemap-0.xml`. Anota la fecha de actualización y distingue las URL enviadas de las históricas y de otros subdominios.

- **404 en el sitemap**. Comprueba la URL publicada y usa la inspección en directo. Recupera la página si debe seguir publicada. Si se trasladó, enlaza a la nueva ruta y retira la anterior del sitemap.
- **404 fuera del sitemap**. Busca enlaces internos y un reemplazo real. Sin un destino equivalente, conserva el 404 y evita redirigir a la portada.
- **Rastreada o descubierta sin indexar**. Agrupa por idioma y plantilla. Revisa las consultas, la canónica elegida por Google, los enlaces entrantes, el contenido repetido y la utilidad de la página antes de cambiar la ruta.
- **Redirecciones y noindex intencionales**. Verifica que estén fuera del sitemap y que cada redirección termine en un destino válido.

Repite la comparación cuando Google vuelva a rastrear las páginas. El resultado de una prueba en directo describe el acceso actual. La indexación se comprueba por separado en Search Console.
