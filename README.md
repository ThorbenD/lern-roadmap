# Zahlungsverkehr — Lern-Roadmap

> Eine strukturierte Lernreise durch den professionellen Zahlungsverkehr:
> von Geldgrundlagen bis zu Experten-Deep-Dives.
> Konzipiert für Bankpraktiker, Compliance-Experten und Fintech-Profis.

---

## Für wen ist dieses Repository?

Dieses Repository richtet sich an alle, die Zahlungsverkehr auf professionellem
Niveau verstehen und anwenden möchten:

- **Bankpraktiker** im Bereich Zahlungsverkehr, Transaction Banking oder Cash Management
- **Compliance-Experten** mit Fokus auf AML, Sanktionen und regulatorische Anforderungen
- **Softwareentwickler** in Fintech- oder Bankumgebungen
- **Studenten** und Quereinsteiger mit Interesse an Finanzinfrastruktur
- **Fachkräfte** die sich auf Zertifizierungen (CTP, CAMS) vorbereiten

Jedes Dokument enthält explizite **Lernziele**, **Verständnisfragen** und
**Quellenangaben** — kein oberflächlicher Content, sondern fachlich geprüfte
Tiefe.

---

## Verwendung

Das Repository ist eine **statische Web-App** — kein Build-Schritt, keine Dependencies.
Einfach mit einem lokalen HTTP-Server starten:

```bash
# Python (empfohlen)
python3 -m http.server 8000

# dann im Browser öffnen:
# http://localhost:8000/
```

| Seite | URL | Funktion |
|-------|-----|----------|
| Roadmap-Übersicht | `index.html` | Interaktive Roadmap mit Lernpfad-Filter |
| Dokument-Viewer | `viewer.html?file=docs/…/datei.md` | Markdown-Rendering mit Mermaid-Diagrammen |
| Quiz | `quiz.html?stufe=1` | Interaktives Quiz — Karteikarten, Lernziele-Check, Wahr/Falsch |

### Quiz — URL-Schema

```
quiz.html?file=docs/stufe-1-fundamentals/clearing-vs-settlement.md   # Einzelthema
quiz.html?stufe=1                                                      # Ganze Stufe
quiz.html?path=einsteiger                                              # Lernpfad
quiz.html?validate=1                                                   # Parser-Validierung (Dev)
```

**Quiz-Typen:**
- 🃏 **Karteikarten** — Frage aufdecken, selbst bewerten (Wusste ich / War schwer / Muss üben)
- 🎯 **Lernziele-Check** — Lernziele als Ampel-Selbsteinschätzung
- ⚖️ **Wahr oder Falsch** — Aussagen beurteilen mit sofortigem Feedback

---

## Roadmap-Übersicht

```
STUFE 1          STUFE 2           STUFE 3           STUFE 4
Fundamentals  →  Inland (DE)    →  Europa (SEPA)  →  International
    ↓
STUFE 5          STUFE 6           STUFE 7
Compliance    →  Modern Tech    →  Experten-Level
```

---

## Stufe 1 — Fundamentals `Basis`

> *"Was ist Zahlungsverkehr überhaupt?"*

### Geldgrundlagen

| Thema | Dokument | Status |
|---|---|---|
| Giralgeld vs. Zentralbankgeld | [giralgeld-vs-zentralbankgeld.md](docs/stufe-1-fundamentals/giralgeld-vs-zentralbankgeld.md) | draft |
| Geldschöpfung durch Geschäftsbanken | [geldschoepfung.md](docs/stufe-1-fundamentals/geldschoepfung.md) | draft |
| Konten & Buchungslogik (Soll/Haben) | [konten-buchungslogik.md](docs/stufe-1-fundamentals/konten-buchungslogik.md) | draft |
| Wechselkurse & Devisenhandel | [wechselkurse-devisenhandel.md](docs/stufe-1-fundamentals/wechselkurse-devisenhandel.md) | draft |

