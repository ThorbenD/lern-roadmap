/**
 * Quiz Engine — Zahlungsverkehr Lern-Roadmap
 *
 * Parses markdown learning documents and generates quiz questions.
 * Three quiz types: Karteikarten, Lernziele-Check, Wahr-oder-Falsch.
 *
 * No external dependencies. No build step.
 *
 * @module quiz-engine
 */

import { LEVELS, LEARNING_PATHS } from './roadmap-data.js';

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

/** @enum {string} */
export const QUIZ_TYPES = {
  KARTEIKARTEN: 'karteikarten',
  LERNZIELE:    'lernziele',
  WAHR_FALSCH:  'wahr-falsch',
};

/** @enum {string} */
export const RATINGS = {
  KNEW:     'knew',
  HARD:     'hard',
  PRACTICE: 'practice',
};

// ---------------------------------------------------------------------------
// Document Parsing
// ---------------------------------------------------------------------------

/**
 * Strips YAML frontmatter and returns {meta, body}.
 * Mirrors the parseFrontmatter() implementation in viewer.html.
 *
 * @param {string} raw
 * @returns {{ meta: Record<string, string>, body: string }}
 */
export function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return { meta: {}, body: raw };
  const meta = {};
  match[1].split('\n').forEach(line => {
    const [key, ...rest] = line.split(':');
    if (key && rest.length) {
      meta[key.trim()] = rest.join(':').trim().replace(/^"(.*)"$/, '$1');
    }
  });
  return { meta, body: match[2] };
}

/**
 * Splits the document body into named sections by ## headings.
 * The content before the first ## (title, intro paragraph) is skipped.
 *
 * @param {string} body
 * @returns {Record<string, string>}
 */
