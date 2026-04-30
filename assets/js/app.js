/**
 * App Module — Orchestration
 *
 * Responsibility: Wire data, renderer and DOM events together.
 * Contains no rendering logic and no data — delegates entirely to
 * renderer.js and roadmap-data.js.
 *
 * Dependency direction:
 *   roadmap-data.js ──┐
 *                      ▼
 *                    app.js  ──▶  renderer.js
 *
 * @module app
 */

import { LEVELS, LEARNING_PATHS } from './roadmap-data.js';
import { buildRoadmapDOM, applyFilters } from './renderer.js';

// ---------------------------------------------------------------------------
// DOM helpers
// ---------------------------------------------------------------------------

/**
 * Returns a required DOM element, throwing if not found.
 * Fail-fast: a missing element is a configuration error, not a runtime state.
 *
 * @template {HTMLElement} T
 * @param {string} id
 * @returns {T}
 */
function requireElement(id) {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Roadmap: required element #${id} not found in the DOM`);
  return /** @type {T} */ (el);
}

// ---------------------------------------------------------------------------
// UI initialisation helpers  (each has a single responsibility)
// ---------------------------------------------------------------------------

function renderPathChips(paths, activePath) {
  const container = requireElement('js-path-chips');
  container.textContent = '';
  const allBtn = document.createElement('button');
  allBtn.className = 'path-chip' + (activePath === 'all' ? ' path-chip--active' : '');
  allBtn.dataset.path = 'all';
  allBtn.textContent = 'Alle Themen';
  container.appendChild(allBtn);
  Object.entries(paths).forEach(([key, path]) => {
    const btn = document.createElement('button');
    btn.className = 'path-chip' + (activePath === key ? ' path-chip--active' : '');
    btn.dataset.path = key;
    btn.textContent = path.label;
    container.appendChild(btn);
  });
}

function getActiveChip() {
  const active = document.querySelector('.path-chip--active');
  return active ? active.dataset.path : 'all';
}

function setActiveChip(pathId) {
  document.querySelectorAll('.path-chip').forEach(btn => {
    btn.classList.toggle('path-chip--active', btn.dataset.path === pathId);
  });
}

// ---------------------------------------------------------------------------
// Event handling  (DOM is single source of truth for filter state)
// ---------------------------------------------------------------------------

function syncFilters(searchInput) {
  applyFilters(getActiveChip(), searchInput.value);
}

function bindEvents(chipsContainer, searchInput) {
  chipsContainer.addEventListener('click', e => {
    const chip = e.target.closest('.path-chip');
    if (!chip) return;
    const pathId = chip.dataset.path;
    setActiveChip(pathId);
    const url = new URL(location.href);
    if (pathId === 'all') {
      url.searchParams.delete('path');
    } else {
      url.searchParams.set('path', pathId);
    }
    history.replaceState(null, '', url);
    syncFilters(searchInput);
  });
  searchInput.addEventListener('input', () => syncFilters(searchInput));
}

/**
 * Hides the header when scrolling down, reveals it when scrolling up.
 * Improves mobile usability by reclaiming vertical space.
 *
 * @param {HTMLElement} header
 */
function initScrollHeader(header) {
  let lastY = window.scrollY;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y > lastY && y > 80) {
      header.classList.add('site-header--hidden');
    } else {
      header.classList.remove('site-header--hidden');
    }
    lastY = y;
  }, { passive: true });
}

// ---------------------------------------------------------------------------
// Entry point
// ---------------------------------------------------------------------------

/**
 * Initialises the roadmap application.
 * Called once DOMContentLoaded fires.
 */
function init() {
  const roadmapContainer = requireElement('js-roadmap');
  const chipsContainer   = /** @type {HTMLElement} */ (requireElement('js-path-chips'));
  const searchInput      = /** @type {HTMLInputElement} */ (requireElement('js-search'));
  const header           = /** @type {HTMLElement} */ (document.querySelector('.site-header'));

  renderPathChips(LEARNING_PATHS, 'all');
  roadmapContainer.appendChild(buildRoadmapDOM(LEVELS));

  // Pre-select learning path from URL param
  const urlPath = new URLSearchParams(location.search).get('path');
  if (urlPath && document.querySelector(`.path-chip[data-path="${urlPath}"]`)) {
    setActiveChip(urlPath);
  }

  bindEvents(chipsContainer, searchInput);
  syncFilters(searchInput);
  if (header) initScrollHeader(header);
}

document.addEventListener('DOMContentLoaded', init);
