import { LEVELS, LEARNING_PATHS } from './roadmap-data.js';
import { buildRoadmapDOM, applyFilters } from './renderer.js';

function requireElement(id) {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Roadmap: required element #${id} not found`);
  return el;
}

function populatePathSelect(selectEl) {
  Object.entries(LEARNING_PATHS).forEach(([key, path]) => {
    const opt = document.createElement('option');
    opt.value = key;
    opt.textContent = path.label;
    selectEl.appendChild(opt);
  });
}

function restorePathFromUrl(selectEl) {
  const urlPath = new URLSearchParams(location.search).get('path');
  if (urlPath && selectEl.querySelector(`option[value="${urlPath}"]`)) {
    selectEl.value = urlPath;
  }
}

function syncFilters(pathSelect, searchInput) {
  const pathId = pathSelect.value || 'all';
  const url = new URL(location.href);
  if (pathId === 'all') {
    url.searchParams.delete('path');
  } else {
    url.searchParams.set('path', pathId);
  }
  history.replaceState(null, '', url);
  applyFilters(pathId, searchInput.value);
}

function bindFilterEvents(pathSelect, searchInput) {
  pathSelect.addEventListener('change', () => syncFilters(pathSelect, searchInput));
  searchInput.addEventListener('input',  () => syncFilters(pathSelect, searchInput));
}

function assignLevelIds() {
  document.querySelectorAll('.level[data-level]').forEach(el => {
    el.id = 'level-' + el.dataset.level;
  });
}

function initScrollHeader(header) {
  let lastY = window.scrollY;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('site-header--hidden', y > lastY && y > 80);
    lastY = y;
  }, { passive: true });
}

function initScrollSpy() {
  const OFFSET = 56 + 44 + 20; // header + stage-bar + margin
  const bar      = document.getElementById('stage-bar');
  const sections = [...document.querySelectorAll('.level[id]')];
  const links    = [...document.querySelectorAll('.stage-link')];
  if (!bar || !sections.length || !links.length) return;

  function setActive(id) {
    links.forEach(l => {
      const active = l.getAttribute('href') === '#' + id;
      l.classList.toggle('active', active);
      if (active) {
        bar.scrollTo({ left: Math.max(0, l.offsetLeft - 24), behavior: 'smooth' });
      }
    });
  }

  function updateActive() {
    let current = sections[0].id;
    for (const s of sections) {
      if (window.scrollY + OFFSET >= s.offsetTop - 4) current = s.id;
    }
    setActive(current);
  }

  window.addEventListener('scroll', updateActive, { passive: true });

  links.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      const y = target.getBoundingClientRect().top + window.scrollY - OFFSET;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    });
  });

  updateActive();
}

function init() {
  const roadmapContainer = requireElement('js-roadmap');
  const pathSelect       = /** @type {HTMLSelectElement} */ (requireElement('js-path-select'));
  const searchInput      = /** @type {HTMLInputElement}  */ (requireElement('js-search'));
  const header           = /** @type {HTMLElement} */ (document.getElementById('js-header'));

  populatePathSelect(pathSelect);
  roadmapContainer.appendChild(buildRoadmapDOM(LEVELS));
  assignLevelIds();

  restorePathFromUrl(pathSelect);
  bindFilterEvents(pathSelect, searchInput);
  syncFilters(pathSelect, searchInput);

  if (header) initScrollHeader(header);
  initScrollSpy();
}

document.addEventListener('DOMContentLoaded', init);