export function parseSections(body) {
  const sections = {};
  const parts = body.split(/^## /m);
  // parts[0] = content before first ## (title, intro) — intentionally skipped
  for (let i = 1; i < parts.length; i++) {
    const part = parts[i];
    const newlineIdx = part.indexOf('\n');
    if (newlineIdx === -1) continue;
    const heading = part.slice(0, newlineIdx).trim();
    const content  = part.slice(newlineIdx + 1);
    sections[heading] = content;
  }
  return sections;
}

/**
 * Extracts numbered questions from the Verständnisfragen section.
 * Document format: "1. Question text" (plain numbered list, no blockquote prefix).
 *
 * @param {string} [sectionText]
 * @returns {string[]}
 */
export function extractVerstaendnisfragen(sectionText) {
  if (!sectionText) return [];
  const questions = [];
  const re = /^\d+\.\s+(.+)/gm;
  let m;
  while ((m = re.exec(sectionText)) !== null) {
    const q = m[1].trim();
    if (q.length > 10) questions.push(q);
  }
  return questions;
}

/**
 * Extracts learning objectives from the Lernziel section.
 * Document format: "> - Objective text" (blockquote bullet — NOT standard "- ").
 *
 * @param {string} [sectionText]
 * @returns {string[]}
 */
export function extractLernziele(sectionText) {
  if (!sectionText) return [];
  const goals = [];
  const re = /^>\s*-\s+(.+)/gm;
  let m;
  while ((m = re.exec(sectionText)) !== null) {
    const goal = m[1].trim();
    if (goal.length > 10) goals.push(goal);
  }
  return goals;
}

/**
 * Extracts false statements (misconceptions) with explanations from
 * the "Häufige Missverständnisse" section.
 * Document format: **N. "statement"** followed by explanation paragraph.
 *
 * @param {string} [sectionText]
 * @returns {{ statement: string, explanation: string }[]}
 */
export function extractFalschStatements(sectionText) {
  if (!sectionText) return [];
  const results = [];

  // Handles multiple document formats:
  //   **1. "statement"**           (stufe 1-4, straight quotes)
  //   **1. „statement"**           (stufe 5, German quotes)
  //   **Missverständnis 1: „..."** (stufe 6, German quotes after word prefix)
  //   **Missverständnis 1: "..."** (stufe 7, straight quotes after word prefix)
  //
  // Step 1: grab everything inside **...** on a single line + the following explanation.
  // Step 2: strip the numeric/word prefix and any surrounding quote characters.
  const blockRe = /^\*\*([^*\n]+)\*\*\r?\n([\s\S]*?)(?=^\*\*[^*]|$)/gm;
  let m;
  while ((m = blockRe.exec(sectionText)) !== null) {
    let header      = m[1].trim();
    const rawExpl   = m[2];

    // Must start with a digit, "Missverständnis N:"-style prefix, or a quote character
    if (!/^\d+[.:]\s*|^[A-Za-z\u00C0-\u024F]+\s+\d+[.:]\s*|^["\u201C\u201D\u201E\u00AB\u00BB]/i.test(header)) continue;

    // Strip numeric prefix: "1. " or "Missverständnis 1: " (quotes-only entries have no prefix)
    header = header.replace(/^(?:[A-Za-z\u00C0-\u024F]+\s+)?\d+[.:]\s*/i, '');

    // Strip surrounding quote characters (any combination of " " „ » «)
    header = header.replace(/^["\u201C\u201D\u201E\u00AB\u00BB]+/, '');
    header = header.replace(/["\u201C\u201D\u201E\u00AB\u00BB.]+$/, '');
    const statement = header.trim();

    if (statement.length < 5) continue;

    const explanation = truncateAtSentence(
      rawExpl.trim()
        .replace(/\*\*([^*]+)\*\*/g, '$1')
        .replace(/\n/g, ' ')
        .trim(),
      220
    );
    results.push({ statement, explanation });
  }
  return results;
}

/**
 * Extracts true statements (first paragraph of each ### subsection in Inhalt).
 * Used as the "Wahr" side of Wahr-oder-Falsch questions.
 *
 * @param {string} [sectionText]  — content of the "Inhalt" section
 * @returns {{ statement: string, source: string }[]}
 */
export function extractWahrStatements(sectionText) {
  if (!sectionText) return [];
  const results = [];

  // Split on ### headings (skip content before first ###)
  const subsections = sectionText.split(/^### /m);
  for (let i = 1; i < subsections.length; i++) {
    const sub = subsections[i];
    const newlineIdx = sub.indexOf('\n');
    if (newlineIdx === -1) continue;

    const heading = sub.slice(0, newlineIdx).trim();
    const content  = sub.slice(newlineIdx + 1).trim();

    // Skip subsections that start with lists, code blocks, or tables
    if (!content) continue;
    const firstChar = content.trimStart()[0];
    if (firstChar === '`' || firstChar === '|' || firstChar === '-' || firstChar === '1') continue;

    // Find the first non-empty, non-special paragraph
    const paragraphs = content.split(/\n\n+/);
    const firstPara = paragraphs.find(p => {
      const t = p.trim();
      return t.length > 0 && !t.startsWith('```') && !t.startsWith('|') && !t.startsWith('-');
    });
    if (!firstPara) continue;

    // Clean markdown syntax for plain-text display
    const cleaned = firstPara
      .replace(/\*\*([^*]+)\*\*/g, '$1')        // bold
      .replace(/\*([^*]+)\*/g, '$1')             // italic
      .replace(/`([^`]+)`/g, '$1')               // inline code
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')   // links
      .replace(/\n/g, ' ')                       // join wrapped lines
      .trim();

    if (cleaned.length > 40) {
      results.push({
        statement: truncateAtSentence(cleaned, 240),
        source: heading,
      });
    }
  }
  return results;
}

/**
 * Truncates text at a sentence boundary within maxLength characters.
 * Prefers ending at '. ', '! ', or '? '.
 *
 * @param {string} text
 * @param {number} maxLength
 * @returns {string}
 */
function truncateAtSentence(text, maxLength) {
  if (text.length <= maxLength) return text;
  const sub = text.slice(0, maxLength);
  const lastBoundary = Math.max(
    sub.lastIndexOf('. '),
    sub.lastIndexOf('! '),
    sub.lastIndexOf('? '),
  );
  // Only cut at sentence boundary if it's in the latter half (avoids very short results)
  if (lastBoundary > maxLength * 0.5) return text.slice(0, lastBoundary + 1);
  return sub.trimEnd() + '…';
}

/**
 * Parses a full document and extracts all quiz-relevant content.
 *
 * @param {string} raw       — raw markdown text including frontmatter
 * @param {string} fileName  — filename without extension (for IDs)
 * @param {string} [fileUrl] — original fetch URL (stored on doc for navigation)
 * @returns {ParsedDocument}
 */
export function parseDocument(raw, fileName, fileUrl) {
  const { meta, body } = parseFrontmatter(raw);
  const sections = parseSections(body);

  return {
    fileName,
    fileUrl: fileUrl ?? '',
    meta,
    sections,
    verstaendnisfragen: extractVerstaendnisfragen(sections['Verständnisfragen']),
    lernziele:          extractLernziele(sections['Lernziel']),
    falschStatements:   extractFalschStatements(sections['Häufige Missverständnisse']),
    wahrStatements:     extractWahrStatements(sections['Inhalt']),
    inhaltsText:        sections['Inhalt'] ?? '',
  };
}

/**
 * Fetches and parses a markdown document.
 * Throws on network or HTTP error (caller uses Promise.allSettled).
 *
 * @param {string} url
 * @returns {Promise<ParsedDocument>}
 */
export async function fetchAndParse(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const raw = await res.text();
  const fileName = url.split('/').pop().replace(/\.md$/, '');
  return parseDocument(raw, fileName, url);
}

// ---------------------------------------------------------------------------
// Question Generation
// ---------------------------------------------------------------------------

/**
 * @typedef {Object} QuizQuestion
 * @property {string}       id          — globally unique within a session
 * @property {string}       type        — one of QUIZ_TYPES values
 * @property {string}       prompt      — text to show the user
 * @property {string}       hint        — Karteikarten: Inhalt section; others: ''
 * @property {boolean|null} correct     — Wahr-Falsch: true/false; others: null
 * @property {string}       explanation — Wahr-Falsch: why correct/incorrect; others: ''
 * @property {string}       docTitle
 * @property {string}       docFile     — relative path for viewer.html link
 * @property {number}       stufe
 * @property {string}       kategorie
 */

/**
 * Generates Karteikarten (flashcard) questions.
 * @param {ParsedDocument} doc
 * @returns {QuizQuestion[]}
 */
export function generateKarteikarten(doc) {
  return doc.verstaendnisfragen.map((q, i) => ({
    id:          `${doc.fileName}:karteikarten:${i}`,
    type:        QUIZ_TYPES.KARTEIKARTEN,
    prompt:      q,
    hint:        doc.inhaltsText,
    correct:     null,
    explanation: '',
    docTitle:    doc.meta.title ?? doc.fileName,
    docFile:     doc.fileUrl,
    stufe:       Number(doc.meta.stufe) || 0,
    kategorie:   doc.meta.kategorie ?? '',
  }));
}

/**
 * Generates Lernziele-Check questions.
 * @param {ParsedDocument} doc
 * @returns {QuizQuestion[]}
 */
export function generateLernzieleCheck(doc) {
  return doc.lernziele.map((goal, i) => ({
    id:          `${doc.fileName}:lernziele:${i}`,
    type:        QUIZ_TYPES.LERNZIELE,
    prompt:      goal,
    hint:        '',
    correct:     null,
    explanation: '',
    docTitle:    doc.meta.title ?? doc.fileName,
    docFile:     doc.fileUrl,
    stufe:       Number(doc.meta.stufe) || 0,
    kategorie:   doc.meta.kategorie ?? '',
  }));
}

/**
 * Generates Wahr-oder-Falsch questions.
 * Mixes false statements (Häufige Missverständnisse) with
 * true statements (first paragraphs of Inhalt subsections).
 * Result is shuffled so true/false distribution is unpredictable.
 *
 * @param {ParsedDocument} doc
 * @returns {QuizQuestion[]}
 */
export function generateWahrOderFalsch(doc) {
  const questions = [];

  doc.falschStatements.forEach((item, i) => {
    questions.push({
      id:          `${doc.fileName}:wahr-falsch:f${i}`,
      type:        QUIZ_TYPES.WAHR_FALSCH,
      prompt:      `„${item.statement}"`,
      hint:        '',
      correct:     false,
      explanation: item.explanation || 'Diese Aussage ist ein häufiges Missverständnis.',
      docTitle:    doc.meta.title ?? doc.fileName,
      docFile:     doc.fileUrl,
      stufe:       Number(doc.meta.stufe) || 0,
      kategorie:   doc.meta.kategorie ?? '',
    });
  });

  doc.wahrStatements.forEach((item, i) => {
    questions.push({
      id:          `${doc.fileName}:wahr-falsch:w${i}`,
      type:        QUIZ_TYPES.WAHR_FALSCH,
      prompt:      item.statement,
      hint:        '',
      correct:     true,
      explanation: `Korrekt. Diese Aussage beschreibt „${item.source}" zutreffend.`,
      docTitle:    doc.meta.title ?? doc.fileName,
      docFile:     doc.fileUrl,
      stufe:       Number(doc.meta.stufe) || 0,
      kategorie:   doc.meta.kategorie ?? '',
    });
  });

  return shuffleArray(questions);
}

/**
 * Generates quiz questions for one parsed document and type.
 * @param {ParsedDocument} doc
 * @param {string}         type
 * @returns {QuizQuestion[]}
 */
export function generateQuestions(doc, type) {
  switch (type) {
    case QUIZ_TYPES.KARTEIKARTEN: return generateKarteikarten(doc);
    case QUIZ_TYPES.LERNZIELE:    return generateLernzieleCheck(doc);
    case QUIZ_TYPES.WAHR_FALSCH:  return generateWahrOderFalsch(doc);
    default: return [];
  }
}

// ---------------------------------------------------------------------------
// Source Loading
// ---------------------------------------------------------------------------

/**
 * Resolves file URLs for a quiz source spec.
 *
 * @param {{ type: 'file'|'stufe'|'path', value: string }} source
 * @returns {string[]}
 */
export function getFileUrls(source) {
  if (source.type === 'file') {
    return [source.value];
  }

  let filteredLevels = LEVELS;

  if (source.type === 'stufe') {
    const n = Number(source.value);
    filteredLevels = LEVELS.filter(l => l.level === n);
  } else if (source.type === 'path') {
    if (source.value === 'all') return []; // not supported
    const path = LEARNING_PATHS[source.value];
    if (!path) return [];
    filteredLevels = LEVELS.filter(l => path.levels.includes(l.level));
  }

  const urls = [];
  for (const level of filteredLevels) {
    for (const cat of level.categories) {
      for (const topic of cat.topics) {
        urls.push(`docs/${level.slug}/${topic.file}`);
      }
    }
  }
  return urls;
}

/**
 * Loads and parses all documents for a source.
 * Uses Promise.allSettled — failed fetches are silently skipped.
 *
 * @param {{ type: 'file'|'stufe'|'path', value: string }} source
 * @param {function(number, number): void} [onProgress]  — (loaded, total)
 * @returns {Promise<ParsedDocument[]>}
 */
export async function loadQuizSource(source, onProgress) {
  const urls = getFileUrls(source);
  if (!urls.length) return [];

  let loaded = 0;
  const results = await Promise.allSettled(
    urls.map(url => {
      const fileName = url.split('/').pop().replace(/\.md$/, '');
      return fetchAndParse(url).then(doc => {
        loaded++;
        onProgress?.({ loaded, total: urls.length, fileName });
        return doc;
      }).catch(err => {
        loaded++;
        onProgress?.({ loaded, total: urls.length, fileName });
        throw err;
      });
    })
  );

  return results
    .filter(r => r.status === 'fulfilled')
    .map(r => r.value);
}

// ---------------------------------------------------------------------------
// LocalStorage Progress
// ---------------------------------------------------------------------------

const LS_PREFIX = 'quiz:';

/**
 * Builds the localStorage key for a filename + type combination.
 * @param {string} fileName — without extension
 * @param {string} type
 * @returns {string}
 */
export function quizKey(fileName, type) {
  return `${LS_PREFIX}${fileName}:${type}`;
}

/**
 * Saves quiz progress.
 * Schema: { lastSession: ISO-string, totalQuestions: number, results: { index: rating } }
 *
 * @param {string} fileName
 * @param {string} type
 * @param {Record<number, string>} results  — questionIndex → RATINGS value
 */
export function saveProgress(fileName, type, results) {
  try {
    localStorage.setItem(quizKey(fileName, type), JSON.stringify({
      lastSession:    new Date().toISOString(),
      totalQuestions: Object.keys(results).length,
      results,
    }));
  } catch (_) { /* storage quota — silently ignore */ }
}

/**
 * Loads saved progress for a filename + type combination.
 * @param {string} fileName
 * @param {string} type
 * @returns {{ lastSession: string, totalQuestions: number, results: Record<number, string> } | null}
 */
export function loadProgress(fileName, type) {
  try {
    const raw = localStorage.getItem(quizKey(fileName, type));
    return raw ? JSON.parse(raw) : null;
  } catch (_) { return null; }
}

/**
 * Clears all quiz progress entries from localStorage.
 */
export function clearAllProgress() {
  const toRemove = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k?.startsWith(LS_PREFIX)) toRemove.push(k);
  }
  toRemove.forEach(k => localStorage.removeItem(k));
}

// ---------------------------------------------------------------------------
// Validation (development helper — used by quiz.html?validate=1)
// ---------------------------------------------------------------------------

/**
 * @typedef {Object} DocValidation
 * @property {string} fileName
 * @property {string} url
 * @property {number} stufe
 * @property {number} verstaendnisfragen  — count
 * @property {number} lernziele           — count
 * @property {number} falschStatements    — count
 * @property {number} wahrStatements      — count
 */

/**
 * @typedef {Object} ValidationReport
 * @property {number}          total
 * @property {number}          success
 * @property {string[]}        failed
 * @property {string[]}        warnings
 * @property {DocValidation[]} docs
 */

/**
 * Validates the parser against all documents in the roadmap.
 * Returns a structured report — does not throw.
 *
 * @param {function({ loaded: number, total: number, fileName: string }): void} [onProgress]
 * @returns {Promise<ValidationReport>}
 */
export async function validateAllDocs(onProgress) {
  const allFiles = [];
  for (const level of LEVELS) {
    for (const cat of level.categories) {
      for (const topic of cat.topics) {
        allFiles.push({
          url:      `docs/${level.slug}/${topic.file}`,
          level:    level.level,
          title:    topic.title,
          fileName: topic.file.replace(/\.md$/, ''),
        });
      }
    }
  }

  const report = {
    total:    allFiles.length,
    success:  0,
    failed:   [],
    warnings: [],
    docs:     [],
  };

  let processed = 0;

  await Promise.allSettled(allFiles.map(async ({ url, level, title, fileName }) => {
    try {
      const doc = await fetchAndParse(url);
      processed++;
      onProgress?.({ loaded: processed, total: allFiles.length, fileName });

      const entry = {
        fileName,
        url,
        stufe:               level,
        verstaendnisfragen:  doc.verstaendnisfragen.length,
        lernziele:           doc.lernziele.length,
        falschStatements:    doc.falschStatements.length,
        wahrStatements:      doc.wahrStatements.length,
      };
      report.docs.push(entry);
      report.success++;

      if (doc.verstaendnisfragen.length < 5) {
        report.warnings.push(`Stufe ${level} — ${title}: nur ${doc.verstaendnisfragen.length}/5 Verständnisfragen`);
      }
      if (doc.lernziele.length === 0) {
        report.warnings.push(`Stufe ${level} — ${title}: keine Lernziele extrahiert`);
      }
      if (doc.falschStatements.length === 0) {
        report.warnings.push(`Stufe ${level} — ${title}: keine Häufige-Missverständnisse extrahiert`);
      }
      if (doc.wahrStatements.length === 0) {
        report.warnings.push(`Stufe ${level} — ${title}: keine Wahr-Statements aus Inhalt extrahiert`);
      }
    } catch (err) {
      processed++;
      onProgress?.({ loaded: processed, total: allFiles.length, fileName });
      report.failed.push(`${url}: ${err.message}`);
    }
  }));

  // Sort docs by stufe for readable table output
  report.docs.sort((a, b) => a.stufe - b.stufe || a.fileName.localeCompare(b.fileName));

  return report;
}

// ---------------------------------------------------------------------------
// Utilities
// ---------------------------------------------------------------------------

/**
 * Fisher-Yates shuffle (in place).
 * @template T
 * @param {T[]} arr
 * @returns {T[]}
 */
export function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Returns a human-readable relative time string in German.
 * @param {string} isoDate
 * @returns {string}
 */
export function formatRelativeTime(isoDate) {
  const diff    = Date.now() - new Date(isoDate).getTime();
  const minutes = Math.floor(diff / 60_000);
  const hours   = Math.floor(diff / 3_600_000);
  const days    = Math.floor(diff / 86_400_000);
  if (days > 1)    return `Vor ${days} Tagen`;
  if (days === 1)  return 'Gestern';
  if (hours > 1)   return `Vor ${hours} Stunden`;
  if (hours === 1) return 'Vor einer Stunde';
  if (minutes > 1) return `Vor ${minutes} Minuten`;
  return 'Gerade eben';
}
