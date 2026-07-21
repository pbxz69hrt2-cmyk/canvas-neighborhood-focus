---
tags:
  - sev/P1
  - src/demo
  - area/ux
  - urgente
  - no-critico
obs_id: UI-GHOST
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

# UI-GHOST · P1 — Mode chip vanishes after toggle

> EstadoIcon: ⏳ `pendiente`
> Cuadrante: **urgente · no crítico**

> [!info] Navegación
> - Nodo: [[Easy-Review#UI-GHOST]]
> - Índice: [[OBSERVACIONES]]
> - Home: [[Home]]

## En claro

After pressing L the status chip disappears, so the user cannot verify mode.

## Evidencia (técnica)

StatusBar hides PrivacyChip when local; no replacement affordance.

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
