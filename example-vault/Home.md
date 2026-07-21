---
tags:
  - home
  - setup
---

# Home — Canvas Neighborhood Focus (example vault)

Bóveda **mínima** para probar el plugin con el mismo patrón que un *easy-review*:
matriz 2×2, fichas `obs/`, canvas con edges etiquetados y (opcional) Meta Bind.

## Setup mínimo (obligatorio)

1. **Obsidian 1.5+** (Canvas core activado).
2. Abre **esta carpeta** como vault: `example-vault/` (File → Open folder as vault).
3. Instala el plugin en modo beta con **BRAT**:
   - Community plugins → instala **BRAT**
   - Comando: `BRAT: Add a beta plugin for testing`
   - URL: `https://github.com/pbxz69hrt2-cmyk/canvas-neighborhood-focus`
   - Activa **Canvas Neighborhood Focus**
4. Abre [[easy-review/Easy-Review.canvas|Easy-Review.canvas]].
5. Comando: `Toggle neighborhood focus` → selecciona una tarjeta de texto.
6. Debe verse blur fuera del vecindario e **labels invertidos** en los edges del nodo.

Sin BRAT (manual): copia `main.js` + `manifest.json` + `styles.css` del
[release](https://github.com/pbxz69hrt2-cmyk/canvas-neighborhood-focus/releases)
a `.obsidian/plugins/canvas-neighborhood-focus/` y recarga Obsidian.

## Setup recomendado (como easy-review completo)

| Plugin | Para qué |
|--------|----------|
| **Canvas Neighborhood Focus** | Blur de vecindario + labels vivos *(este plugin)* |
| **Meta Bind** | Dropdown `EstadoRevision` en cada `obs/*.md` |
| **Advanced Canvas** | Deep-link `[[Easy-Review#ID]]` al nodo |

Opcional: **Canvas Filter** (filtrar por tags).  
Evita activar **Canvas Connect** *dynamic anchors* si quieres conservar anclas laterales en la misma columna.

## Tour de 60 segundos

1. [[OBSERVACIONES]] — índice 2×2 con deep-links.
2. [[Easy-Review.canvas]] — 8 hallazgos demo (2 por cuadrante) + fichas al lado.
3. Selecciona **MODE-LIE** → vecinos y labels (`causa/efecto`, `mismo síntoma`, …) quedan nítidos; el resto se atenúa.
4. Abre una ficha, p. ej. [[obs/MODE-LIE]], cambia el dropdown Meta Bind (si lo instalaste).
5. (Opcional) `python3 easy-review/sync_estado_canvas.py` desde la raíz de esta bóveda para refrescar íconos del canvas.

## Mapa de archivos

```text
example-vault/
  Home.md                 ← estás aquí
  easy-review/
    Easy-Review.canvas    ← grafo 2×2
    Easy-Review.md        ← nota puente
    OBSERVACIONES.md      ← índice
    obs/*.md                  ← fichas + Meta Bind
    sync_estado_canvas.py ← íconos según EstadoRevision
```

## Notas

- Los hallazgos son **ficticios** (SampleApp); sirven para demostrar el flujo, no son un audit real.
- El canvas del plugin en producción puede ser mucho más grande; aquí cabe en una vista sin scroll infinito.
- Para imprimir/PDF: Advanced Canvas → *Wrap in slide* (carta) → export image, o exporta el markdown.

← Empieza por el canvas: [[Easy-Review.canvas]]
