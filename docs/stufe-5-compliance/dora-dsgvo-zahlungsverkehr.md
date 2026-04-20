---
title: "DORA und DSGVO im Zahlungsverkehr"
stufe: 5
kategorie: "Compliance & Regulierung"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "Verordnung (EU) 2022/2554 — Digital Operational Resilience Act (DORA)"
  - "Verordnung (EU) 2016/679 — Datenschutz-Grundverordnung (DSGVO)"
  - "BaFin Rundschreiben 01/2025 (BA) — DORA-Umsetzungshinweise"
verwandte_themen:
  - "./zag-bafin-lizenztypen.md"
  - "./kyc-cdd-edd.md"
  - "./mica-crypto-schnittstelle.md"
---

# DORA und DSGVO im Zahlungsverkehr

## Lernziel

> - DORA-Anwendungsbereich und die fünf Säulen des ICT-Risikomanagement-Frameworks beschreiben.
> - Meldefristen für wesentliche IKT-Vorfälle (4h/72h/1 Monat) kennen.
> - Spannungsfeld DSGVO-Datensparsamkeit vs. AML-Dokumentationspflichten (§ 8 GwG) erklären.

## Einordnung

DORA (EU 2022/2554) gilt seit 17. Januar 2025 für alle Finanzunternehmen — einschließlich Zahlungsinstitute und E-Geld-Institute. DSGVO ergänzt als horizontales Datenschutzrecht.

## Inhalt

### DORA — Anwendungsbereich

Gilt für: Kreditinstitute, ZI, E-Geld-Institute, Wertpapierfirmen, Versicherungen, CASPs nach MiCA, **kritische IKT-Drittdienstleister** (Cloud-Hyperscaler AWS/Azure/GCP unter direkter ESA-Aufsicht). Kleinstunternehmen erhalten Erleichterungen (Art. 4 DORA).

### Fünf Säulen DORA

| Säule | Artikel | Inhalt |
|---|---|---|
| 1 Governance | Art. 5–6 | Leitungsorgan trägt Gesamtverantwortung, IKT-Weiterbildung |
| 2 IKT-Risikomanagement | Art. 6–10 | Identifizierung, Schutz, Erkennung, Reaktion/Wiederherstellung |
| 3 Vorfallsmanagement | Art. 17–23 | Meldepflichten wesentlicher IKT-Vorfälle |
| 4 Resilienztests | Art. 24–27 | Jährliche Tests + TLPT alle 3 Jahre |
| 5 Drittparteienrisiko | Art. 28–44 | Register + Vertragsklauseln für IKT-Anbieter |

### Meldefristen wesentliche IKT-Vorfälle (Art. 19 DORA)

| Meldung | Frist | Inhalt |
|---|---|---|
| Erstmeldung | 4 Stunden nach Klassifizierung / max. 24 Stunden | Erste Einschätzung + Auswirkung |
| Zwischenbericht | 72 Stunden | Aktueller Stand, Maßnahmen |
| Abschlussbericht | 1 Monat nach Schließung | Root Cause, Lessons Learned |

**Meldestelle DE:** BaFin. Klassifizierungskriterien: Anzahl betroffener Kunden, Dauer, geografische Verbreitung, Kritikalität der Dienste.

### DSGVO im Zahlungsverkehr

| Prinzip | Art. DSGVO | Anwendung |
|---|---|---|
| Zweckbindung | Art. 5 Abs. 1 lit. b | Zahlungsdaten ≠ Marketingprofile |
| Datensparsamkeit | Art. 5 Abs. 1 lit. c | Nur notwendige Transaktionsdaten |
| Speicherbegrenzung | Art. 5 Abs. 1 lit. e | Löschkonzept nach Zweckerfüllung |
| Rechtsgrundlage | Art. 6 | Vertragserfüllung (lit. b), gesetzliche Pflicht (lit. c) |

