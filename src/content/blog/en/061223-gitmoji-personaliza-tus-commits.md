---
title: "Gitmoji for Git commits with examples and CLI setup"
description: "See what common Git emojis mean, install gitmoji-cli and use gitmoji -c to write a commit message from the terminal."
updatedDate: '2026-12-19'
pubDate: '2023-12-06T17:51:59.193Z'
heroImage: 'https://s3.amazonaws.com/gndx.dev/commits-con-estilo-gitmoji.png'
categories:
  - 'git'
authors:
  - 'gndx'
tags:
  - 'github'
  - 'git'
  - 'gitmoji'
---

Gitmoji is a convention for marking the purpose of a Git commit with an emoji. It helps you distinguish fixes from new features when scanning the commit history.

## Example commit messages

- 🐛 Fix tax calculation in the cart
- ✨ Add title search to the blog
- 📝 Document installation on Ubuntu

## How to use gitmoji-cli

You can paste the emoji directly into your Git message. To pick one from the terminal, install the CLI once.

```bash
npm install -g gitmoji-cli
```

In your repository, stage the files with `git add`, review the changes and open the interactive picker.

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
