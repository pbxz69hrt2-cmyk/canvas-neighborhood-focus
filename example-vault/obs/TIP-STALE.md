---
tags:
  - sev/P1
  - src/demo
  - area/ux
  - urgente
  - no-critico
obs_id: TIP-STALE
sev: P1
urgente: true
critico: false
quadrant: urgente_no_critico
area: UX
source: EXAMPLE_VAULT
EstadoRevision: pendiente
EstadoIcon: ⏳
canvas:
  - "[[Easy-Review.canvas]]"
---

# TIP-STALE · P1 — F1 tooltips describe an older product

> EstadoIcon: ⏳ `pendiente`
> Cuadrante: **urgente · no crítico**

> [!info] Navegación
> - Nodo: [[Easy-Review#TIP-STALE]]
> - Índice: [[OBSERVACIONES]]
> - Home: [[Home]]

## En claro

Help text sells fewer features than the binary has, so discovery fails.

## Evidencia (técnica)

Tooltip catalog last regenerated before ImportHub and /pagar landed.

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
