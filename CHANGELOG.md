# Changelog

Alle wesentlichen Änderungen an diesem Repository werden in dieser Datei dokumentiert.

Das Format basiert auf [Keep a Changelog](https://keepachangelog.com/de/1.0.0/).
Dieses Projekt verwendet [Semantic Versioning](https://semver.org/lang/de/).

---

## [Unreleased]

### Geplant
- Peer-Review aller Themen-Dokumente durch Fachexperten
- Upgrade-Evaluation zu MkDocs Material
- Ergänzung von Übungsaufgaben und Fallstudien

---

## [0.1.0] — 2026-03-20

### Hinzugefügt

#### Repository-Infrastruktur
- `README.md` mit vollständiger Roadmap-Übersicht und Links zu allen Themen
- `CONTRIBUTING.md` mit Beitragsrichtlinien auf Deutsch
- `CHANGELOG.md` (diese Datei)
- `docs/ARCHITECTURE.md` mit Dokumentenstruktur-Entscheidung
- `.github/CODEOWNERS`
- `agent-memory/` Verzeichnis mit allen Protokolldateien

#### agent-memory
- `00_decisions.md` — Format-Evaluierungsmatrix (Markdown-Repo vs. MkDocs Material vs. Docusaurus etc.)
- `01_research_log.md` — Vollständiges Forschungsprotokoll mit 70+ Quelleneinträgen
- `02_quality_issues.md` — Qualitätsprobleme-Log mit 8 identifizierten Issues
- `03_terminology.md` — Vollständiges Fachvokabular mit ~80 Fachbegriffen und Abkürzungsverzeichnis
- `04_source_registry.md` — Quellenregister mit ~60 autoritativen Quellen (Bundesbank, EZB, BIS, EPC, SWIFT, BaFin, EBA, EU-Recht)
- `05_progress.md` — Fortschrittsprotokoll aller 74 Dateien

#### Stufe 1 — Fundamentals (12 Dokumente)
- `giralgeld-vs-zentralbankgeld.md`
- `geldschoepfung.md`
- `konten-buchungslogik.md`
- `wechselkurse-devisenhandel.md`
- `deutsches-bankensystem.md`
- `rolle-zentralbanken.md`
- `korrespondenzbanken-nostro-vostro.md`
- `bic-iban-aufbau.md`
- `clearing-vs-settlement.md`
- `gross-vs-net-settlement.md`
- `rtgs-grundlagen.md`
- `valuta-wertstellung.md`

#### Stufe 2 — Inlandszahlungsverkehr (8 Dokumente)
- `ueberweisung-dauerauftrag.md`
- `lastschrift-sepa.md`
- `kartenzahlung-girocard.md`
- `sepa-instant-credit-transfer.md`
- `emz-bundesbank.md`
- `step2-euro1.md`
- `sepa-xml-formate.md`
- `iso20022-grundprinzipien.md`

#### Stufe 3 — Europäischer Zahlungsverkehr (9 Dokumente)
- `sepa-geschichte-ziele.md`
- `sepa-rulebooks.md`
- `target2-vertieft.md`
- `tips-instant-settlement.md`
- `target2-securities.md`
- `target2-salden.md`
- `psd2-psd3.md`
- `sepa-verordnung.md`
- `rolle-ezb-eba.md`

#### Stufe 4 — Internationaler Zahlungsverkehr (9 Dokumente)
- `swift-netzwerk-governance.md`
- `chips-fedwire.md`
- `internationale-zahlungssysteme-ueberblick.md`
- `korrespondenzbanken-vertieft.md`
- `swift-mt-nachrichten.md`
- `mx-nachrichten-iso20022.md`
- `swift-gpi.md`
- `awv-meldepflichten.md`
- `sanktionspruefung-azv.md`

#### Stufe 5 — Compliance, Regulierung & Risiko (7 Dokumente)
- `aml-grundlagen.md`
- `kyc-cdd-edd.md`
- `verdachtsmeldungen.md`
- `sanktionslisten-screening.md`
- `zag-bafin-lizenztypen.md`
- `dora-dsgvo-zahlungsverkehr.md`
- `mica-crypto-schnittstelle.md`

#### Stufe 6 — Modern Payment Technologies (9 Dokumente)
- `open-banking-apis.md`
- `request-to-pay.md`
- `digitaler-euro-cbdc.md`
- `wallet-systeme.md`
- `bnpl-struktur.md`
- `stablecoins-als-zahlungsmittel.md`
- `blockchain-settlement.md`
- `iso20022-vollmigration.md`
- `ai-fraud-detection.md`

#### Stufe 7 — Experten-Level (9 Dokumente)
- `intraday-liquiditaet.md`
- `gridlock-resolution.md`
- `herstatt-risiko.md`
- `target2-salden-politisch.md`
- `cpmi-red-book.md`
- `payment-strategie-banken.md`
- `processing-anbieter.md`
- `kartenorganisationen-interchange.md`
- `fintech-geschaeftsmodelle.md`

### Statistiken v0.1.0
- **Dokumente gesamt:** 74
- **Themen-Dokumente:** 63 (in docs/)
- **Stufen:** 7
- **Mermaid-Diagramme:** ~50+
- **Verständnisfragen:** ~190+
- **Quellenangaben:** ~300+
- **Fachbegriffe im Glossar:** ~80+

---

[Unreleased]: https://github.com/thorbendreier/zahlungsverkehr-lern-roadmap/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/thorbendreier/zahlungsverkehr-lern-roadmap/releases/tag/v0.1.0
