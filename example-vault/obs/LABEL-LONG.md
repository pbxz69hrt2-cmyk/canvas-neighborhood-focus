---
tags:
  - sev/P2
  - src/demo
  - area/ux
  - no-urgente
  - no-critico
obs_id: LABEL-LONG
sev: P2
urgente: false
critico: false
quadrant: no_urgente_no_critico
area: UX
source: EXAMPLE_VAULT
EstadoRevision: pendiente
EstadoIcon: ⏳
canvas:
  - "[[Easy-Review.canvas]]"
---

# LABEL-LONG · P2 — Edge labels truncate at small zoom

> EstadoIcon: ⏳ `pendiente`
> Cuadrante: **no urgente · no crítico**

> [!info] Navegación
> - Nodo: [[Easy-Review#LABEL-LONG]]
> - Índice: [[OBSERVACIONES]]
> - Home: [[Home]]

## En claro

Relationship labels become unreadable when zoomed out for overview.

## Evidencia (técnica)

Canvas path-label font does not clamp; neighborhood focus helps locally.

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
