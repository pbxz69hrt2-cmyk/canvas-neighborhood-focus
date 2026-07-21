---
tags:
  - sev/P0
  - src/demo
  - area/privacidad
  - urgente
  - critico
obs_id: MODE-LIE
sev: P0
urgente: true
critico: true
quadrant: urgente_critico
area: Privacidad
source: EXAMPLE_VAULT
EstadoRevision: pendiente
EstadoIcon: ⏳
canvas:
  - "[[Easy-Review.canvas]]"
---

# MODE-LIE · P0 — Onboarding promises Local Max; binary does not

> EstadoIcon: ⏳ `pendiente`
> Cuadrante: **urgente · crítico**

> [!info] Navegación
> - Nodo: [[Easy-Review#MODE-LIE]]
> - Índice: [[OBSERVACIONES]]
> - Home: [[Home]]

## En claro

Welcome text teaches a privacy contract the runtime does not enforce.

## Evidencia (técnica)

Welcome copy says L blocks all egress; resolve_mode still allows hybrid paths.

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
