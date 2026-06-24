# Design Spec: Graph/Flowchart Redesign (roadmap.sh-Stil)

**Datum:** 2026-06-24  
**Status:** Approved (rev. 2 — Security-Fixes eingearbeitet)

## Kontext

Die Zahlungsverkehr Lern-Roadmap wird von einem Card-Grid-Layout in ein interaktives Node-Graph-Flowchart im Stil von roadmap.sh umgebaut. Topics werden als individuelle Boxen dargestellt, verbunden durch SVG-Bezier-Kurven. Ein Drawer-Panel ersetzt die Navigation zu `viewer.html`. Cofinpro-Branding (oranger Header) bleibt erhalten.

---

## Architektur

### Datenstruktur: `roadmap-data.js`

Neuer Export am Ende der Datei:

```js
export const EDGES = [
  // Format: { from: 'slug/file', to: 'slug/file' }
  // { from: 'stufe-1-fundamentals/clearing-vs-settlement', to: 'stufe-2-inland/sepa-grundlagen' },
];
```

- `from`/`to` = `level.slug + '/' + topic.file` (ohne `.md`)
- Initial leer — Kanten manuell schrittweise ergänzen
- **Validierung (Dev-Mode):** Beim App-Start alle `from`/`to` gegen `LEVELS` prüfen; unbekannte Pfade → `console.warn('EDGES: unbekannter Knoten …')` + Kante überspringen. Kein Crash.

### Layout

- Stufen bleiben vertikale Swimlane-Zonen, vertikal scrollend
- Topics als `<button class="node" data-node-id="{slug}/{file}">` in CSS Grid (max. 4 Spalten, `auto-fit`)
- `<button>` statt `<div>`: nativ fokussierbar, per Enter/Space aktivierbar, Screen-Reader-kompatibel
- Kategorien als benannte `.node-group`-Container innerhalb der Zone

### SVG Edge Layer

- `<svg class="edge-layer" aria-hidden="true">` als `position: absolute` im `#js-roadmap`-Container
- SVG bekommt `width`/`height` = volle Scroll-Höhe des Containers (nicht Viewport-Höhe)
- Koordinaten-Berechnung: `node.getBoundingClientRect()` **minus** `roadmapEl.getBoundingClientRect()` + `roadmapEl.scrollTop` → container-relative Koordinaten
- Kurventyp: kubische Bezier, `bottom-center` → `top-center` (für vertikale Kanten)
- `<defs><marker>` für Pfeilspitze
- **Recompute-Trigger** (alle via `requestAnimationFrame`-Debounce, 16 ms):
  - `ResizeObserver` auf `#js-roadmap`
  - Drawer-Open / Drawer-Close (wegen `margin-right: 40%`-Reflow)
  - Done-Toggle (Node-Größe kann sich ändern)
  - `document.fonts.ready` (FOUT-Schutz)
  - Lernpfad-Filter-Wechsel
- Standardfarbe: `#3d444d`; Hover-Highlight: `var(--lc)` der Zielstufe

### Drawer Panel

- `<aside id="drawer" class="drawer" aria-hidden="true" aria-modal="true" role="dialog">` in `index.html`
- **Node-Klick → Drawer öffnen:**
  1. Loading-State im Drawer anzeigen (`aria-busy="true"`)
  2. `fetch('./docs/{nodePath}.md')` → Text
  3. `DOMPurify.sanitize(marked.parse(text))` → `drawer.innerHTML` setzen
  4. Fehlerfall (404, Netzwerk): Fehlermeldung im Drawer, kein leerer Zustand
- **Drawer-Lifecycle:**
  - `aria-hidden="false"` + `aria-modal="true"` setzen beim Öffnen
  - Focus-Trap: Tab/Shift-Tab bleibt innerhalb `#drawer`
  - Esc → Drawer schließen, Focus zurück auf auslösenden Node
  - Schließen-Button vorhanden (`×`-Button, sichtbar + per Tastatur erreichbar)
  - Mobile: `overflow: hidden` auf `<body>` beim Öffnen (Scroll-Lock)
