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

/**
 * Populates the learning-path `<select>` from the LEARNING_PATHS map.
 * The first entry ('all') is selected by default via its DOM position.
 *
 * @param {HTMLSelectElement}                          select
 * @param {Record<string, import('./roadmap-data.js').LearningPath>} paths
 */
function populatePathSelect(select, paths) {
  Object.entries(paths).forEach(([key, path]) => {
    const option = document.createElement('option');
    option.value = key;
    option.textContent = path.label;
    select.appendChild(option);
  });
}

// ---------------------------------------------------------------------------
// Event handling  (DOM is single source of truth for filter state)
// ---------------------------------------------------------------------------

/**
 * Reads the current filter state directly from the DOM and delegates
 * to applyFilters. No intermediate state variables needed.
 *
 * @param {HTMLSelectElement} pathSelect
 * @param {HTMLInputElement}  searchInput
 */
function syncFilters(pathSelect, searchInput) {
  applyFilters(pathSelect.value, searchInput.value);
}

/**
 * Attaches all UI event listeners.
 *
 * @param {HTMLSelectElement} pathSelect
 * @param {HTMLInputElement}  searchInput
 */
function bindEvents(pathSelect, searchInput) {
  pathSelect.addEventListener('change', () => {
    // Reflect the chosen path in the URL so it can be bookmarked / shared
    const url = new URL(location.href);
    if (pathSelect.value === 'all') {
      url.searchParams.delete('path');
    } else {
      url.searchParams.set('path', pathSelect.value);
    }
    history.replaceState(null, '', url);
    syncFilters(pathSelect, searchInput);
  });
  searchInput.addEventListener('input', () => syncFilters(pathSelect, searchInput));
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
  const pathSelect       = /** @type {HTMLSelectElement} */ (requireElement('js-path-select'));
  const searchInput      = /** @type {HTMLInputElement}  */ (requireElement('js-search'));
  const header           = /** @type {HTMLElement} */ (document.querySelector('.site-header'));

  populatePathSelect(pathSelect, LEARNING_PATHS);
  roadmapContainer.appendChild(buildRoadmapDOM(LEVELS));

  // Pre-select learning path from URL param, e.g. ?path=einsteiger
  const urlPath = new URLSearchParams(location.search).get('path');
  if (urlPath && pathSelect.querySelector(`option[value="${urlPath}"]`)) {
    pathSelect.value = urlPath;
  }

  bindEvents(pathSelect, searchInput);
  syncFilters(pathSelect, searchInput);
  if (header) initScrollHeader(header);
}

document.addEventListener('DOMContentLoaded', init);
