---
tags:
  - sev/P2
  - src/demo
  - area/ux
  - no-urgente
  - no-critico
obs_id: COLOR-NIT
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

# COLOR-NIT · P2 — Picker shows costs users asked to hide

> EstadoIcon: ⏳ `pendiente`
> Cuadrante: **no urgente · no crítico**

> [!info] Navegación
> - Nodo: [[Easy-Review#COLOR-NIT]]
> - Índice: [[OBSERVACIONES]]
> - Home: [[Home]]

## En claro

Model picker still flashes CLP hints contrary to closed UX decision.

## Evidencia (técnica)

ModelPicker.render_cost leftover behind feature flag default-on in tests.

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