### Banksystem-Grundlagen

| Thema | Dokument | Status |
|---|---|---|
| Deutsches Bankensystem | [deutsches-bankensystem.md](docs/stufe-1-fundamentals/deutsches-bankensystem.md) | draft |
| Rolle der Zentralbanken (Bundesbank, EZB) | [rolle-zentralbanken.md](docs/stufe-1-fundamentals/rolle-zentralbanken.md) | draft |
| Korrespondenzbanken & Nostro-/Vostro-Konten | [korrespondenzbanken-nostro-vostro.md](docs/stufe-1-fundamentals/korrespondenzbanken-nostro-vostro.md) | draft |
| BIC, IBAN — Aufbau und Logik | [bic-iban-aufbau.md](docs/stufe-1-fundamentals/bic-iban-aufbau.md) | draft |

### Grundbegriffe

| Thema | Dokument | Status |
|---|---|---|
| Clearing vs. Settlement | [clearing-vs-settlement.md](docs/stufe-1-fundamentals/clearing-vs-settlement.md) | draft |
| Gross Settlement vs. Net Settlement (Netting) | [gross-vs-net-settlement.md](docs/stufe-1-fundamentals/gross-vs-net-settlement.md) | draft |
| RTGS (Real-Time Gross Settlement) | [rtgs-grundlagen.md](docs/stufe-1-fundamentals/rtgs-grundlagen.md) | draft |
| Valuta, Buchungstag, Wertstellung | [valuta-wertstellung.md](docs/stufe-1-fundamentals/valuta-wertstellung.md) | draft |

---

## Stufe 2 — Inlandszahlungsverkehr `National`

> *"Wie funktioniert Zahlen in Deutschland?"*

### Zahlungsinstrumente

| Thema | Dokument | Status |
|---|---|---|
| Überweisung (Kreditüberweisung, Dauerauftrag) | [ueberweisung-dauerauftrag.md](docs/stufe-2-inland/ueberweisung-dauerauftrag.md) | draft |
| Lastschrift (SEPA Core, SEPA B2B) | [lastschrift-sepa.md](docs/stufe-2-inland/lastschrift-sepa.md) | draft |
| Kartenzahlung: Girocard, Debit-/Kreditkarte | [kartenzahlung-girocard.md](docs/stufe-2-inland/kartenzahlung-girocard.md) | draft |
| SEPA Instant Credit Transfer (SCT Inst.) | [sepa-instant-credit-transfer.md](docs/stufe-2-inland/sepa-instant-credit-transfer.md) | draft |

### Clearing-Systeme Deutschland

| Thema | Dokument | Status |
|---|---|---|
| Bundesbank (EMZ — Elektronischer Massenzahlungsverkehr) | [emz-bundesbank.md](docs/stufe-2-inland/emz-bundesbank.md) | draft |
| STEP2 & EURO1 (EBA Clearing) | [step2-euro1.md](docs/stufe-2-inland/step2-euro1.md) | draft |

### Formate & Standards

| Thema | Dokument | Status |
|---|---|---|
| SEPA-XML-Formate: pain.001, pain.008, camt.052/053/054 | [sepa-xml-formate.md](docs/stufe-2-inland/sepa-xml-formate.md) | draft |
| ISO 20022 Grundprinzipien | [iso20022-grundprinzipien.md](docs/stufe-2-inland/iso20022-grundprinzipien.md) | draft |

---

## Stufe 3 — Europäischer Zahlungsverkehr `SEPA & Euro`

> *"Wie funktioniert Zahlen in Europa?"*

### SEPA-Ökosystem

| Thema | Dokument | Status |
|---|---|---|
| Geschichte und Ziele von SEPA | [sepa-geschichte-ziele.md](docs/stufe-3-europa/sepa-geschichte-ziele.md) | draft |
| SEPA-Rulebooks (EPC) | [sepa-rulebooks.md](docs/stufe-3-europa/sepa-rulebooks.md) | draft |
| SEPA-Verordnung (EU 260/2012) | [sepa-verordnung.md](docs/stufe-3-europa/sepa-verordnung.md) | draft |

