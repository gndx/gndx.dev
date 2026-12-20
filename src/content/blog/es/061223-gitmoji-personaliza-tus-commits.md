---
title: "Gitmoji en Git y ejemplos de commits con emojis"
description: "Aprende qué significa cada emoji en un commit y cómo instalar gitmoji-cli para elegirlo desde la terminal con gitmoji -c."
updatedDate: '2026-12-19'
pubDate: "2023-12-06T17:51:59.193Z"
heroImage: "https://s3.amazonaws.com/gndx.dev/commits-con-estilo-gitmoji.png"
categories: ["git"]
authors: ["gndx"]
tags: ["github", "git", "gitmoji"]
---

Gitmoji es una convención para mostrar la intención de un commit con un emoji. En un historial de Git, puedes distinguir una corrección de una función nueva antes de leer el mensaje completo.

## Ejemplos de mensajes de commit

- 🐛 Corrige el cálculo de impuestos en el carrito
- ✨ Agrega búsqueda por título al blog
- 📝 Documenta la instalación en Ubuntu

## Cómo usar gitmoji-cli

Puedes pegar el emoji directamente en tu mensaje de Git. Si prefieres elegirlo desde la terminal, instala la herramienta una vez.

```bash
npm install -g gitmoji-cli
```

Dentro de tu repositorio, prepara los cambios con `git add`, revisa lo que vas a incluir y abre el selector interactivo.

```bash
git diff --cached
gitmoji -c
```

[Gitmoji](https://gitmoji.dev/) · [gitmoji-cli](https://github.com/carloscuesta/gitmoji-cli)

<div class="video-wrapper">
	<iframe loading="lazy"
		src="https://www.youtube.com/embed/P-M7ZGa22sI"
		title="Gitmoji CLI"
		frameborder="0"
		allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
		allowfullscreen
	></iframe>
</div>
