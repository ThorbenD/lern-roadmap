/**
 * Roadmap Data Layer
 *
 * Single source of truth for all roadmap content.
 * Extending the roadmap: add an entry to LEVELS (or a category's topics array).
 * Extending learning paths: add a key to LEARNING_PATHS and update the
 * affected levels' `paths` arrays.
 *
 * @module roadmap-data
 */

// ---------------------------------------------------------------------------
// Type definitions (JSDoc — no build step required)
// ---------------------------------------------------------------------------

/**
 * @typedef {Object} LearningPath
 * @property {string}   label  - Display name shown in the UI
 * @property {number[]} levels - Level numbers included in this path
 */

/**
 * @typedef {Object} Topic
 * @property {string} title - Display title
 * @property {string} file  - Markdown filename relative to the level's docs directory
 */

/**
 * @typedef {Object} Category
 * @property {string}  title  - Display title
 * @property {Topic[]} topics - Ordered list of topics in this category
 */

/**
 * @typedef {Object} Level
 * @property {number}     level      - Level number 1–7
 * @property {string}     slug       - Directory name under docs/ (e.g. "stufe-1-fundamentals")
 * @property {string}     title      - Short label (e.g. "Stufe 1")
 * @property {string}     subtitle   - Section name (e.g. "Fundamentals")
 * @property {string}     tagline    - One-line description shown in the header
 * @property {string}     colorToken - CSS custom-property suffix (e.g. "level-1")
 * @property {string[]}   paths      - Learning-path keys that include this level
 * @property {Category[]} categories - Ordered list of categories
 */

// ---------------------------------------------------------------------------
// Learning paths
// ---------------------------------------------------------------------------

/** @type {Record<string, LearningPath>} */
export const LEARNING_PATHS = {
  all: {
    label: 'Vollständiger Weg',
    levels: [1, 2, 3, 4, 5, 6, 7],
  },
  einsteiger: {
    label: 'Einsteiger',
    levels: [1, 2, 3],
  },
  bankpraktiker: {
    label: 'Bankpraktiker',
    levels: [3, 4, 7],
  },
  compliance: {
    label: 'Compliance-Fokus',
    levels: [4, 5],
  },
  fintech: {
    label: 'Fintech / Tech',
    levels: [2, 6, 7],
  },
  iso20022: {
    label: 'ISO 20022 Spezialist',
    levels: [2, 3, 4, 6],
  },
  infrastruktur: {
    label: 'Infrastruktur & Systeme',
    levels: [1, 3, 4, 7],
  },
  digital: {
    label: 'Digitale Payments',
    levels: [1, 2, 6],
  },
  open_finance: {
    label: 'Open Finance & Regulierung',
    levels: [3, 5, 6],
  },
};

// ---------------------------------------------------------------------------
// Levels  (paths per level derived from LEARNING_PATHS above)
// Level 1 → einsteiger, infrastruktur, digital, all
// Level 2 → einsteiger, fintech, iso20022, digital, all
// Level 3 → einsteiger, bankpraktiker, iso20022, infrastruktur, all
// Level 4 → bankpraktiker, compliance, iso20022, infrastruktur, all
// Level 5 → compliance, all
// Level 6 → fintech, iso20022, digital, all
// Level 7 → bankpraktiker, fintech, infrastruktur, all
// ---------------------------------------------------------------------------

