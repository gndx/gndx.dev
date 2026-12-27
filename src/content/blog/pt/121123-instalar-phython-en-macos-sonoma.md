---
title: 'Como instalar Python no macOS Sonoma com pyenv e Homebrew'
description: 'Aprenda como instalar Python com Pyenv usando Brew no macOS Sonoma. Siga estas etapas para turbinar seu fluxo de trabalho de desenvolvimento.'
pubDate: '2023-11-12T22:43:17.223Z'
heroImage: 'https://s3.amazonaws.com/gndx.dev/instalar-python-macos-sonoma.png'
categories:
  - 'python'
authors:
  - 'gndx'
tags:
  - 'python'
  - 'pyenv'
  - 'homebrew'
---

## Pronto para impulsionar seu ambiente de desenvolvimento no macOS Sonoma?

Se você é apaixonado pelo desenvolvimento em Python, otimizar seu ambiente é fundamental. Aprenda como instalar Python com Pyenv usando Brew no macOS Sonoma. Siga estas etapas para turbinar seu fluxo de trabalho de desenvolvimento.

### Por que Pyenv e Brew?

Pyenv permite gerenciar versões do Python com eficiência, enquanto o Brew simplifica a instalação de ferramentas no macOS. Juntos, eles oferecem uma combinação poderosa para ter controle total sobre seu ambiente de desenvolvimento.

### Etapa 1. Instalar o Homebrew

Homebrew é um gerenciador de pacotes para macOS que simplifica a instalação e gerenciamento de ferramentas e software. Descubra por que esta ferramenta é essencial para otimizar sua experiência de desenvolvimento no macOS.

Antes de começar, certifique-se de ter o Brew instalado. Caso ainda não o tenha, execute o seguinte comando em seu terminal:

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

### Etapa 2: Instalando o Pyenv

Com o Brew instalado, instale o Pyenv com um comando simples:

```bash
brew install pyenv
```

Adicione estas linhas ao arquivo `~/.zshrc` para Zsh ou `~/.bashrc` para Bash.

```bash
export PYENV_ROOT="$HOME/.pyenv"
[[ -d "$PYENV_ROOT/bin" ]] && export PATH="$PYENV_ROOT/bin:$PATH"
eval "$(pyenv init -)"
```

Abra um novo terminal e execute `pyenv --version` para conferir a configuração.

### Etapa 3: Instalando Python com Pyenv

Agora que o Pyenv está configurado, instale a versão do Python necessária. Por exemplo, para Python 3.12:

```bash
pyenv install 3.12
```

Defina esta versão como padrão:

```bash
pyenv global 3.12
```

### Etapa 4: verificação

Certifique-se de que a instalação foi bem-sucedida:

```bash
python --version
```

Você deverá ver a versão que acabou de instalar. Preparar! Agora você tem um ambiente Python gerenciado com Pyenv e Brew em seu macOS Sonoma.
