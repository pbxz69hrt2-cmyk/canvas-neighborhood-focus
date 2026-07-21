---
tags:
  - sev/P1
  - src/demo
  - area/arquitectura
  - no-urgente
  - critico
obs_id: PORT-GAP
sev: P1
urgente: false
critico: true
quadrant: no_urgente_critico
area: Arquitectura
source: EXAMPLE_VAULT
EstadoRevision: pendiente
EstadoIcon: ⏳
canvas:
  - "[[Easy-Review.canvas]]"
---

# PORT-GAP · P1 — UIPort has zero adapters

> EstadoIcon: ⏳ `pendiente`
> Cuadrante: **no urgente · crítico**

> [!info] Navegación
> - Nodo: [[Easy-Review#PORT-GAP]]
> - Índice: [[OBSERVACIONES]]
> - Home: [[Home]]

## En claro

Architecture docs claim hexagonal UIPort; nothing implements it.

## Evidencia (técnica)

grep UIPort shows Protocol only; LiveApp talks to Textual widgets.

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