### Infrastruktur

| Thema | Dokument | Status |
|---|---|---|
| TARGET2 (RTGS des Eurosystems) — vertieft | [target2-vertieft.md](docs/stufe-3-europa/target2-vertieft.md) | draft |
| TARGET Instant Payment Settlement (TIPS) | [tips-instant-settlement.md](docs/stufe-3-europa/tips-instant-settlement.md) | draft |
| TARGET2-Securities (T2S) — Wertpapierabwicklung | [target2-securities.md](docs/stufe-3-europa/target2-securities.md) | draft |
| TARGET2-Salden — politische Dimension | [target2-salden.md](docs/stufe-3-europa/target2-salden.md) | draft |

### Regulierung Europa

| Thema | Dokument | Status |
|---|---|---|
| PSD2 (Payment Services Directive 2) & PSD3 | [psd2-psd3.md](docs/stufe-3-europa/psd2-psd3.md) | draft |
| Rolle der EZB & EBA | [rolle-ezb-eba.md](docs/stufe-3-europa/rolle-ezb-eba.md) | draft |

---

## Stufe 4 — Internationaler Zahlungsverkehr `AZV & Cross-Border`

> *"Wie funktioniert Zahlen weltweit?"*

### Systeme & Netzwerke

| Thema | Dokument | Status |
|---|---|---|
| SWIFT — Nachrichtentypen, Netzwerk, Governance | [swift-netzwerk-governance.md](docs/stufe-4-international/swift-netzwerk-governance.md) | draft |
| CHIPS & Fedwire (USA) | [chips-fedwire.md](docs/stufe-4-international/chips-fedwire.md) | draft |
| Internationale Zahlungssysteme: CHAPS, CIPS, SPFS | [internationale-zahlungssysteme-ueberblick.md](docs/stufe-4-international/internationale-zahlungssysteme-ueberblick.md) | draft |
| Korrespondenzbank-Netzwerke — vertieft | [korrespondenzbanken-vertieft.md](docs/stufe-4-international/korrespondenzbanken-vertieft.md) | draft |

### SWIFT-Formate im Detail

| Thema | Dokument | Status |
|---|---|---|
| MT-Nachrichten: MT103, MT202, MT940/950 etc. | [swift-mt-nachrichten.md](docs/stufe-4-international/swift-mt-nachrichten.md) | draft |
| MX-Nachrichten (ISO 20022): pacs.008, pacs.009 | [mx-nachrichten-iso20022.md](docs/stufe-4-international/mx-nachrichten-iso20022.md) | draft |
| SWIFT gpi — Tracking, SLAs, Global Payments Innovation | [swift-gpi.md](docs/stufe-4-international/swift-gpi.md) | draft |

### AZV-Compliance & Meldepflichten

| Thema | Dokument | Status |
|---|---|---|
| AWV-Meldepflichten (Z1/Z4), DTAZV-Format | [awv-meldepflichten.md](docs/stufe-4-international/awv-meldepflichten.md) | draft |
| Sanktionsprüfung: SDN-Listen, EU-Sanktionen, OFAC | [sanktionspruefung-azv.md](docs/stufe-4-international/sanktionspruefung-azv.md) | draft |

---

## Stufe 5 — Compliance, Regulierung & Risiko `Spielregeln`

> *"Was sind die Spielregeln?"*

### AML & KYC

| Thema | Dokument | Status |
|---|---|---|
| Anti-Money-Laundering (AML) Grundlagen | [aml-grundlagen.md](docs/stufe-5-compliance/aml-grundlagen.md) | draft |
| KYC, Customer Due Diligence (CDD) & Enhanced Due Diligence (EDD) | [kyc-cdd-edd.md](docs/stufe-5-compliance/kyc-cdd-edd.md) | draft |
| Verdachtsmeldungen (STR/SAR) — Pflichten & Prozesse | [verdachtsmeldungen.md](docs/stufe-5-compliance/verdachtsmeldungen.md) | draft |

