# Graph/Flowchart Redesign — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the roadmap's visual presentation from a card-grid to a dark-themed node-graph with SVG edges, a slide-in drawer for content, and done-state tracking — matching roadmap.sh's aesthetic while keeping the existing architecture intact.

**Architecture:** Topics become `<button class="node">` elements positioned in swimlane zones per Stufe. A `<svg class="edge-layer">` absolutely-positioned overlay draws Bezier curves between manually-defined node pairs from `EDGES`. Clicking a node opens a `<aside class="drawer">` panel that fetches and sanitises the Markdown via `DOMPurify.sanitize(marked.parse())`.

**Tech Stack:** Vanilla JS ES modules, CSS custom properties, SVG, `marked@12` (jsDelivr CDN, already in quiz.html), `dompurify@3` (jsDelivr CDN, already in quiz.html), localStorage for done-state.

## Global Constraints

- No build tools, no npm, no new runtime dependencies beyond the two CDN scripts already used in quiz.html.
- `marked.js` CDN: `https://cdn.jsdelivr.net/npm/marked@12/marked.min.js`
- `DOMPurify` CDN: `https://cdn.jsdelivr.net/npm/dompurify@3/dist/purify.min.js`
- All `marked.parse()` output MUST be wrapped in `DOMPurify.sanitize()` before assignment to `.innerHTML`.
- Every CDN `<script>` tag MUST include `integrity` (SRI) and `crossorigin="anonymous"`.
- localStorage key prefix for done-state: `lrn:done:` + nodeId (e.g., `lrn:done:stufe-1-fundamentals/clearing-vs-settlement`).
- Test by running `python3 -m http.server 8080` in the project root and opening http://localhost:8080.

---

### Task 1: Dark Theme + Node Buttons

**Files:**
- Modify: `assets/css/roadmap.css`
- Modify: `assets/js/renderer.js`

**Interfaces:**
- Produces: `renderTopic(topic, level)` now returns `<button class="node" data-node-id="{level.slug}/{topic.file}">`.
- Produces: `applyFilters()` queries `.node` / `.node--hidden` instead of `.topic-link` / `.topic-link--hidden`.

- [ ] **Step 1: Replace dark theme variables and body styles in roadmap.css**

Find and replace the `body` rule and add variables at the top of `roadmap.css` (after the reset block):

```css
/* ─── Dark theme variables ─── */
:root {
  --bg-page:    #0f1117;
  --bg-surface: #161b22;
  --bg-node:    #1c2128;
  --border:     #2d333b;
  --text:       #e6edf3;
  --text-muted: #8b949e;
}

body {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  background: var(--bg-page);
  color: var(--text);
  min-height: 100vh;
}
```

Replace the level color tokens (brighter variants for dark background):
```css
[data-level="1"] { --lc: #3fb950; --lt: rgba(63,185,80,.1); }
[data-level="2"] { --lc: #58a6ff; --lt: rgba(88,166,255,.1); }
[data-level="3"] { --lc: #ffa657; --lt: rgba(255,166,87,.1); }
[data-level="4"] { --lc: #bc8cff; --lt: rgba(188,140,255,.1); }
[data-level="5"] { --lc: #ff7b72; --lt: rgba(255,123,114,.1); }
[data-level="6"] { --lc: #79c0ff; --lt: rgba(121,192,255,.1); }
[data-level="7"] { --lc: #8b949e; --lt: rgba(139,148,158,.1); }
```

Replace the `.level` card rule:
```css
.level {
  background: var(--bg-surface);
  border: 1px solid var(--border);
  border-top: 4px solid var(--lc, var(--orange, #fd6202));
  border-radius: 10px;
  box-shadow: 0 1px 3px rgba(0,0,0,.3);
  overflow: hidden;
  transition: opacity .2s;
  scroll-margin-top: 116px;
  position: relative; /* needed for edge-layer in Task 2 */
}

.level__header {
  display: flex; align-items: center; gap: 12px;
  padding: 14px 20px 12px;
  background: var(--lt);
  border-bottom: 1px solid var(--border);
}
```

