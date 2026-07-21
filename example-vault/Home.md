---
tags:
  - home
  - setup
---

# Home — Example vault (easy-review + Neighborhood Focus)

Esta bóveda demuestra el flujo para **revisar resultados de análisis adversariales**:
hallazgos en una **matriz 2×2 critical–urgent** (Eisenhower) para **priorizar tareas**,
fichas `obs/`, canvas con relaciones etiquetadas, veredicto por ítem y focus de vecindario.

| | **Crítico** | **No crítico** |
|---|-------------|----------------|
| **Urgente** | Hacer ahora | Planear / dogfood pronto |
| **No urgente** | Programar fondo | Descartar o diferir |

Los ejes son **urgencia** × **criticidad** (impacto / integridad), no solo “importante” genérico.

El plugin de este repo (**Canvas Neighborhood Focus**) es solo una pieza. El ejemplo
**no funciona bien** si faltan los cores y companions de abajo.

---

## 1. Plugins core de Obsidian (obligatorios para el ejemplo)

Actívalos en **Ajustes → Plugins principales**:

| Core | Para qué en este flujo |
|------|-------------------------|
| **Canvas** | Abrir `Easy-Review.canvas` (grafo en matriz critical–urgent) |
| **Properties** | Frontmatter (`EstadoRevision`, tags, `sev`, …) |
| **Page preview** | Hover sobre `[[wikilinks]]` / deep-links al nodo |

Además (no es un “plugin”, es modo de editor):

| Ajuste | Dónde | Para qué |
|--------|-------|----------|
| **Live Preview** | Ajustes → Editor → *Default editing mode* → **Live Preview** | El **dropdown** de Meta Bind solo se usa bien en Live Preview (no en Source puro) |

Sin Canvas no hay grafo. Sin Properties el frontmatter es opaco. Sin Live Preview el selector de estado se degrada.

---

## 2. Este plugin (repo) — revisión visual del grafo

| Plugin | Instalación | Para qué |
|--------|-------------|----------|
| **Canvas Neighborhood Focus** | [BRAT](https://github.com/TfTHacker/obsidian42-brat) → Add beta plugin → `https://github.com/pbxz69hrt2-cmyk/canvas-neighborhood-focus` | Blur fuera del vecindario; **labels invertidos** en edges del nodo seleccionado |

Comando: `Toggle neighborhood focus` → selecciona una tarjeta de texto en el canvas.

---

## 3. Automatización (necesarios para el loop ficha → canvas)

| Plugin / dep | Para qué |
|--------------|----------|
| **Meta Bind** (`obsidian-meta-bind-plugin`) | Dropdown en cada `obs/*.md` → escribe `EstadoRevision` en frontmatter |
| **Shell Commands** (`obsidian-shellcommands`) | Al guardar una ficha, dispara `sync_estado_canvas.py` y refresca íconos ⏳✅❌ en el canvas |
| **Python 3** en el PATH del sistema | Lo exige el script de sync (no es plugin de Obsidian) |

Sin Meta Bind puedes editar YAML a mano. Sin Shell Commands + Python puedes correr:

```bash
python3 easy-review/sync_estado_canvas.py
```

desde la **raíz de esta bóveda** (`example-vault/`).

Plantilla Shell Commands (evento `file-content-modified`, debounce), adaptando la ruta:

```bash
case "{{event_file_path}}" in
  *obs/*.md)
    /usr/bin/python3 "{{vault_path}}/easy-review/sync_estado_canvas.py"
    ;;
esac
```

---

## 4. Mejoras de interfaz (fuertemente recomendadas)

| Plugin | Para qué |
|--------|----------|
| **Advanced Canvas** | Deep-link `[[Easy-Review#ID]]` al nodo; export/slides; edges más usables |
| **Enhanced Canvas** | Pulido UX del canvas (navegación / edición más cómoda en grafos densos) |
| **Colored Tags** (o equivalente de tags coloreados) | Distinguir de un vistazo `#sev/P0`, `#urgente`, `#area/…` en fichas e índice |

Opcionales útiles: **Canvas Filter** (filtrar nodos por tags), **Tag Wrangler** (renombrar/fusionar taxonomía `area/*`).

**Evita** *Canvas Connect → dynamic anchors* si quieres conservar anclas laterales en la misma columna.

> Si usas **Focus Mode** de Advanced Canvas a la vez que Neighborhood Focus, AC vuelve a difuminar los destinos. Déjalo off mientras pruebas este plugin.

---

## 5. Checklist rápido

- [ ] Vault abierto = carpeta `example-vault/`
- [ ] Core: Canvas, Properties, Page preview
- [ ] Editor: Live Preview
- [ ] BRAT → Canvas Neighborhood Focus activo
- [ ] Meta Bind activo (dropdown en fichas)
- [ ] Shell Commands + `python3` (o sync manual)
- [ ] (Rec.) Advanced Canvas, Enhanced Canvas, Colored Tags
- [ ] Abrir [[Easy-Review.canvas]] → toggle focus → clic en **MODE-LIE**

---

## Tour de 60 segundos

1. [[OBSERVACIONES]] — índice de la matriz critical–urgent con deep-links.
2. [[Easy-Review.canvas]] — 8 hallazgos demo + fichas al lado.
3. `Toggle neighborhood focus` → selecciona **MODE-LIE** → vecinos nítidos, labels vivos.
4. Ficha [[obs/MODE-LIE]] → cambia el dropdown (Live Preview + Meta Bind).
5. Confirma que el ícono del canvas se actualiza (Shell Commands o sync manual).

---

## Mapa de archivos

```text
example-vault/
  Home.md                     ← estás aquí (setup)
  obs/*.md                    ← fichas + Meta Bind
  easy-review/
    Easy-Review.canvas        ← grafo (matriz critical–urgent)
    Easy-Review.md            ← nota puente
    OBSERVACIONES.md          ← índice
    sync_estado_canvas.py     ← íconos según EstadoRevision
```

## Notas

- Hallazgos **ficticios** (SampleApp): demuestran el flujo, no son un audit real.
- El objetivo del ejemplo es recrear el workflow de revisión adversarial (priorización critical–urgent + veredicto + focus), no solo enseñar un blur.

← Empieza por el canvas: [[Easy-Review.canvas]]
