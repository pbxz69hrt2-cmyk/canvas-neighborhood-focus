---
tags:
  - sev/P1
  - src/demo
  - area/docs
  - no-urgente
  - critico
obs_id: DOC-DRIFT
sev: P1
urgente: false
critico: true
quadrant: no_urgente_critico
area: Docs
source: EXAMPLE_VAULT
EstadoRevision: pendiente
EstadoIcon: ⏳
canvas:
  - "[[Easy-Review.canvas]]"
---

# DOC-DRIFT · P1 — README paths do not match the package

> EstadoIcon: ⏳ `pendiente`
> Cuadrante: **no urgente · crítico**

> [!info] Navegación
> - Nodo: [[Easy-Review#DOC-DRIFT]]
> - Índice: [[OBSERVACIONES]]
> - Home: [[Home]]

## En claro

Ops docs point to removed entrypoints; first-run friction is high.

## Evidencia (técnica)

README still cites groktui.py; package entry is src/groktui/__main__.py.

## Relaciones

Ver edges en [[Easy-Review]].

## Comentario

_(Escribe aquí tu comentario / veredicto.)_

## Estado de revisión

Usa **Live Preview**. El dropdown escribe `EstadoRevision` (Meta Bind).

```meta-bind
INPUT[inlineSelect(
  option(pendiente, ⏳ pendiente),
  option(acepto, ✅ acepto),
  option(rechazo, ❌ rechazo),
  option(matizo, 🩹 matizo),
  option(pospongo, ⏸️ pospongo)
):EstadoRevision]
```

Vista: `VIEW[{EstadoRevision}][text]`
