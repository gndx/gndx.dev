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


traducir("title", "¿Cuánto cuesta crear **una app**?", "How to get an **MVP quote**", "Como pedir um **orçamento de MVP**")
traducir("sub", "Una app de reservas y dos propuestas en pesos colombianos.", "A booking app and two ways to budget for it.", "Um app de reservas e duas propostas para comparar.")
traducir("unit", "preguntas clave", "key questions", "perguntas essenciais")
traducir("alt_portada", "Cinco preguntas para cotizar una app de reservas en Colombia.", "Five questions to scope a booking app and compare quotes.", "Cinco perguntas para orçar um app de reservas.")
traducir("goal", "¿Qué quieres **validar**?", "What are you **testing**?", "O que você quer **validar**?")
traducir("experiments",
    [("Demasiados mensajes", "Prueba un formulario de reservas."), ("Clientes que no llegan", "Prueba un anticipo.")],
    [("Too many messages", "Try a booking form."), ("Too many no-shows", "Test a deposit.")],
    [("Muitas mensagens", "Teste um formulário de reservas."), ("Muitas faltas", "Teste um sinal.")])
traducir("alt_objetivo", "Prueba un formulario si recibes demasiados mensajes o un anticipo si los clientes no asisten.", "Test a form to cut messages or a deposit to reduce no-shows.", "Teste um formulário para reduzir mensagens ou um sinal para evitar faltas.")
traducir("demo", "Una reserva de **principio a fin**", "One booking from **start to finish**", "Uma reserva do **início ao fim**")
traducir("flow", ["Elegir fecha", "Doble clic", "Una solicitud", "Confirmar", "Cerrar cupos"], ["Pick a date", "Double tap", "One request", "Confirm", "Close booking"], ["Escolher data", "Toque duplo", "Um pedido", "Confirmar", "Fechar vagas"])
traducir("alt_reserva", "El doble clic genera una sola solicitud. Al confirmar el último cupo, se cierran las reservas.", "A double tap creates one request. Booking closes when the last seat is confirmed.", "Dois toques geram um pedido. As reservas se encerram quando a última vaga é confirmada.")
traducir("brief", "Antes de pedir **una propuesta**", "Before requesting **a quote**", "Antes de pedir **uma proposta**")
traducir("questions", ["Quién lo usa", "Cómo trabaja hoy", "Qué vas a probar", "Qué puede esperar", "Plazo y presupuesto"], ["Users", "Current workflow", "Test scenario", "What can wait", "Deadline and budget"], ["Quem usa", "Como trabalha hoje", "O que testar", "O que pode esperar", "Prazo e orçamento"])
traducir("alt_alcance", "Define usuarios, proceso actual, prueba, exclusiones, plazo y presupuesto.", "Specify users, workflow, test case, exclusions, timing and budget.", "Defina usuários, processo, teste, exclusões, prazo e orçamento.")
traducir("cost", "Costo del **primer año**", "The **first year** of running the app", "Custo do **primeiro ano**")
traducir("money", "Ejemplo · COP", "Example · USD", "Exemplo · USD")
traducir("totals", [("A",15200,"$15.200.000"),("B",12320,"$12.320.000")], [("A",3800,"$3,800"),("B",3080,"$3,080")], [("A",3800,"US$ 3.800"),("B",3080,"US$ 3.080")])
traducir("formula", "Desarrollo + **12** mensualidades", "Development + **12** monthly payments", "Desenvolvimento + **12** mensalidades")
traducir("alt_costos", "Ejemplo en COP a doce meses. A suma $15.200.000 y B suma $12.320.000.", "Example annual totals in USD. A costs $3,800 and B costs $3,080.", "Exemplo anual em dólares. A custa US$ 3.800 e B custa US$ 3.080.")

IMAGENES = [
    ("portada", lambda t: portada(t, "GNDX Studio · MVP", t["title"], t["sub"], lado=cifra("5", t["unit"]))),
    ("objetivo", lambda t: marco(t, "MVP", t["goal"], tarjetas(t["experiments"], cols=2))),
    ("reserva", lambda t: marco(t, "Demo", t["demo"], linea_tiempo([(f"0{i}", s) for i,s in enumerate(t["flow"],1)]))),
    ("alcance", lambda t: marco(t, "MVP", t["brief"], pasos([(s,"") for s in t["questions"]]))),
    ("costos", lambda t: marco(t, t["money"], t["cost"], columna(barras(t["totals"], destacar=1), texto(t["formula"], 36), gap=56))),
]

if __name__ == "__main__":
    escribir(AQUI, IMAGENES, T, IDIOMAS)