Replace `.stage-bar` and `.stage-link` rules:
```css
.stage-bar {
  position: sticky; top: 56px; z-index: 190;
  height: 44px;
  background: var(--bg-surface);
  border-bottom: 2px solid var(--border);
  box-shadow: 0 2px 6px rgba(0,0,0,.2);
  overflow-x: auto; scrollbar-width: none;
  transition: top .3s ease;
}
.stage-link {
  color: var(--text-muted);
}
.stage-link:hover { background: var(--bg-node); color: var(--text); }
.stage-link.active .stage-link__num { background: var(--lc); color: #fff; }
```

Replace the `.category__title` color:
```css
.category__title {
  font-size: 11px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase;
  color: var(--text-muted);
  margin-bottom: 6px;
}
```

Add `.node` button styles (replaces the old `.topic-link` section):
```css
/* ─── Node buttons ─── */
.category__topics {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 6px;
}

.node {
  display: block; width: 100%;
  padding: 8px 12px;
  background: var(--bg-node);
  border: 1px solid var(--border);
  border-radius: 6px;
  color: var(--text);
  font-size: 13px; font-family: inherit; text-align: left;
  cursor: pointer; white-space: normal;
  transition: border-color .15s, box-shadow .15s;
}
.node:hover {
  border-color: var(--lc);
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--lc) 40%, transparent);
}
.node:focus-visible {
  outline: 2px solid var(--lc);
  outline-offset: 2px;
}
.node--hidden { display: none; }
.node--done {
  background: color-mix(in srgb, var(--lc) 12%, var(--bg-node));
  border-color: color-mix(in srgb, var(--lc) 40%, var(--border));
}
.node--done::after {
  content: ' ✓';
  color: var(--lc);
  font-weight: 700;
  font-size: 11px;
}
```

- [ ] **Step 2: Update `renderTopic()` in `renderer.js`**

Replace the entire `renderTopic` function (lines ~160–172):

```js
export function renderTopic(topic, level) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'node';
  btn.dataset.nodeId     = `${level.slug}/${topic.file}`;
  btn.dataset.searchable = normalise(topic.title);
  btn.dataset.paths      = level.paths.join(' ');
  btn.textContent = topic.title;
  btn.title       = topic.title;
  return btn;
}
```

- [ ] **Step 3: Update `applyFilters()` in `renderer.js`**

Replace the entire `applyFilters` function body so it queries `.node` instead of `.topic-link`:

```js
export function applyFilters(activePath, searchTerm) {
  const query = normalise(searchTerm.trim());

  document.querySelectorAll('.node').forEach(el => {
    const topicPaths = el.dataset.paths.split(' ');
    const pathMatch  = activePath === 'all' || topicPaths.includes(activePath);
    const searchMatch = !query || el.dataset.searchable.includes(query);
    el.classList.toggle('node--hidden', !(pathMatch && searchMatch));
  });

  document.querySelectorAll('.category').forEach(cat => {
    const hasVisible = cat.querySelector('.node:not(.node--hidden)');
    cat.classList.toggle('category--empty', !hasVisible);
  });

  document.querySelectorAll('.level').forEach(levelEl => {
    const hasVisible = levelEl.querySelector('.node:not(.node--hidden)');
    levelEl.classList.toggle('level--dimmed', !hasVisible);
  });

  const hasAnyVisible = document.querySelector('.node:not(.node--hidden)');
  const feedback = document.getElementById('js-search-feedback');
  if (feedback) {
    feedback.classList.toggle(
      'search-feedback--visible',
      !hasAnyVisible && searchTerm.trim().length > 0,
    );
  }
}
```

- [ ] **Step 4: Verify visually**

```bash
python3 -m http.server 8080
```

