---
title: 'Meu blog perdeu 45% dos cliques no Google: por onde comecei'
description: 'Um caso real do gndx.dev: como encontrar a página que mais perdeu cliques e o que conferir no Search Console antes de mudar o site.'
heroImage: '/blog/081226-como-investigo-una-caida-de-trafico-en-search-console/portada-pt.webp'
pubDate: '2026-12-08T19:00:00.000Z'
authors: ['gndx']
categories: ['ferramentas']
tags: ['seo', 'search console', 'blog']
---

Passei de 252 cliques vindos do Google em outubro para 139 em novembro. Minha primeira pergunta não foi “o que preciso redesenhar?”. Foi outra: **todas as páginas perderam cliques ou poucas páginas explicam boa parte da queda?**

Um guia me deu por onde começar: meu [tutorial em inglês sobre como instalar o NVM no Ubuntu 20.04](/en/blog/instalar-nvm-en-ubuntu-20-04/).

| O que medi | Outubro | Novembro | Diferença |
| --- | ---: | ---: | ---: |
| Cliques vindos do Google no gndx.dev | 252 | 139 | −113 |
| Cliques no tutorial em inglês sobre NVM | 76 | 27 | −49 |
| Cliques nas outras páginas do site | 176 | 112 | −64 |

O tutorial responde por **43% dos cliques perdidos**, não pela queda inteira. Enquanto isso, meu [guia sobre como criar Reels com IA](/blog/141126-asi-hago-mis-reels-con-ia/) ganhou quatro cliques. Uma queda no total não significa que todas as páginas perderam espaço.

![Os cliques do Google no gndx.dev caíram 45%, de 252 para 139.](/blog/081226-como-investigo-una-caida-de-trafico-en-search-console/portada-pt.webp)

## Passo 1 · Encontre a página que mais pesou

![Dos 113 cliques perdidos, 49 vieram do guia de NVM em inglês e 64 das outras páginas.](/blog/081226-como-investigo-una-caida-de-trafico-en-search-console/perdida-pt.webp)

No Search Console, abra **Desempenho → Resultados da pesquisa**, escolha **Web** como tipo de pesquisa e compare outubro com novembro. Na aba **Páginas**, veja a diferença de cliques, não apenas quais URLs receberam mais tráfego.

Se preferir uma planilha, exporte os dois períodos, combine as linhas pela URL e calcule os cliques de novembro menos os de outubro. Ordene a partir da maior queda. Comece pela página que explica uma parte relevante da perda e compare com outra que se manteve estável.

## Passo 2 · Veja em quais buscas a página aparecia

![Confira demanda, países e resultados conforme mudam impressões, posição ou CTR.](/blog/081226-como-investigo-una-caida-de-trafico-en-search-console/consultas-pt.webp)

Filtre pela URL exata e abra **Consultas**. Nas buscas que mais perderam cliques, observe as impressões, a posição média e a taxa de cliques (CTR), que é o percentual de impressões que viraram cliques.

- **Menos impressões com posição parecida:** a página apareceu menos. O volume ou a combinação das buscas pode ter mudado. Isso não prova que a página caiu no ranking.
- **Posição pior nas mesmas consultas:** é um sinal de perda de visibilidade. Compare por país ou dispositivo se o perfil das buscas mudou.
- **Posição e impressões parecidas, CTR menor:** confira como o resultado aparece e o que mais o Google mostra naquela busca. Não presuma que o título foi o culpado.

Depois, agrupe os dados diários em semanas completas. Se a queda começou antes de uma publicação, ela não explica o início. Se as datas coincidem, você tem uma pista, não uma prova. Se suspeitar de um problema de indexação, use a **Inspeção de URL** para conferir o estado atual e qual URL o Google considera a principal.

## O que corrigi sem esperar por mais dados

![O exemplo do guia de NVM passou do Node.js 14 para o 24 LTS na mesma URL.](/blog/081226-como-investigo-una-caida-de-trafico-en-search-console/version-pt.webp)

O guia ainda usava o Node.js 14 como exemplo de LTS. Isso era fácil de verificar sem esperar por mais dados: atualizei os comandos e passei a usar o Node.js 24 LTS, sem mudar a URL que as pessoas já encontram.

Ainda não dá para dizer **por que** a página perdeu cliques ou quantos a atualização pode recuperar. Meu próximo passo é comparar as consultas e as semanas desse tutorial antes de mexer em outras páginas. Se você está investigando uma queda parecida, comece por aí: uma URL, algumas consultas e uma hipótese que dê para testar.

[Guia do Google para investigar quedas no tráfego de pesquisa](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops)
