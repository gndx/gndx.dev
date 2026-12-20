---
title: "Gitmoji no Git com exemplos de commits e emojis"
description: "Veja exemplos de emojis em commits, instale o gitmoji-cli e use gitmoji -c para criar uma mensagem pelo terminal."
updatedDate: '2026-12-19'
pubDate: '2023-12-06T17:51:59.193Z'
heroImage: 'https://s3.amazonaws.com/gndx.dev/commits-con-estilo-gitmoji.png'
categories:
  - 'git'
authors:
  - 'gndx'
tags:
  - 'GitHub'
  - 'git'
  - 'gitmoji'
---

Gitmoji é uma convenção para indicar o objetivo de um commit do Git com um emoji. Assim fica mais fácil identificar correções e novos recursos no histórico.

## Exemplos de mensagens de commit

- 🐛 Corrige o cálculo de impostos no carrinho
- ✨ Adiciona busca por título ao blog
- 📝 Documenta a instalação no Ubuntu

## Como usar gitmoji-cli

Você pode colar o emoji diretamente na mensagem do Git. Para escolher pelo terminal, instale a ferramenta uma vez.

```bash
npm install -g gitmoji-cli
```

No repositório, prepare as alterações com `git add`, revise as mudanças e abra o seletor interativo.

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