### Sanktionen & Screening

| Thema | Dokument | Status |
|---|---|---|
| Sanktionslisten-Screening: EU, OFAC, UN, HMT | [sanktionslisten-screening.md](docs/stufe-5-compliance/sanktionslisten-screening.md) | draft |

### Regulatorisches Umfeld

| Thema | Dokument | Status |
|---|---|---|
| ZAG & BaFin-Lizenztypen (Zahlungsinstitut, E-Geld-Institut) | [zag-bafin-lizenztypen.md](docs/stufe-5-compliance/zag-bafin-lizenztypen.md) | draft |
| MiCA (Crypto-Asset-Regulierung) — Schnittstelle zu ZV | [mica-crypto-schnittstelle.md](docs/stufe-5-compliance/mica-crypto-schnittstelle.md) | draft |
| DORA & DSGVO im Zahlungsverkehr | [dora-dsgvo-zahlungsverkehr.md](docs/stufe-5-compliance/dora-dsgvo-zahlungsverkehr.md) | draft |

---

## Stufe 6 — Modern Payment Technologies `Zukunft`

> *"Was kommt als nächstes?"*

### Neue Zahlungswege

| Thema | Dokument | Status |
|---|---|---|
| Open Banking & APIs (PSD2-Schnittstellen, Berlin Group) | [open-banking-apis.md](docs/stufe-6-modern/open-banking-apis.md) | draft |
| Request to Pay (R2P) | [request-to-pay.md](docs/stufe-6-modern/request-to-pay.md) | draft |
| Digitaler Euro (CBDC — Central Bank Digital Currency) | [digitaler-euro-cbdc.md](docs/stufe-6-modern/digitaler-euro-cbdc.md) | draft |
| Wallet-Systeme (Apple Pay, Google Pay) — Technik | [wallet-systeme.md](docs/stufe-6-modern/wallet-systeme.md) | draft |
| Buy Now Pay Later (BNPL) — Struktur & Regulierung | [bnpl-struktur.md](docs/stufe-6-modern/bnpl-struktur.md) | draft |

### Bitcoin & Lightning-Netzwerk

| Thema | Dokument | Status |
|---|---|---|
| Bitcoin als Zahlungsnetz | [bitcoin-zahlungsnetz.md](docs/stufe-6-modern/bitcoin-zahlungsnetz.md) | draft |
| Lightning Network (Layer-2 Zahlungskanäle) | [lightning-network.md](docs/stufe-6-modern/lightning-network.md) | draft |
| Taproot & Taproot Assets | [taproot-taproot-assets.md](docs/stufe-6-modern/taproot-taproot-assets.md) | draft |

### Krypto & DeFi-Schnittstelle

| Thema | Dokument | Status |
|---|---|---|
| Stablecoins als Zahlungsmittel | [stablecoins-als-zahlungsmittel.md](docs/stufe-6-modern/stablecoins-als-zahlungsmittel.md) | draft |
| Blockchain-Settlement (Stellar, Ripple/XRP) | [blockchain-settlement.md](docs/stufe-6-modern/blockchain-settlement.md) | draft |
| EVM & Smart Contract Payments | [evm-smart-contract-payments.md](docs/stufe-6-modern/evm-smart-contract-payments.md) | draft |
| Layer-2 Skalierungslösungen (Optimism, Arbitrum, Base) | [layer2-skalierungsloesungen.md](docs/stufe-6-modern/layer2-skalierungsloesungen.md) | draft |
| RWA-Tokenisierung im Zahlungsverkehr | [rwa-tokenisierung.md](docs/stufe-6-modern/rwa-tokenisierung.md) | draft |

### Institutionelle DLT & Tokenisierung