- **Desktop (≥ 768px):** Drawer 40% Breite von rechts; `#js-roadmap` bekommt `margin-right: 40%` → Edge-Recompute getriggert
- **Mobile (< 768px):** Drawer fullscreen über Graph
- `viewer.html` bleibt unverändert (Direktlinks, Quiz-Einstieg)

---

## Sicherheit

### XSS-Schutz (Pflicht)
Alle `marked.parse()`-Aufrufe **müssen** durch DOMPurify:
```js
import DOMPurify from 'dompurify'; // oder CDN
drawer.innerHTML = DOMPurify.sanitize(marked.parse(markdownText));
```
DOMPurify-CDN-Tag mit SRI-Hash in `index.html`.

### Content Security Policy
HTTP-Response-Header (oder `<meta http-equiv="Content-Security-Policy">`):
```
Content-Security-Policy:
  default-src 'none';
  script-src  'self'
              https://cdn.jsdelivr.net   (marked.js — mit SRI)
              https://cdnjs.cloudflare.com (DOMPurify — mit SRI);
  style-src   'self';
  img-src     'self' data:;
  font-src    'self';
  connect-src 'self';
  frame-ancestors 'none';
```
CDN-Tags mit `integrity="sha384-…" crossorigin="anonymous"` (SRI).

### localStorage-Key-Migration
Vor Implementierung: bestehenden localStorage-Key-Format prüfen (z.B. `topic-link--done` mit `file`-Wert vs. `slug/file`). Falls Format ändert: einmalige Migration beim App-Start (alten Key lesen, in neues Format konvertieren, alten löschen).

---

## Visuelles Theme

```css
--bg-page:    #0f1117;
--bg-surface: #161b22;
--bg-node:    #1c2128;
--border:     #2d333b;
--text:       #e6edf3;
--text-muted: #8b949e;
```

- Header (`#fd6202`) und stage-bar: unverändert
- Node default: `border: 1px solid var(--border)`, `background: var(--bg-node)`
- Node hover: `border-color: var(--lc)`, leichter `box-shadow`
- Node done: `background: color-mix(in srgb, var(--lc) 15%, var(--bg-node))` + Häkchen-Icon
- Stufen-Zone: Hintergrundstreifen wechselt zwischen `--bg-surface` und `--bg-page`

---

## Geänderte Dateien

| Datei | Art der Änderung |
|-------|-----------------|
| `index.html` | Drawer-HTML, `marked.js` CDN (SRI), `DOMPurify` CDN (SRI), CSP `<meta>`, `<svg class="edge-layer">` |
| `assets/css/roadmap.css` | Komplettes Restyling: Dark Theme, Node-Styles, Drawer-Styles, Edge-Layer |
| `assets/js/renderer.js` | `renderCategory()` → `<button class="node">` statt Topic-Links; `renderEdges(edges)` |
| `assets/js/roadmap-data.js` | `export const EDGES = []` + EDGES-Validierungsfunktion |
| `assets/js/app.js` | Drawer open/close + Focus-Trap, Edge-Rendering mit rAF-Debounce, ResizeObserver, fonts.ready |

Keine neuen Dateien. Kein Build-Tool-Wechsel.

---

## Verifikation

1. `python3 -m http.server 8080` im Projektverzeichnis
2. http://localhost:8080 — dunkles Theme, Topics als fokussierbare Buttons
3. Klick / Enter auf Node → Drawer öffnet; Markdown-Inhalt, kein XSS bei `<script>`-Payload im Markdown
4. Esc → Drawer schließt, Focus zurück auf Node
5. Test-Edge in `EDGES` → Bezier-Kurve erscheint; ungültige Edge → `console.warn`, kein Fehler
6. Drawer öffnen → Edges neu berechnet (kein Versatz); Browser-Resize → Edges passen sich an
7. Mobile Viewport (< 768px) → Drawer fullscreen, kein Body-Scroll darunter
8. Lernpfad-Filter → dimmt weiterhin nicht-aktive Stufen
9. Screenreader (VoiceOver/NVDA): Nodes als Buttons ankündigt, Drawer als Modal erkannt
