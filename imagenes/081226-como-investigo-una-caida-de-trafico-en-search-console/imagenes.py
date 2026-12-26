import json
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parents[1] / ".claude/skills/blog-imagenes/plantilla"))
from marca import barras, cifra, columna, comparar, escribir, linea_tiempo, marco, pasos, portada, tarjetas, texto

IDIOMAS = json.loads((AQUI / "post.json").read_text())["idiomas"]
T = {lang: {"pie": "gndx.dev · @gndx", "alt": {}} for lang in IDIOMAS}


def traducir(key, es, en, pt):
    for lang, value in zip(("es", "en", "pt"), (es, en, pt)):
        if key.startswith("alt_"):
            T[lang]["alt"][key[4:]] = value
        else:
            T[lang][key] = value


traducir("cover", "La caída de **clics en Google**", "The drop in **Google clicks**", "A queda nos **cliques do Google**")
traducir("sub", "De 252 a 139 clics. ¿Qué página perdió más?", "From 252 to 139 clicks. Which page lost the most?", "De 252 para 139 cliques. Qual página perdeu mais?")
traducir("period", "octubre a noviembre", "October to November", "outubro a novembro")
traducir("alt_portada", "Los clics de Google en gndx.dev cayeron un 45 %, de 252 a 139.", "Google clicks to gndx.dev fell 45%, from 252 to 139.", "Os cliques do Google no gndx.dev caíram 45%, de 252 para 139.")
traducir("loss", "Una guía explica el **43 %** de la caída", "One guide explains **43%** of the drop", "Um guia explica **43%** da queda")
traducir("rest", "Resto del sitio", "Other pages", "Outras páginas")
traducir("clicks", "Clics perdidos", "Lost clicks", "Cliques perdidos")
traducir("alt_perdida", "De 113 clics perdidos, 49 corresponden a la guía de NVM en inglés y 64 al resto del sitio.", "The English NVM guide lost 49 clicks and the other pages lost 64, for a total of 113.", "Dos 113 cliques perdidos, 49 vieram do guia de NVM em inglês e 64 das outras páginas.")
traducir("query", "Consultas", "Queries", "Consultas")
traducir("signals", "Tres señales para **investigar**", "Three signals to **investigate**", "Três sinais para **investigar**")
traducir("checks",
    [("Menos impresiones", "Revisa la demanda."), ("Peor posición", "Compara países y dispositivos."), ("Menor CTR", "Mira los resultados de Google.")],
    [("Fewer impressions", "Check demand."), ("Lower position", "Compare countries and devices."), ("Lower CTR", "Inspect the search results.")],
    [("Menos impressões", "Confira a demanda."), ("Posição pior", "Compare países e dispositivos."), ("CTR menor", "Veja os resultados do Google.")])
traducir("alt_consultas", "Revisa demanda, país y resultados de búsqueda según cambien impresiones, posición o CTR.", "Check demand, country mix and search results as impressions, position or CTR change.", "Confira demanda, países e resultados conforme mudam impressões, posição ou CTR.")
traducir("update", "Actualizar la guía, **conservar la URL**", "Update the guide, **keep the URL**", "Atualizar o guia, **manter a URL**")
traducir("labels", ["Ejemplo anterior", "Ejemplo actualizado"], ["Old example", "Updated example"], ["Exemplo anterior", "Exemplo atualizado"])
traducir("alt_version", "El ejemplo de la guía de NVM pasó de Node.js 14 a Node.js 24 LTS sin cambiar de URL.", "The NVM example moved from Node.js 14 to Node.js 24 LTS at the same URL.", "O exemplo do guia de NVM passou do Node.js 14 para o 24 LTS na mesma URL.")

IMAGENES = [
    ("portada", lambda t: portada(t, "Google Search Console", t["cover"], t["sub"], lado=cifra("−45%", t["period"]))),
    ("perdida", lambda t: marco(t, t["clicks"], t["loss"], barras([("NVM · EN", 49, "−49"), (t["rest"], 64, "−64")], destacar=0))),
    ("consultas", lambda t: marco(t, t["query"], t["signals"], tarjetas(t["checks"]))),
    ("version", lambda t: marco(t, "NVM · Ubuntu", t["update"], comparar((t["labels"][0], ["Node.js 14"]), (t["labels"][1], ["Node.js 24 LTS"])))),
]

if __name__ == "__main__":
    escribir(AQUI, IMAGENES, T, IDIOMAS)