| Thema | Dokument | Status |
|---|---|---|
| Tokenisierte Bankeinlagen (JPMorgan Onyx, RLN) | [tokenisierte-bankeinlagen.md](docs/stufe-6-modern/tokenisierte-bankeinlagen.md) | draft |
| Wholesale CBDC & DLT-Interbanken-Settlement | [wholesale-cbdc-dlt.md](docs/stufe-6-modern/wholesale-cbdc-dlt.md) | draft |

### Technologie & Innovation

| Thema | Dokument | Status |
|---|---|---|
| ISO 20022 — Vollmigration & Datenreichtum | [iso20022-vollmigration.md](docs/stufe-6-modern/iso20022-vollmigration.md) | draft |
| KI im Fraud Detection & AML | [ai-fraud-detection.md](docs/stufe-6-modern/ai-fraud-detection.md) | draft |

---

## Stufe 7 — Experten-Level `Deep Dives`

> *"Deep Dives für Spezialisten"*

### Deep Dives

| Thema | Dokument | Status |
|---|---|---|
| Intraday-Liquiditätsmanagement in RTGS-Systemen | [intraday-liquiditaet.md](docs/stufe-7-experten/intraday-liquiditaet.md) | draft |
| Gridlock Resolution (Verklemmung im Netting) | [gridlock-resolution.md](docs/stufe-7-experten/gridlock-resolution.md) | draft |
| Herstatt-Risiko & Abwicklungsrisiko (Geschichte & Gegenwart) | [herstatt-risiko.md](docs/stufe-7-experten/herstatt-risiko.md) | draft |
| TARGET2-Salden — Wirtschaftspolitische Debatte | [target2-salden-politisch.md](docs/stufe-7-experten/target2-salden-politisch.md) | draft |
| Zahlungsverkehrsstatistiken & BIS CPMI Red Book | [cpmi-red-book.md](docs/stufe-7-experten/cpmi-red-book.md) | draft |

### Marktstruktur & Strategie

| Thema | Dokument | Status |
|---|---|---|
| Payment-Strategie von Banken (Eigenleistung vs. Outsourcing) | [payment-strategie-banken.md](docs/stufe-7-experten/payment-strategie-banken.md) | draft |
| Processing-Anbieter: Worldline, FIS, Nexi | [processing-anbieter.md](docs/stufe-7-experten/processing-anbieter.md) | draft |
| Kartenorganisationen: Interchange, Vier-Parteien-Modell | [kartenorganisationen-interchange.md](docs/stufe-7-experten/kartenorganisationen-interchange.md) | draft |
| Fintech-Geschäftsmodelle (Wise, Revolut, Stripe) | [fintech-geschaeftsmodelle.md](docs/stufe-7-experten/fintech-geschaeftsmodelle.md) | draft |

---

## Empfohlene Lernpfade

| Zielgruppe | Lernpfad | URL |
|---|---|---|
| **Einsteiger** | Stufe 1 → 2 → 3 | `quiz.html?path=einsteiger` |
| **Bankpraktiker (ZV)** | Stufe 3 → 4 → 7 | `quiz.html?path=bankpraktiker` |
| **Compliance-Fokus** | Stufe 4 → 5 | `quiz.html?path=compliance` |
| **Fintech / Tech** | Stufe 2 → 6 → 7 | `quiz.html?path=fintech` |
| **ISO 20022 Spezialist** | Stufe 2 → 3 → 4 → 6 | `quiz.html?path=iso20022` |
| **Infrastruktur & Systeme** | Stufe 1 → 3 → 4 → 7 | `quiz.html?path=infrastruktur` |
| **Digitale Payments** | Stufe 1 → 2 → 6 | `quiz.html?path=digital` |
| **Vollständiger Weg** | Stufe 1–7 | `index.html` |