Open http://localhost:8080. Expected:
- Dark page background (#0f1117)
- Topics rendered as dark button boxes, not hyperlinks
- Lernpfad-Filter still dims inactive stages
- Search still hides non-matching nodes
- Quiz-Button still visible in level header

- [ ] **Step 5: Commit**

```bash
git add assets/css/roadmap.css assets/js/renderer.js
git commit -m "feat: dark theme + topic nodes as buttons"
```

---

### Task 2: EDGES Data + SVG Edge Layer

**Files:**
- Modify: `assets/js/roadmap-data.js`
- Modify: `index.html`
- Modify: `assets/css/roadmap.css`
- Modify: `assets/js/app.js`

**Interfaces:**
- Consumes: `[data-node-id]` buttons from Task 1.
- Produces: `export const EDGES` in roadmap-data.js, shape `Array<{from:string, to:string}>`.
- Produces: `recomputeEdges()` callable from app.js whenever layout changes.

- [ ] **Step 1: Add EDGES export to `roadmap-data.js`**

At the very end of `roadmap-data.js`, after the last `export const LEVELS` block:

```js
// ---------------------------------------------------------------------------
// Edges — manually defined prerequisite links between topics
// ---------------------------------------------------------------------------

/**
 * @typedef {{ from: string, to: string }} Edge
 * Format: "level-slug/topic-file" (without .md), e.g.
 * "stufe-1-fundamentals/clearing-vs-settlement"
 *
 * Add edges here as the roadmap grows. Validate in browser console (dev mode):
 * unknown node IDs produce a console.warn and are silently skipped.
 * @type {Edge[]}
 */
export const EDGES = [
  // Example — uncomment to test:
  // { from: 'stufe-1-fundamentals/clearing-vs-settlement', to: 'stufe-1-fundamentals/rtgs-grundlagen' },
];
```

- [ ] **Step 2: Add SVG element to `index.html`**

Inside the `<main id="js-roadmap"` element (add as first child, before the dynamic content):

```html
<main id="js-roadmap"
      class="roadmap"
      role="main"
      aria-label="Zahlungsverkehr Lern-Roadmap">
  <svg id="edge-layer" class="edge-layer" aria-hidden="true">
    <defs>
      <marker id="arrowhead" markerWidth="8" markerHeight="6"
              refX="7" refY="3" orient="auto">
        <polygon points="0 0, 8 3, 0 6" fill="#3d444d" />
      </marker>
    </defs>
  </svg>
</main>
```

Also add `position: relative` to `.roadmap` in the CSS (Step 3 below covers this).

- [ ] **Step 3: Add edge layer styles to `roadmap.css`**

```css
/* ─── Roadmap container (updated) ─── */
.roadmap {
  position: relative;         /* SVG overlay anchor */
  max-width: 1200px; margin: 28px auto;
  padding: 0 24px 60vh;
  display: flex; flex-direction: column; gap: 0;
}

/* ─── SVG Edge Layer ─── */
.edge-layer {
  position: absolute;
  top: 0; left: 0;
  width: 100%;
  pointer-events: none;
  overflow: visible;
}

.edge {
  fill: none;
  stroke: #3d444d;
  stroke-width: 1.5;
  marker-end: url(#arrowhead);
  transition: stroke .15s;
}
```

- [ ] **Step 4: Add `recomputeEdges` to `app.js`**

Add this import at the top of `app.js`:
```js
import { LEVELS, LEARNING_PATHS, EDGES } from './roadmap-data.js';
```

Add these functions before `init()`:

```js
let _edgeRafId = null;

function recomputeEdges() {
  const roadmapEl = document.getElementById('js-roadmap');
  const svgEl     = document.getElementById('edge-layer');
  if (!roadmapEl || !svgEl || !EDGES.length) return;

  // Remove old paths (keep <defs>)
  svgEl.querySelectorAll('path').forEach(p => p.remove());

  // Size SVG to cover full document height of container
  svgEl.setAttribute('width',  roadmapEl.clientWidth);
  svgEl.setAttribute('height', roadmapEl.scrollHeight);

  const cr = roadmapEl.getBoundingClientRect();

  EDGES.forEach(({ from, to }) => {
    const fromEl = roadmapEl.querySelector(`[data-node-id="${CSS.escape(from)}"]`);
    const toEl   = roadmapEl.querySelector(`[data-node-id="${CSS.escape(to)}"]`);
    if (!fromEl || !toEl) {
      if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
        console.warn(`EDGES: unknown node — from="${from}" to="${to}"`);
      }
      return;
    }
    if (fromEl.classList.contains('node--hidden') || toEl.classList.contains('node--hidden')) return;

    const fr = fromEl.getBoundingClientRect();
    const tr = toEl.getBoundingClientRect();

    // Convert viewport-relative rects to container-relative SVG coordinates.
    // Subtracting cr cancels out window.scrollY for both points.
    const x1 = fr.left - cr.left + fr.width / 2;
    const y1 = fr.top  - cr.top  + fr.height;       // bottom-center of source
    const x2 = tr.left - cr.left + tr.width / 2;
    const y2 = tr.top  - cr.top;                     // top-center of target

    const cp = Math.max(30, Math.abs(y2 - y1) * 0.45);
    const d  = `M ${x1} ${y1} C ${x1} ${y1 + cp}, ${x2} ${y2 - cp}, ${x2} ${y2}`;

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', d);
    path.setAttribute('class', 'edge');
    svgEl.appendChild(path);
  });
}

function scheduleEdgeRecompute() {
  if (_edgeRafId) cancelAnimationFrame(_edgeRafId);
  _edgeRafId = requestAnimationFrame(() => {
    recomputeEdges();
    _edgeRafId = null;
  });
}
```

Wire up recompute triggers at the end of `init()`:

```js
  // Edge recompute triggers
  document.fonts.ready.then(scheduleEdgeRecompute);
  new ResizeObserver(scheduleEdgeRecompute).observe(roadmapContainer);
  // Re-run after filter changes (applyFilters may show/hide nodes)
  const origSyncFilters = syncFilters;
  // Note: syncFilters is already called via bindFilterEvents;
  // we hook the filter events directly:
  pathSelect.addEventListener('change', scheduleEdgeRecompute);
  searchInput.addEventListener('input', scheduleEdgeRecompute);
  scheduleEdgeRecompute();
```

- [ ] **Step 5: Verify with a test edge**

Temporarily add a real edge to `EDGES` in `roadmap-data.js`:
```js
export const EDGES = [
  { from: 'stufe-1-fundamentals/clearing-vs-settlement', to: 'stufe-1-fundamentals/rtgs-grundlagen' },
];
```

Open http://localhost:8080 — a gray Bezier curve with an arrowhead should connect those two nodes. Check DevTools console: no warnings.

Remove the test edge after verification.

- [ ] **Step 6: Commit**

```bash
git add assets/js/roadmap-data.js index.html assets/css/roadmap.css assets/js/app.js
git commit -m "feat: SVG edge layer with Bezier curves between nodes"
```

---

### Task 3: Drawer Panel + DOMPurify + CSP

**Files:**
- Modify: `index.html`
- Modify: `assets/css/roadmap.css`
- Modify: `assets/js/app.js`

**Interfaces:**
- Consumes: `[data-node-id]` buttons (Task 1), `scheduleEdgeRecompute` (Task 2).
- Produces: `openDrawer(nodeId)`, `closeDrawer()` callable from node click handlers.

- [ ] **Step 1: Fetch SRI hashes for CDN scripts**

The CDN URLs are the same as `quiz.html`. Run to get the correct `integrity` value for each:

```bash
# Get SRI hash for marked@12
curl -sI "https://cdn.jsdelivr.net/npm/marked@12/marked.min.js" | grep -i etag
# OR fetch the file and hash it:
curl -s "https://cdn.jsdelivr.net/npm/marked@12/marked.min.js" | openssl dgst -sha384 -binary | openssl base64 -A
# Do the same for DOMPurify:
curl -s "https://cdn.jsdelivr.net/npm/dompurify@3/dist/purify.min.js" | openssl dgst -sha384 -binary | openssl base64 -A
```

Note both `sha384-...` values — you'll need them in Step 2.

- [ ] **Step 2: Update `index.html` — add CDN scripts, CSP meta, and drawer HTML**

In `<head>`, before the closing `</head>` tag, add:

```html
  <!-- Content Security Policy -->
  <meta http-equiv="Content-Security-Policy"
        content="default-src 'none'; script-src 'self' https://cdn.jsdelivr.net; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none';">

  <!-- Markdown renderer + sanitiser (same versions as quiz.html) -->
  <script src="https://cdn.jsdelivr.net/npm/marked@12/marked.min.js"
          integrity="sha384-REPLACE_WITH_HASH_FROM_STEP1"
          crossorigin="anonymous"></script>
  <script src="https://cdn.jsdelivr.net/npm/dompurify@3/dist/purify.min.js"
          integrity="sha384-REPLACE_WITH_HASH_FROM_STEP1"
          crossorigin="anonymous"></script>
```

Directly before `</body>`, add the drawer HTML:

```html
  <!-- Drawer panel -->
  <aside id="drawer"
         class="drawer"
         role="dialog"
         aria-modal="true"
         aria-hidden="true"
         aria-labelledby="drawer-title">
    <div class="drawer__header">
      <h2 id="drawer-title" class="drawer__title">Thema</h2>
      <div class="drawer__header-actions">
        <button id="drawer-done-btn" class="drawer__done-btn" type="button"
                aria-pressed="false">Erledigt</button>
        <button class="drawer__close" type="button" aria-label="Schließen">✕</button>
      </div>
    </div>
    <div id="drawer-content" class="drawer__content"></div>
  </aside>
```

- [ ] **Step 3: Add drawer CSS to `roadmap.css`**

```css
/* ─── Drawer ─── */
.drawer {
  position: fixed;
  top: 0; right: 0;
  width: min(42vw, 600px); height: 100dvh;
  background: var(--bg-surface);
  border-left: 1px solid var(--border);
  overflow-y: auto;
  transform: translateX(102%);
  transition: transform .25s ease;
  z-index: 300;
  display: flex; flex-direction: column;
}
.drawer--open { transform: translateX(0); }

@media (max-width: 768px) {
  .drawer { width: 100%; }
}

.drawer__header {
  position: sticky; top: 0; z-index: 1;
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  padding: 16px 20px;
  background: var(--bg-surface);
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}
.drawer__title {
  font-size: 15px; font-weight: 700; color: var(--text);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: 1;
}
.drawer__header-actions { display: flex; gap: 8px; flex-shrink: 0; }

.drawer__done-btn {
  height: 28px; padding: 0 12px;
  background: transparent; border: 1px solid var(--border);
  border-radius: 6px; color: var(--text-muted);
  font-size: 12px; font-family: inherit; cursor: pointer;
  transition: background .15s, border-color .15s, color .15s;
}
.drawer__done-btn[aria-pressed="true"] {
  background: color-mix(in srgb, var(--lc, #3fb950) 15%, var(--bg-surface));
  border-color: var(--lc, #3fb950);
  color: var(--lc, #3fb950);
}
.drawer__close {
  width: 28px; height: 28px;
  background: transparent; border: 1px solid var(--border);
  border-radius: 6px; color: var(--text-muted);
  font-size: 14px; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
}
.drawer__close:hover { color: var(--text); border-color: var(--text-muted); }

.drawer__content {
  padding: 20px;
  flex: 1;
  color: var(--text);
  font-size: 14px; line-height: 1.65;
}
.drawer__content h1, .drawer__content h2, .drawer__content h3 {
  color: var(--text); margin: 1.2em 0 .4em;
  font-size: 1em; font-weight: 700;
}
.drawer__content h1 { font-size: 1.2em; }
.drawer__content h2 { font-size: 1.1em; }
.drawer__content p  { margin: 0 0 .75em; }
.drawer__content ul, .drawer__content ol { padding-left: 1.4em; margin: 0 0 .75em; }
.drawer__content code {
  background: var(--bg-node); border: 1px solid var(--border);
  border-radius: 4px; padding: 1px 5px; font-size: .9em;
}
.drawer__content pre {
  background: var(--bg-node); border: 1px solid var(--border);
  border-radius: 6px; padding: 12px; overflow-x: auto; margin: 0 0 .75em;
}
.drawer__content pre code { background: none; border: none; padding: 0; }
.drawer__content table {
  width: 100%; border-collapse: collapse; margin: 0 0 .75em; font-size: .9em;
}
.drawer__content th, .drawer__content td {
  border: 1px solid var(--border); padding: 6px 10px; text-align: left;
}
.drawer__content th { background: var(--bg-node); font-weight: 700; }
.drawer__loading { color: var(--text-muted); font-style: italic; padding: 8px 0; }
.drawer__error   { color: #ff7b72; padding: 8px 0; }

/* Push roadmap left when drawer is open on desktop */
@media (min-width: 769px) {
  .roadmap--drawer-open { margin-right: min(42vw, 600px); transition: margin-right .25s ease; }
}
```

- [ ] **Step 4: Add drawer logic to `app.js`**

Add these variables at module scope (before `init()`):

```js
let _lastFocusedNode = null;
let _currentNodeId   = null;
```

Add these functions before `init()`:

```js
function openDrawer(nodeId) {
  const drawer     = document.getElementById('drawer');
  const titleEl    = document.getElementById('drawer-title');
  const contentEl  = document.getElementById('drawer-content');
  const doneBtn    = document.getElementById('drawer-done-btn');
  const roadmapEl  = document.getElementById('js-roadmap');

  _currentNodeId = nodeId;

  // Show loading state
  contentEl.innerHTML = '<p class="drawer__loading">Lädt…</p>';
  titleEl.textContent  = nodeId.split('/').pop().replace(/-/g, ' ');

  // Open
  drawer.setAttribute('aria-hidden', 'false');
  drawer.classList.add('drawer--open');
  roadmapEl.classList.add('roadmap--drawer-open');
  document.body.style.overflow = 'hidden';

  // Sync done button state
  const done = localStorage.getItem('lrn:done:' + nodeId) === '1';
  doneBtn.setAttribute('aria-pressed', String(done));

  // Focus close button
  drawer.querySelector('.drawer__close')?.focus();

  scheduleEdgeRecompute();

  // Fetch and render content
  fetch('./docs/' + nodeId + '.md')
    .then(r => { if (!r.ok) throw r.status; return r.text(); })
    .then(md => {
      const safeHtml = DOMPurify.sanitize(marked.parse(md));
      contentEl.innerHTML = safeHtml;
      // Update title from first h1 in markdown, if any
      const h1 = contentEl.querySelector('h1');
      if (h1) { titleEl.textContent = h1.textContent; h1.remove(); }
    })
    .catch(() => {
      contentEl.innerHTML = '<p class="drawer__error">Inhalt konnte nicht geladen werden.</p>';
    });
}

function closeDrawer() {
  const drawer    = document.getElementById('drawer');
  const roadmapEl = document.getElementById('js-roadmap');

  drawer.setAttribute('aria-hidden', 'true');
  drawer.classList.remove('drawer--open');
  roadmapEl.classList.remove('roadmap--drawer-open');
  document.body.style.overflow = '';
  _currentNodeId = null;

  scheduleEdgeRecompute();
  _lastFocusedNode?.focus();
}

function initDrawer() {
  const drawer  = document.getElementById('drawer');
  const doneBtn = document.getElementById('drawer-done-btn');
  if (!drawer) return;

  // Close button
  drawer.querySelector('.drawer__close')
    .addEventListener('click', closeDrawer);

  // Esc key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && drawer.classList.contains('drawer--open')) closeDrawer();
  });

  // Done button toggle
  doneBtn.addEventListener('click', () => {
    if (!_currentNodeId) return;
    const key  = 'lrn:done:' + _currentNodeId;
    const done = localStorage.getItem(key) !== '1';
    done ? localStorage.setItem(key, '1') : localStorage.removeItem(key);
    doneBtn.setAttribute('aria-pressed', String(done));
    const nodeEl = document.querySelector(`[data-node-id="${CSS.escape(_currentNodeId)}"]`);
    if (nodeEl) {
      nodeEl.classList.toggle('node--done', done);
      scheduleEdgeRecompute(); // node size may change
    }
  });

  // Focus trap
  drawer.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const focusable = [...drawer.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])')];
    if (!focusable.length) return;
    const first = focusable[0];
    const last  = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  // Node click delegation
  document.getElementById('js-roadmap').addEventListener('click', e => {
    const node = e.target.closest('.node');
    if (!node) return;
    _lastFocusedNode = node;
    openDrawer(node.dataset.nodeId);
  });
}
```

Add at the end of `init()`:

```js
  initDrawer();
  restoreDoneState();
```

Add `restoreDoneState` function:

```js
function restoreDoneState() {
  document.querySelectorAll('[data-node-id]').forEach(el => {
    const done = localStorage.getItem('lrn:done:' + el.dataset.nodeId) === '1';
    el.classList.toggle('node--done', done);
  });
}
```

- [ ] **Step 5: Verify drawer**

Open http://localhost:8080. Click any node — drawer slides in from the right, shows Markdown content. Press Esc — drawer closes, focus returns to the node. On mobile viewport (resize DevTools) — drawer goes fullscreen.

**XSS test:** Temporarily create `docs/stufe-1-fundamentals/clearing-vs-settlement.md` with `<script>alert('xss')</script>` added — no alert should fire when node is opened (DOMPurify strips it).

- [ ] **Step 6: Commit**

```bash
git add index.html assets/css/roadmap.css assets/js/app.js
git commit -m "feat: drawer panel with DOMPurify sanitisation and CSP"
```

---

### Task 4: Done State Persistence (included in Task 3)

Done-state is fully implemented in Task 3 (`initDrawer` done-button logic + `restoreDoneState`). No separate task needed.

---

## Self-Review

**Spec coverage check:**

| Spec requirement | Task |
|---|---|
| Dark theme (#0f1117 bg, node boxes) | Task 1 |
| `<button>` for nodes (keyboard accessible) | Task 1 |
| `export const EDGES` in roadmap-data.js | Task 2 |
| EDGES validation (dev-mode console.warn) | Task 2 |
| SVG Bezier edges, arrowhead | Task 2 |
| Container-relative coordinates (not viewport) | Task 2 |
| ResizeObserver + all recompute triggers | Task 2 |
| rAF debounce for recompute | Task 2 |
| Drawer panel, slides from right | Task 3 |
| DOMPurify.sanitize(marked.parse()) | Task 3 |
| CDN SRI hashes | Task 3 |
| CSP meta tag | Task 3 |
| Focus trap, Esc-to-close, focus restore | Task 3 |
| Body scroll-lock on mobile | Task 3 |
| Done button + localStorage `lrn:done:` | Task 3 |
| `node--done` class restored on load | Task 3 |
| viewer.html unchanged | ✓ not touched |

**No placeholders:** SRI hashes use `REPLACE_WITH_HASH_FROM_STEP1` with an explicit fetch command. This is the only value that can't be predetermined (hash depends on exact CDN file at implementation time).

**Type consistency:** `data-node-id` attribute set in renderer.js Task 1, queried with `CSS.escape()` in app.js Tasks 2 and 3 — consistent throughout.
