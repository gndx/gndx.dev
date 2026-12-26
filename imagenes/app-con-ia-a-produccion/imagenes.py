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


traducir("title", "¿Tu app con IA está **lista para producción**?", "Is your AI app **ready to launch**?", "Seu app com IA está **pronto para produção**?")
traducir("sub", "Pon a prueba una app para dividir la cuenta de la cena.", "Put a dinner bill splitter to the test.", "Teste um app para dividir a conta do jantar.")
traducir("unit", "pruebas antes de salir", "prelaunch checks", "testes antes de lançar")
traducir("alt_portada", "Cuatro pruebas para publicar una aplicación creada con IA.", "Four checks before launching an AI-built app.", "Quatro testes antes de publicar um app criado com IA.")
traducir("access", "¿Quién puede **ver la cena**?", "Who can **see the dinner**?", "Quem pode **ver o jantar**?")
traducir("states", ["Sin invitación", "Invitado", "Acceso revocado", "Privada", "Visible"], ["No invitation", "Invited", "Access revoked", "Hidden", "Visible"], ["Sem convite", "Convidado", "Acesso removido", "Privado", "Visível"])
traducir("alt_permisos", "Luis solo ve la cena privada de Ana mientras tenga una invitación vigente.", "Luis can only see Ana’s private dinner while he has access.", "Luis só vê o jantar privado de Ana enquanto tiver acesso.")
traducir("save", "Dos toques, **un gasto**", "Two taps, **one expense**", "Dois toques, **uma despesa**")
traducir("bill", ["Duplicado","Reintento válido","$180.000","$90.000"], ["Duplicate","Safe retry","$180","$90"], ["Duplicado","Nova tentativa","R$ 180","R$ 90"])
traducir("alt_reintento", "Reintentar el mismo gasto debe conservar $90.000, sin duplicarlo a $180.000.", "Retrying a $90 expense should leave the total at $90 instead of $180.", "Repetir a operação deve manter o total em R$ 90 em vez de R$ 180.")
traducir("ai", "Si falla la IA, **sigue la cena**", "When AI fails, **dinner goes on**", "Se a IA falhar, **o jantar continua**")
traducir("fallback", [("Foto borrosa","Corregir el total"), ("Sin créditos","Ingresar el monto a mano")], [("Blurry photo","Correct the total"),("No credits","Enter the amount manually")], [("Foto desfocada","Corrigir o total"),("Sem créditos","Digitar o valor")])
traducir("alt_manual", "La app permite corregir un recibo borroso o escribir el total si la IA no responde.", "Correct a blurry receipt or type the amount when AI is unavailable.", "Corrija um recibo desfocado ou digite o total quando a IA falhar.")
traducir("restore", "Ensaya **cómo volver atrás**", "Rehearse **a rollback**", "Teste a **recuperação**")
traducir("steps", ["Copiar datos","Restaurar aparte","Verificar permisos y total","Probar la versión anterior"], ["Back up","Restore separately","Verify access and totals","Try the previous release"], ["Fazer backup","Restaurar à parte","Conferir acessos e total","Testar versão anterior"])
traducir("alt_retorno", "Restaura la copia en otro entorno y prueba los datos y permisos con la versión anterior.", "Restore separately and check totals and permissions with the previous release.", "Restaure em outro ambiente e valide o total e os acessos na versão anterior.")


def acceso(t):
    a,b,c,no,yes = t["states"]
    return tarjetas([(a,no),(b,"**"+yes+"**"),(c,no)])


def gasto(t):
    error,ok,double,single = t["bill"]
    return comparar((error,[double]), (ok,[single]))


IMAGENES = [
    ("portada", lambda t: portada(t, "GNDX Studio · QA", t["title"], t["sub"], lado=cifra("4", t["unit"]))),
    ("permisos", lambda t: marco(t, "01 · Ana + Luis", t["access"], acceso(t))),
    ("reintento", lambda t: marco(t, "02 · QA", t["save"], gasto(t))),
    ("manual", lambda t: marco(t, "03 · QA", t["ai"], tarjetas(t["fallback"],cols=2))),
    ("retorno", lambda t: marco(t, "04 · QA", t["restore"], linea_tiempo([(f"0{i}",s) for i,s in enumerate(t["steps"],1)]))),
]

if __name__ == "__main__":
    escribir(AQUI, IMAGENES, T, IDIOMAS)