> **Tipp:** Begleite das Lernen mit **echten Transaktionsbeispielen** — eigene
> SEPA-Überweisungen analysieren, SWIFT-Nachrichten lesen, Bundesbank-Statistiken
> auswerten. Theorie ohne Praxisbezug bleibt abstrakt.

---

## Repository-Struktur

```
/
├── index.html              # Interaktive Roadmap (Einstiegspunkt)
├── viewer.html             # Markdown-Viewer mit Mermaid-Diagrammen
├── quiz.html               # Interaktives Quiz (3 Typen, alle Stufen)
├── README.md               # Diese Datei
│
├── assets/
│   ├── css/
│   │   ├── roadmap.css     # Design-System (Custom Properties, Responsive)
│   │   └── quiz.css        # Quiz-spezifische Styles
│   └── js/
│       ├── roadmap-data.js # Zentrale Datenquelle (71 Themen, 8 Lernpfade)
│       ├── renderer.js     # Roadmap-Rendering (vanilla JS, kein Framework)
│       └── quiz-engine.js  # Quiz-Parser & Engine (kein Build-Schritt)
│
└── docs/
    ├── stufe-1-fundamentals/   # 12 Dokumente
    ├── stufe-2-inland/         #  8 Dokumente
    ├── stufe-3-europa/         #  9 Dokumente
    ├── stufe-4-international/  #  9 Dokumente
    ├── stufe-5-compliance/     #  7 Dokumente
    ├── stufe-6-modern/         # 17 Dokumente
    └── stufe-7-experten/       #  9 Dokumente
```

**Technischer Stack:** Vanilla HTML/CSS/ES Modules — kein Framework, kein Build-Schritt,
keine npm-Dependencies. Wird statisch über jeden HTTP-Server ausgeliefert.

Jedes Themen-Dokument folgt dem gleichen Template:
**Lernziel → Einordnung → Inhalt → Ablauf/Diagramm → Häufige Missverständnisse
→ Querverweise → Quellen → Verständnisfragen**

---

## Lernressourcen

| Kategorie | Ressource |
|---|---|
| **Bücher** | *Handbuch Zahlungsverkehr* (Hartmann/Maaßen); *Payment Systems in the U.S.* (Benson/Loftesness) |
| **Regulatoren** | [bundesbank.de](https://www.bundesbank.de), [ecb.europa.eu](https://www.ecb.europa.eu), [eba.europa.eu](https://www.eba.europa.eu), [bis.org](https://www.bis.org) |
| **SWIFT** | [swift.com/standards](https://www.swift.com/standards), MyStandards-Portal |
| **EPC (SEPA)** | [europeanpaymentscouncil.eu](https://www.europeanpaymentscouncil.eu) — Rulebooks & Guidelines |
| **BIS Statistiken** | [BIS CPMI Red Book](https://www.bis.org/cpmi/publ/d234.htm) — Zahlungsverkehrsstatistiken |
| **Regulierung** | [EUR-Lex](https://eur-lex.europa.eu) — EU-Verordnungen und Richtlinien im Volltext |
| **Zertifizierungen** | AFP (Certified Treasury Professional), CAMS (AML), EBA-Clearing-Trainings |
| **Newsletter** | Finextra, The Paypers, Payment Expert |

---

## Qualitätsstandard

Alle Dokumente in diesem Repository erfüllen folgende Mindestanforderungen:

- Min. **3 unabhängige, autoritative Quellen** (Zentralbanken, Regulatoren, Fachliteratur)
- **Aktuelle Regulierungsstände** (keine Inhalte älter als 3 Jahre ohne Hinweis)
- **Mermaid-Diagramme** für alle Prozess- und Ablaufthemen
- **Explizite Lernziele** und **5 Verständnisfragen** in jedem Dokument
- **Kritische Reflexion** von Missverständnissen und Fallstricken
- Sprache: **Deutsch**, präzises Fachvokabular

---

*Erstellt: 2026-03-20 | Aktualisiert: 2026-04-15 | Status: v0.2.0 | Lizenz: MIT*