**Sensible Zahlungsdaten:** Apotheken-Überweisung → Gesundheit; Kirchensteuer → Religion; Parteispende → politische Überzeugung — können Art. 9 DSGVO (besondere Kategorien) berühren.

### Spannungsfeld DSGVO vs. § 8 GwG

**§ 8 GwG:** 5-jährige Aufbewahrungspflicht für KYC-Unterlagen, Transaktionsbelege, Verdachtsmeldungsunterlagen.

**DSGVO Art. 5 Abs. 1 lit. e:** Speicherbegrenzung — nur so lange wie nötig.

**Auflösung:** Art. 6 Abs. 1 lit. c DSGVO (gesetzliche Pflicht als Rechtsgrundlage) ermöglicht AML-Aufbewahrung für den gesetzlichen Mindestzeitraum. Nach Ablauf der 5-Jahres-Frist → Löschpflicht (sofern kein laufendes Ermittlungsverfahren). Kunden über AML-Aufbewahrungspflicht in Datenschutzerklärung informieren (Art. 13 DSGVO).

## Ablauf / Prozess

```mermaid
flowchart TD
    A([IKT-Asset im<br/>Zahlungsverkehr]) --> B[Inventarisierung<br/>Art. 8 DORA]
    B --> C[Risikobewertung<br/>Art. 6 DORA]
    C --> D[Schutzmaßnahmen<br/>Verschlüsselung, Zugangskontrollen<br/>Art. 9 DORA]
    D --> E[Monitoring<br/>Anomalie-Erkennung<br/>Art. 10 DORA]
    E --> F{IKT-Vorfall?}
    F -->|Nein| G[Jährliche Tests<br/>Art. 24 DORA]
    G --> E
    F -->|Ja| H[Klassifizierung<br/>Art. 18 DORA]
    H --> I{Wesentlicher<br/>Vorfall?}
    I -->|Nein| J[Internes Incident-Management]
    I -->|Ja| K[Erstmeldung BaFin<br/>4h / max. 24 Std.]
    K --> L[Zwischenbericht<br/>72 Std.]
    L --> M[BCP / DRP aktivieren<br/>Art. 11 DORA]
    M --> N[Abschlussbericht<br/>1 Monat]
    N --> O[Post-Incident-Analyse<br/>Art. 13 DORA]
```

## Häufige Missverständnisse

**„DORA gilt nur für Banken — kleinere ZI sind ausgenommen."** Art. 2 DORA nennt ZI und E-Geld-Institute explizit. Das Verhältnismäßigkeitsprinzip (Art. 4) gewährt Erleichterungen für Kleinstunternehmen, aber keine pauschale Ausnahme.

**„DORA-Meldungen und DSGVO-Datenpannen-Meldungen sind dasselbe."** DSGVO Art. 33: Datenpannen → Landesdatenschutzbehörde, 72 Stunden. DORA Art. 19: Wesentliche IKT-Vorfälle → BaFin, Erstmeldung 4/24 Stunden. Ein Ransomware-Angriff kann beide auslösen.

## Querverweise

- Voraussetzung: [ZAG und BaFin-Lizenztypen](./zag-bafin-lizenztypen.md)
- Vertiefung: [MiCA und Schnittstelle zum Zahlungsverkehr](./mica-crypto-schnittstelle.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [Verordnung (EU) 2022/2554 — DORA](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32022R2554) | EU-Verordnung | ⭐⭐⭐⭐⭐ |
| [Verordnung (EU) 2016/679 — DSGVO](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32016R0679) | EU-Verordnung | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Welche fünf Säulen hat DORA, und welche Meldefristen gelten für wesentliche IKT-Vorfälle?
2. Erläutern Sie das Spannungsfeld zwischen § 8 GwG und Art. 5 Abs. 1 lit. e DSGVO — und wie es aufgelöst wird.
3. Ein Ransomware-Angriff legt die Zahlungsverarbeitung für 6 Stunden lahm. Welche Meldepflichten (DORA und/oder DSGVO) werden ausgelöst?
