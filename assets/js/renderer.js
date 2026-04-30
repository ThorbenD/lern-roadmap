/**
 * Renderer Module
 *
 * Responsibility: Create DOM elements from data objects and mutate the DOM
 * for filter updates.
 *
 * All `build*` / `render*` functions are pure: same input → same output,
 * no side effects, no imports from app.js.
 * Filter functions (`applyFilters`) are DOM mutations and are explicitly
 * marked as such in their JSDoc.
 *
 * Dependency direction:  roadmap-data.js  ←(type-ref only)  renderer.js
 *
 * @module renderer
 */

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Normalises a string for accent- and case-insensitive comparison.
 * @param {string} s
 * @returns {string}
 */
const normalise = s =>
  s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

// ---------------------------------------------------------------------------
// Build functions  (pure — return DOM nodes, no side effects)
// ---------------------------------------------------------------------------

/**
 * Builds the complete roadmap DOM tree from an array of levels.
 *
 * @param {import('./roadmap-data.js').Level[]} levels
 * @returns {DocumentFragment}
 */
export function buildRoadmapDOM(levels) {
  const fragment = document.createDocumentFragment();
  levels.forEach((level, index) => {
    fragment.appendChild(renderLevel(level));
    if (index < levels.length - 1) {
      fragment.appendChild(renderConnector());
    }
  });
  return fragment;
}

/**
 * Creates a `<section>` element for one level.
 *
 * @param {import('./roadmap-data.js').Level} level
 * @returns {HTMLElement}
 */
export function renderLevel(level) {
  const section = document.createElement('section');
  section.className = 'level';
  section.dataset.level = level.level;
  section.dataset.paths = level.paths.join(' ');
  section.style.setProperty('--level-color', `var(--color-${level.colorToken})`);

  section.appendChild(renderLevelHeader(level));

  const grid = document.createElement('div');
  grid.className = 'level__categories';
  level.categories.forEach(cat => grid.appendChild(renderCategory(cat, level)));
  section.appendChild(grid);

  return section;
}

/**
 * Creates the `<header>` within a level section.
 *
 * @param {import('./roadmap-data.js').Level} level
 * @returns {HTMLElement}
 */
function renderLevelHeader(level) {
  const topicCount = level.categories.reduce((n, c) => n + c.topics.length, 0);

  const header = document.createElement('header');
  header.className = 'level__header';

  // Badge
  const badge = document.createElement('div');
  badge.className = 'level__badge';
  badge.textContent = String(level.level);
  badge.setAttribute('aria-label', level.title);

  // Title group
  const titleGroup = document.createElement('div');
  titleGroup.className = 'level__title-group';

  const h2 = document.createElement('h2');
  h2.className = 'level__subtitle';
  h2.textContent = `${level.title} — ${level.subtitle}`;

  const tagline = document.createElement('p');
  tagline.className = 'level__tagline';
  tagline.textContent = level.tagline;

  titleGroup.appendChild(h2);
  titleGroup.appendChild(tagline);

  // Stats
  const stats = document.createElement('span');
  stats.className = 'level__stats';
  stats.textContent = `${topicCount} Themen`;

  // Quiz button — links to quiz.html?stufe=N
  const quizBtn = document.createElement('a');
  quizBtn.className = 'level__quiz-btn';
  quizBtn.href      = `quiz.html?stufe=${level.level}`;
  quizBtn.textContent = 'Quiz →';
  quizBtn.setAttribute('aria-label', `Quiz für ${level.title} starten`);

  header.appendChild(badge);
  header.appendChild(titleGroup);
  header.appendChild(stats);
  header.appendChild(quizBtn);
  return header;
}

/**
 * Creates a category group containing its topic links.
 *
 * @param {import('./roadmap-data.js').Category} category
 * @param {import('./roadmap-data.js').Level}    level
 * @returns {HTMLElement}
 */
export function renderCategory(category, level) {
  const div = document.createElement('div');
  div.className = 'category';

  const h3 = document.createElement('h3');
  h3.className = 'category__title';
  h3.textContent = category.title;

  const ul = document.createElement('ul');
  ul.className = 'category__topics';

  category.topics.forEach(topic => {
    const li = document.createElement('li');
    li.appendChild(renderTopic(topic, level));
    ul.appendChild(li);
  });

  div.appendChild(h3);
  div.appendChild(ul);
  return div;
}

/**
 * Creates a clickable topic link chip.
 *
 * @param {import('./roadmap-data.js').Topic} topic
 * @param {import('./roadmap-data.js').Level} level
 * @returns {HTMLAnchorElement}
 */
export function renderTopic(topic, level) {
  const a = document.createElement('a');
  a.className = 'topic-link';
  // Open via viewer.html so markdown is rendered in the browser, not downloaded.
  // The raw file remains available as a download button inside viewer.html.
  a.href = `viewer.html?file=docs/${level.slug}/${topic.file}`;
  a.textContent = topic.title;
  a.title = topic.title;
  // Data attributes drive filtering without re-rendering
  a.dataset.searchable = normalise(topic.title);
  a.dataset.paths = level.paths.join(' ');
  return a;
}

/**
 * Creates a decorative arrow connector between two levels.
 *
 * @returns {HTMLElement}
 */
function renderConnector() {
  const div = document.createElement('div');
  div.className = 'connector';
  div.setAttribute('aria-hidden', 'true');
  const arrow = document.createElement('div');
  arrow.className = 'connector__arrow';
  arrow.textContent = '↓';
  div.appendChild(arrow);
  return div;
}

// ---------------------------------------------------------------------------
// Filter function  (DOM mutation — explicitly not pure)
// ---------------------------------------------------------------------------

/**
 * Shows or hides topic links according to the active learning path and
 * the current search query. Also collapses empty categories and dims
 * levels that have no matching content.
 *
 * DOM mutation: reads and writes classList / data attributes.
 *
 * @param {string} activePath - Key from LEARNING_PATHS ('all' | 'einsteiger' | …)
 * @param {string} searchTerm - Raw value from the search input
 */
export function applyFilters(activePath, searchTerm) {
  const query = normalise(searchTerm.trim());

  // 1. Show/hide individual topic links
  document.querySelectorAll('.topic-link').forEach(el => {
    const topicPaths = el.dataset.paths.split(' ');
    const pathMatch = activePath === 'all' || topicPaths.includes(activePath);
    const searchMatch = !query || el.dataset.searchable.includes(query);
    el.classList.toggle('topic-link--hidden', !(pathMatch && searchMatch));
  });

  // 2. Collapse categories where every topic is hidden
  document.querySelectorAll('.category').forEach(cat => {
    const hasVisible = cat.querySelector('.topic-link:not(.topic-link--hidden)');
    cat.classList.toggle('category--empty', !hasVisible);
  });

  // 3. Dim (not hide) levels that have no visible topics, so the overall
  //    roadmap structure stays readable while the active path is selected
  document.querySelectorAll('.level').forEach(levelEl => {
    const hasVisible = levelEl.querySelector('.topic-link:not(.topic-link--hidden)');
    levelEl.classList.toggle('level--dimmed', !hasVisible);
  });

  // 4. Update the "no results" feedback message
  const hasAnyVisible = document.querySelector('.topic-link:not(.topic-link--hidden)');
  const feedback = document.getElementById('js-search-feedback');
  if (feedback) {
    feedback.classList.toggle(
      'search-feedback--visible',
      !hasAnyVisible && query.length > 0,
    );
  }
}