/** @type {Level[]} */
export const LEVELS = [
  {
    level: 1,
    slug: 'stufe-1-fundamentals',
    title: 'Stufe 1',
    subtitle: 'Fundamentals',
    tagline: 'Was ist Zahlungsverkehr überhaupt?',
    colorToken: 'level-1',
    paths: ['einsteiger', 'infrastruktur', 'digital', 'all'],
    categories: [
      {
        title: 'Geldgrundlagen',
        topics: [
          { title: 'Giralgeld vs. Zentralbankgeld', file: 'giralgeld-vs-zentralbankgeld.md' },
          { title: 'Geldschöpfung durch Geschäftsbanken', file: 'geldschoepfung.md' },
          { title: 'Konten & Buchungslogik', file: 'konten-buchungslogik.md' },
          { title: 'Wechselkurse & Devisenhandel', file: 'wechselkurse-devisenhandel.md' },
        ],
      },
      {
        title: 'Banksystem-Grundlagen',
        topics: [
          { title: 'Deutsches Bankensystem', file: 'deutsches-bankensystem.md' },
          { title: 'Rolle der Zentralbanken', file: 'rolle-zentralbanken.md' },
          { title: 'Korrespondenzbanken & Nostro/Vostro', file: 'korrespondenzbanken-nostro-vostro.md' },
          { title: 'BIC & IBAN — Aufbau und Logik', file: 'bic-iban-aufbau.md' },
        ],
      },
      {
        title: 'Grundbegriffe',
        topics: [
          { title: 'Clearing vs. Settlement', file: 'clearing-vs-settlement.md' },
          { title: 'Gross vs. Net Settlement', file: 'gross-vs-net-settlement.md' },
          { title: 'RTGS — Real-Time Gross Settlement', file: 'rtgs-grundlagen.md' },
          { title: 'Valuta, Buchungstag, Wertstellung', file: 'valuta-wertstellung.md' },
        ],
      },
    ],
  },

  {
    level: 2,
    slug: 'stufe-2-inland',
    title: 'Stufe 2',
    subtitle: 'Inlandszahlungsverkehr',
    tagline: 'Wie funktioniert Zahlen in Deutschland?',
    colorToken: 'level-2',
    paths: ['einsteiger', 'fintech', 'iso20022', 'digital', 'all'],
    categories: [
      {
        title: 'Zahlungsinstrumente',
        topics: [
          { title: 'Überweisung & Dauerauftrag', file: 'ueberweisung-dauerauftrag.md' },
          { title: 'Lastschrift (SEPA Core & B2B)', file: 'lastschrift-sepa.md' },
          { title: 'Kartenzahlung & Girocard', file: 'kartenzahlung-girocard.md' },
          { title: 'SEPA Instant Credit Transfer (SCT Inst.)', file: 'sepa-instant-credit-transfer.md' },
        ],
      },
      {
        title: 'Clearing-Systeme Deutschland',
        topics: [
          { title: 'Bundesbank — EMZ', file: 'emz-bundesbank.md' },
          { title: 'STEP2 & EURO1 (EBA Clearing)', file: 'step2-euro1.md' },
        ],
      },
      {
        title: 'Formate & Standards',
        topics: [
          { title: 'SEPA-XML: pain.001, pain.008, camt.05x', file: 'sepa-xml-formate.md' },
          { title: 'ISO 20022 — Grundprinzipien', file: 'iso20022-grundprinzipien.md' },
        ],
      },
    ],
  },

  {
    level: 3,
    slug: 'stufe-3-europa',
    title: 'Stufe 3',
    subtitle: 'Europäischer Zahlungsverkehr',
    tagline: 'Wie funktioniert Zahlen in Europa?',
    colorToken: 'level-3',
    paths: ['einsteiger', 'bankpraktiker', 'iso20022', 'infrastruktur', 'open_finance', 'all'],
    categories: [
      {
        title: 'SEPA-Ökosystem',
        topics: [
          { title: 'Geschichte & Ziele von SEPA', file: 'sepa-geschichte-ziele.md' },
          { title: 'SEPA-Rulebooks (EPC)', file: 'sepa-rulebooks.md' },
          { title: 'SEPA-Verordnung (EU 260/2012)', file: 'sepa-verordnung.md' },
        ],
      },
      {
        title: 'Infrastruktur',
        topics: [
          { title: 'TARGET2 — RTGS des Eurosystems', file: 'target2-vertieft.md' },
          { title: 'TARGET Instant Payment Settlement (TIPS)', file: 'tips-instant-settlement.md' },
          { title: 'TARGET2-Securities (T2S)', file: 'target2-securities.md' },
          { title: 'TARGET2-Salden — politische Dimension', file: 'target2-salden.md' },
        ],
      },
      {
        title: 'Regulierung Europa',
        topics: [
          { title: 'PSD2 & PSD3', file: 'psd2-psd3.md' },
          { title: 'Rolle der EZB & EBA', file: 'rolle-ezb-eba.md' },
        ],
      },
    ],
  },

  {
    level: 4,
    slug: 'stufe-4-international',
    title: 'Stufe 4',
    subtitle: 'Internationaler Zahlungsverkehr',
    tagline: 'Wie funktioniert Zahlen weltweit?',
    colorToken: 'level-4',
    paths: ['bankpraktiker', 'compliance', 'iso20022', 'infrastruktur', 'all'],
    categories: [
      {
        title: 'Systeme & Netzwerke',
        topics: [
          { title: 'SWIFT — Netzwerk & Governance', file: 'swift-netzwerk-governance.md' },
          { title: 'CHIPS & Fedwire (USA)', file: 'chips-fedwire.md' },
          { title: 'Internationale Systeme: CHAPS, CIPS, SPFS', file: 'internationale-zahlungssysteme-ueberblick.md' },
          { title: 'Korrespondenzbank-Netzwerke — vertieft', file: 'korrespondenzbanken-vertieft.md' },
          { title: 'OCT Inst / One Leg Out (OLO)', file: 'oct-instant-olo.md' },
        ],
      },
      {
        title: 'SWIFT-Formate im Detail',
        topics: [
          { title: 'MT-Nachrichten: MT103, MT202, MT940/950', file: 'swift-mt-nachrichten.md' },
          { title: 'MX-Nachrichten (ISO 20022): pacs.008, pacs.009', file: 'mx-nachrichten-iso20022.md' },
          { title: 'SWIFT gpi — Tracking & SLAs', file: 'swift-gpi.md' },
        ],
      },
      {
        title: 'AZV-Compliance',
        topics: [
          { title: 'AWV-Meldepflichten (Z1/Z4, DTAZV)', file: 'awv-meldepflichten.md' },
          { title: 'Sanktionsprüfung: SDN, EU-Sanktionen, OFAC', file: 'sanktionspruefung-azv.md' },
        ],
      },
    ],
  },

  {
    level: 5,
    slug: 'stufe-5-compliance',
    title: 'Stufe 5',
    subtitle: 'Compliance, Regulierung & Risiko',
    tagline: 'Was sind die Spielregeln?',
    colorToken: 'level-5',
    paths: ['compliance', 'open_finance', 'all'],
    categories: [
      {
        title: 'AML & KYC',
        topics: [
          { title: 'AML — Grundlagen', file: 'aml-grundlagen.md' },
          { title: 'KYC, CDD & Enhanced Due Diligence', file: 'kyc-cdd-edd.md' },
          { title: 'Verdachtsmeldungen (STR/SAR)', file: 'verdachtsmeldungen.md' },
        ],
      },
      {
        title: 'Sanktionen & Screening',
        topics: [
          { title: 'Sanktionslisten: EU, OFAC, UN, HMT', file: 'sanktionslisten-screening.md' },
        ],
      },
      {
        title: 'Regulatorisches Umfeld',
        topics: [
          { title: 'ZAG & BaFin-Lizenztypen', file: 'zag-bafin-lizenztypen.md' },
          { title: 'MiCA — Krypto-Regulierung & ZV-Schnittstelle', file: 'mica-crypto-schnittstelle.md' },
          { title: 'DORA & DSGVO im Zahlungsverkehr', file: 'dora-dsgvo-zahlungsverkehr.md' },
          { title: 'EUDI Wallet — Europäische Digitale Identität', file: 'eudi-wallet.md' },
          { title: 'PSR & FIDA — Neue EU-Regulierung', file: 'fida-psr.md' },
        ],
      },
    ],
  },

  {
    level: 6,
    slug: 'stufe-6-modern',
    title: 'Stufe 6',
    subtitle: 'Modern Payment Technologies',
    tagline: 'Was kommt als nächstes?',
    colorToken: 'level-6',
    paths: ['fintech', 'iso20022', 'digital', 'open_finance', 'all'],
    categories: [
      {
        title: 'Neue Zahlungswege',
        topics: [
          { title: 'Open Banking & APIs (PSD2, Berlin Group)', file: 'open-banking-apis.md' },
          { title: 'Open Finance & FIDA', file: 'open-finance.md' },
          { title: 'Request to Pay (R2P)', file: 'request-to-pay.md' },
          { title: 'Digitaler Euro (CBDC)', file: 'digitaler-euro-cbdc.md' },
          { title: 'Wallet-Systeme (Apple Pay, Google Pay)', file: 'wallet-systeme.md' },
          { title: 'Wallet vs. Konto', file: 'wallet-vs-konto.md' },
          { title: 'Buy Now Pay Later (BNPL)', file: 'bnpl-struktur.md' },
        ],
      },
      {
        title: 'Bitcoin & Lightning-Netzwerk',
        topics: [
          { title: 'Bitcoin als Zahlungsnetz', file: 'bitcoin-zahlungsnetz.md' },
          { title: 'Lightning Network (Layer-2 Zahlungskanäle)', file: 'lightning-network.md' },
          { title: 'Taproot & Taproot Assets', file: 'taproot-taproot-assets.md' },
        ],
      },
      {
        title: 'Krypto & DeFi-Schnittstelle',
        topics: [
          { title: 'Stablecoins als Zahlungsmittel', file: 'stablecoins-als-zahlungsmittel.md' },
          { title: 'Blockchain-Settlement (Stellar, Ripple/XRP)', file: 'blockchain-settlement.md' },
          { title: 'EVM & Smart Contract Payments', file: 'evm-smart-contract-payments.md' },
          { title: 'Layer-2 Skalierungslösungen (Optimism, Arbitrum, Base)', file: 'layer2-skalierungsloesungen.md' },
          { title: 'RWA-Tokenisierung im Zahlungsverkehr', file: 'rwa-tokenisierung.md' },
        ],
      },
      {
        title: 'Institutionelle DLT & Tokenisierung',
        topics: [
          { title: 'Tokenisierte Bankeinlagen (JPMorgan Onyx, RLN)', file: 'tokenisierte-bankeinlagen.md' },
          { title: 'Wholesale CBDC & DLT-Interbanken-Settlement', file: 'wholesale-cbdc-dlt.md' },
          { title: 'SWIFT & Blockchain — Interoperabilität', file: 'swift-blockchain.md' },
        ],
      },
      {
        title: 'Technologie & Innovation',
        topics: [
          { title: 'ISO 20022 — Vollmigration & Datenreichtum', file: 'iso20022-vollmigration.md' },
          { title: 'KI im Fraud Detection & AML', file: 'ai-fraud-detection.md' },
        ],
      },
    ],
  },

  {
    level: 7,
    slug: 'stufe-7-experten',
    title: 'Stufe 7',
    subtitle: 'Experten-Level',
    tagline: 'Deep Dives für Spezialisten',
    colorToken: 'level-7',
    paths: ['bankpraktiker', 'fintech', 'infrastruktur', 'all'],
    categories: [
      {
        title: 'Deep Dives',
        topics: [
          { title: 'Intraday-Liquiditätsmanagement (RTGS)', file: 'intraday-liquiditaet.md' },
          { title: 'Gridlock Resolution', file: 'gridlock-resolution.md' },
          { title: 'Herstatt-Risiko & Abwicklungsrisiko', file: 'herstatt-risiko.md' },
          { title: 'TARGET2-Salden — wirtschaftspolitische Debatte', file: 'target2-salden-politisch.md' },
          { title: 'Zahlungsverkehrsstatistiken & BIS CPMI Red Book', file: 'cpmi-red-book.md' },
        ],
      },
      {
        title: 'Marktstruktur & Strategie',
        topics: [
          { title: 'Payment-Strategie von Banken', file: 'payment-strategie-banken.md' },
          { title: 'Processing-Anbieter: Worldline, FIS, Nexi', file: 'processing-anbieter.md' },
          { title: 'Kartenorganisationen & Interchange', file: 'kartenorganisationen-interchange.md' },
          { title: 'Fintech-Geschäftsmodelle (Wise, Revolut, Stripe)', file: 'fintech-geschaeftsmodelle.md' },
          { title: 'X Money & Social Payments', file: 'x-money.md' },
        ],
      },
    ],
  },
];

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
  // ── Stufe 1: Geldgrundlagen intern ──────────────────────────────────────
  { from: 'stufe-1-fundamentals/giralgeld-vs-zentralbankgeld', to: 'stufe-1-fundamentals/geldschoepfung' },
  { from: 'stufe-1-fundamentals/geldschoepfung',               to: 'stufe-1-fundamentals/konten-buchungslogik' },
  { from: 'stufe-1-fundamentals/clearing-vs-settlement',        to: 'stufe-1-fundamentals/gross-vs-net-settlement' },
  { from: 'stufe-1-fundamentals/gross-vs-net-settlement',       to: 'stufe-1-fundamentals/rtgs-grundlagen' },
  { from: 'stufe-1-fundamentals/deutsches-bankensystem',        to: 'stufe-1-fundamentals/rolle-zentralbanken' },
  { from: 'stufe-1-fundamentals/rolle-zentralbanken',           to: 'stufe-1-fundamentals/korrespondenzbanken-nostro-vostro' },

  // ── Stufe 1 → Stufe 2 ───────────────────────────────────────────────────
  { from: 'stufe-1-fundamentals/konten-buchungslogik',          to: 'stufe-2-inland/ueberweisung-dauerauftrag' },
  { from: 'stufe-1-fundamentals/konten-buchungslogik',          to: 'stufe-2-inland/lastschrift-sepa' },
  { from: 'stufe-1-fundamentals/rtgs-grundlagen',               to: 'stufe-2-inland/emz-bundesbank' },
  { from: 'stufe-1-fundamentals/bic-iban-aufbau',               to: 'stufe-2-inland/sepa-xml-formate' },

  // ── Stufe 2 intern ───────────────────────────────────────────────────────
  { from: 'stufe-2-inland/emz-bundesbank',                      to: 'stufe-2-inland/step2-euro1' },
  { from: 'stufe-2-inland/sepa-xml-formate',                    to: 'stufe-2-inland/iso20022-grundprinzipien' },

  // ── Stufe 2 → Stufe 3 ───────────────────────────────────────────────────
  { from: 'stufe-2-inland/iso20022-grundprinzipien',            to: 'stufe-3-europa/sepa-rulebooks' },
  { from: 'stufe-2-inland/emz-bundesbank',                      to: 'stufe-3-europa/target2-vertieft' },
  { from: 'stufe-2-inland/sepa-instant-credit-transfer',        to: 'stufe-3-europa/tips-instant-settlement' },

  // ── Stufe 3 intern ───────────────────────────────────────────────────────
  { from: 'stufe-3-europa/target2-vertieft',                    to: 'stufe-3-europa/target2-securities' },
  { from: 'stufe-3-europa/psd2-psd3',                           to: 'stufe-3-europa/rolle-ezb-eba' },

  // ── Stufe 3 → Stufe 4 ───────────────────────────────────────────────────
  { from: 'stufe-3-europa/target2-vertieft',                    to: 'stufe-4-international/swift-netzwerk-governance' },
  { from: 'stufe-2-inland/iso20022-grundprinzipien',            to: 'stufe-4-international/mx-nachrichten-iso20022' },

  // ── Stufe 1 → Stufe 4 (Korrespondenzbanken Intro → Deep Dive) ───────────
  { from: 'stufe-1-fundamentals/korrespondenzbanken-nostro-vostro', to: 'stufe-4-international/korrespondenzbanken-vertieft' },

  // ── Stufe 4 intern ───────────────────────────────────────────────────────
  { from: 'stufe-4-international/swift-netzwerk-governance',    to: 'stufe-4-international/swift-mt-nachrichten' },
  { from: 'stufe-4-international/swift-mt-nachrichten',         to: 'stufe-4-international/mx-nachrichten-iso20022' },
  { from: 'stufe-4-international/swift-mt-nachrichten',         to: 'stufe-4-international/swift-gpi' },

  // ── Stufe 4 → Stufe 5 ───────────────────────────────────────────────────
  { from: 'stufe-4-international/sanktionspruefung-azv',        to: 'stufe-5-compliance/sanktionslisten-screening' },
  { from: 'stufe-4-international/awv-meldepflichten',           to: 'stufe-5-compliance/aml-grundlagen' },

  // ── Stufe 5 intern ───────────────────────────────────────────────────────
  { from: 'stufe-5-compliance/aml-grundlagen',                  to: 'stufe-5-compliance/kyc-cdd-edd' },
  { from: 'stufe-5-compliance/kyc-cdd-edd',                     to: 'stufe-5-compliance/verdachtsmeldungen' },

  // ── Stufe 3 + 2 → Stufe 6 ───────────────────────────────────────────────
  { from: 'stufe-3-europa/psd2-psd3',                           to: 'stufe-6-modern/open-banking-apis' },
  { from: 'stufe-2-inland/sepa-instant-credit-transfer',        to: 'stufe-6-modern/request-to-pay' },
  { from: 'stufe-5-compliance/mica-crypto-schnittstelle',       to: 'stufe-6-modern/stablecoins-als-zahlungsmittel' },

  // ── Stufe 6 intern ───────────────────────────────────────────────────────
  { from: 'stufe-6-modern/open-banking-apis',                   to: 'stufe-6-modern/open-finance' },
  { from: 'stufe-6-modern/stablecoins-als-zahlungsmittel',      to: 'stufe-6-modern/digitaler-euro-cbdc' },
  { from: 'stufe-6-modern/bitcoin-zahlungsnetz',                to: 'stufe-6-modern/lightning-network' },

  // ── Stufe 1 + 3 → Stufe 7 ───────────────────────────────────────────────
  { from: 'stufe-1-fundamentals/rtgs-grundlagen',               to: 'stufe-7-experten/intraday-liquiditaet' },
  { from: 'stufe-1-fundamentals/gross-vs-net-settlement',       to: 'stufe-7-experten/gridlock-resolution' },
  { from: 'stufe-3-europa/target2-salden',                      to: 'stufe-7-experten/target2-salden-politisch' },
];
