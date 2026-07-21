---
tags:
  - sev/P0
  - src/demo
  - area/persistencia
  - urgente
  - critico
obs_id: SAVE-RACE
sev: P0
urgente: true
critico: true
quadrant: urgente_critico
area: Persistencia
source: EXAMPLE_VAULT
EstadoRevision: pendiente
EstadoIcon: ⏳
canvas:
  - "[[Easy-Review.canvas]]"
---

# SAVE-RACE · P0 — Autosave can overwrite a newer session

> EstadoIcon: ⏳ `pendiente`
> Cuadrante: **urgente · crítico**

> [!info] Navegación
> - Nodo: [[Easy-Review#SAVE-RACE]]
> - Índice: [[OBSERVACIONES]]
> - Home: [[Home]]

## En claro

Two save timers race. The older write can win and resurrect deleted turns.

## Evidencia (técnica)

SessionStore.flush() has no generation token; cancel + rewrite is unordered.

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
