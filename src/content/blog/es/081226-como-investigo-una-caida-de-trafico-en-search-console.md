---
title: 'Mi blog perdió 45% de clics en Google: así empecé a investigar'
description: 'Un caso real de gndx.dev: cómo encontré la página que concentró la caída y qué reviso en Search Console antes de cambiar mi sitio.'
heroImage: '/blog/081226-como-investigo-una-caida-de-trafico-en-search-console/portada-es.webp'
pubDate: '2026-12-08T19:00:00.000Z'
authors: ['gndx']
categories: ['herramientas']
tags: ['seo', 'search console', 'blog']
---

Pasé de 252 clics desde Google en octubre a 139 en noviembre. Mi primera pregunta no fue «¿qué tengo que rediseñar?». Fue otra: **¿perdieron clics todas las páginas o unas pocas explican el golpe?**

Una sola guía me dio por dónde empezar: mi [tutorial de NVM en Ubuntu 20.04 en inglés](/en/blog/instalar-nvm-en-ubuntu-20-04/).

| Qué medí | Octubre | Noviembre | Diferencia |
| --- | ---: | ---: | ---: |
| Clics desde Google en gndx.dev | 252 | 139 | −113 |
| Clics en el tutorial de NVM en inglés | 76 | 27 | −49 |
| Clics en el resto del sitio | 176 | 112 | −64 |

Ese tutorial explica **43% de los clics perdidos**, no toda la caída. Y mientras el total bajaba, mi [guía de Reels con IA](/blog/141126-asi-hago-mis-reels-con-ia/) ganó cuatro clics. Que baje el sitio no significa que todas las páginas estén perdiendo terreno.

![Los clics de Google en gndx.dev cayeron un 45 %, de 252 a 139.](/blog/081226-como-investigo-una-caida-de-trafico-en-search-console/portada-es.webp)

## Paso 1 · Encuentra la página que más pesa

![De 113 clics perdidos, 49 corresponden a la guía de NVM en inglés y 64 al resto del sitio.](/blog/081226-como-investigo-una-caida-de-trafico-en-search-console/perdida-es.webp)

En Search Console abre **Rendimiento → Resultados de búsqueda**, elige el tipo de búsqueda **Web** y compara octubre con noviembre. En la pestaña **Páginas**, mira la diferencia en clics, no solo qué URLs reciben más tráfico.

Si prefieres una hoja de cálculo, exporta ambos periodos, combina las filas por URL y calcula `clics de noviembre − clics de octubre`. Ordena desde la mayor pérdida. Prioriza la página que explique una parte importante de la caída y contrástala con una que se haya mantenido.

## Paso 2 · Abre esa página y mira por qué búsquedas aparecía

![Revisa demanda, país y resultados de búsqueda según cambien impresiones, posición o CTR.](/blog/081226-como-investigo-una-caida-de-trafico-en-search-console/consultas-es.webp)

Filtra por la URL exacta y abre **Consultas**. Para las búsquedas que más clics perdieron, mira impresiones, posición media y CTR, que es el porcentaje de impresiones que terminan en clic.

- **Menos impresiones, posición parecida:** la página apareció menos. Puede haber bajado la demanda o cambiado la mezcla de búsquedas. No es prueba de que Google la haya degradado.
- **Peor posición en las mismas consultas:** hay una señal de pérdida de visibilidad. Compara por país o dispositivo si la mezcla cambió.
- **Posición e impresiones parecidas, menos CTR:** revisa cómo se ve el resultado y qué más aparece en la página de Google. No asumas que el título fue el culpable.

Luego mira la serie diaria agrupada por semanas completas. Si el cambio empezó antes de un despliegue, ese despliegue no explica el inicio. Si coincide, tienes una pista, no una causa demostrada. Y si sospechas un problema de indexación, usa **Inspección de URLs** para ver el estado actual y qué URL considera Google la principal.

## Qué corregí sin esperar más datos

![El ejemplo de la guía de NVM pasó de Node.js 14 a Node.js 24 LTS sin cambiar de URL.](/blog/081226-como-investigo-una-caida-de-trafico-en-search-console/version-es.webp)

La guía de NVM seguía usando Node.js 14 como ejemplo de LTS. Eso es fácil de comprobar y no necesito esperar más datos para corregirlo: actualicé los comandos y usé Node.js 24 LTS, sin cambiar la URL que la gente ya encuentra.

Lo que todavía no puedo decir es **por qué** perdió clics ni cuántos volverán con la actualización. Mi siguiente paso es contrastar las consultas y las semanas de ese tutorial antes de tocar más páginas. Si tienes una caída parecida, empezaría ahí: una URL, unas cuantas consultas y una hipótesis que puedas comprobar.

[Guía de Google para diagnosticar caídas de tráfico de búsqueda](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops)
