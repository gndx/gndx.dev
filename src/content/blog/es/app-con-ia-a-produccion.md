---
title: "Creé una app con IA, ¿cómo sé si está lista para producción?"
description: "Prueba tu app con dos cuentas y datos ficticios. Revisa permisos, envíos duplicados y recuperación antes de invitar a tus primeros usuarios."
heroImage: '/blog/app-con-ia-a-produccion/portada-es.webp'
pubDate: '2026-12-25T17:00:00Z'
categories: ['desarrollo de software', 'inteligencia artificial']
tags: ['vibecoding', 'desarrollo web']
---

Ya tienes el enlace de tu app. Abres la demo, creas una cuenta y todo funciona. Ahora abre otro navegador y crea una segunda cuenta.

Esa es la primera prueba que haría antes de compartir el enlace con mis clientes.

En el [ejemplo de vibecoding](/blog/que-es-vibecodear-y-por-que-esta-tan-de-moda/) dividimos la cuenta de una cena. Imagina que le agregas una opción para guardar los gastos de cada grupo. ¿Quién puede ver lo que guardaste?

![Cuatro pruebas para publicar una aplicación creada con IA.](/blog/app-con-ia-a-produccion/portada-es.webp)

## 1. Prueba con dos personas

![Luis solo ve la cena privada de Ana mientras tenga una invitación vigente.](/blog/app-con-ia-a-produccion/permisos-es.webp)

En una versión de pruebas de tu aplicación, usa dos cuentas propias y datos inventados. Llama a una Ana y a la otra Luis.

- Ana crea una cena llamada «Viernes» y guarda un gasto de $90.000 COP.
- Luis entra desde otro navegador. Su lista debe estar vacía.
- Ana comparte el enlace normal de la cena sin invitar a Luis. Si el grupo es privado, Luis debe seguir sin ver los gastos.
- Ana invita a Luis y después le retira el acceso. Luis actualiza la página. Los datos deben dejar de estar disponibles.

Si falla alguno de estos pasos, detén la publicación. Revisa los permisos en el servidor y en la base de datos. Ocultar un botón solo cambia lo que ves en pantalla.

## 2. Guarda el mismo gasto dos veces

![Reintentar el mismo gasto debe conservar $90.000, sin duplicarlo a $180.000.](/blog/app-con-ia-a-produccion/reintento-es.webp)

En el celular, toca dos veces «Guardar». Luego vuelve a intentarlo como si se hubiera cortado la conexión antes de recibir la confirmación.

¿Cuánto aparece en la cena? Si son $180.000, acabas de encontrar un problema que tus usuarios van a notar. Pide que cada operación tenga un identificador y que el servidor reconozca los reintentos. Comprueba también que puedas registrar dos gastos legítimos del mismo valor.

Prueba también el formato de moneda. Si la app se va a usar en Colombia, escribe `90.000` y comprueba que el resumen muestre noventa mil pesos. Divide la cuenta entre siete personas. Si cobras en pesos enteros, seis pueden pagar $12.857 y una $12.858. Verifica que el total siga siendo $90.000 y que el grupo sepa a quién le tocó el peso extra.

## 3. Averigua qué pasa cuando la IA falla

![La app permite corregir un recibo borroso o escribir el total si la IA no responde.](/blog/app-con-ia-a-produccion/manual-es.webp)

Si tu app lee fotos de recibos, prueba con una imagen borrosa. ¿Te deja corregir el total antes de guardarlo? ¿Puedes escribirlo a mano si se agota el presupuesto del servicio?

Para esta demo dejaría la lectura automática como una ayuda opcional. Dividir la cena debería seguir funcionando aunque el proveedor tarde en responder.

## 4. Ensaya cómo volver atrás

![Restaura la copia en otro entorno y prueba los datos y permisos con la versión anterior.](/blog/app-con-ia-a-produccion/retorno-es.webp)

Haz una copia de los datos de prueba y restáurala en un entorno separado. Abre la cena y comprueba el total y los permisos de Ana y Luis. Después prueba volver a la versión anterior de la app y verifica que siga leyendo esos datos.

Anota los pasos y cuánto tardaste. Si mañana publicas un cambio que rompe el historial, vas a agradecer tener esa guía.

## ¿Cuándo invitar a las primeras personas?

Empieza con un grupo pequeño cuando hayas verificado los permisos, los totales y la recuperación. Deja un canal para reportar errores y revisa el costo por recibo procesado antes de abrir el registro.

Si todavía estás decidiendo qué incluir, te comparto [cómo cotizar un MVP en Colombia](/blog/como-cotizar-un-mvp/). Si ya tienes una demo y quieres que revise el código contigo, [conoce el servicio de revisión de prototipos de GNDX Studio](/servicios/).
