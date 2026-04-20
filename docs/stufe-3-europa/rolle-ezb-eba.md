---
title: "Rolle von EZB und EBA im Zahlungsverkehr"
stufe: 3
kategorie: "Europäischer Zahlungsverkehr"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "EZB: Oversight Framework für Zahlungssysteme"
  - "EBA: Regulatory role in payment services"
  - "EU-Verordnung 1093/2010 (EBA-Gründungsverordnung)"
verwandte_themen:
  - "../stufe-1-fundamentals/rolle-zentralbanken.md"
  - "psd2-psd3.md"
  - "../stufe-5-compliance/zag-bafin-lizenztypen.md"
---

# Rolle von EZB und EBA im Zahlungsverkehr

## Lernziel

> - Doppelrolle der EZB (Betreiberin + Aufseherin) präzise erläutern.
> - EBA (EU-Behörde) klar von EBA Clearing (privatrechtlich) abgrenzen.
> - Zusammenspiel EZB – EBA – BaFin bei PSD2 erklären.

## Einordnung

Die Verwechslung von EZB, EBA und EBA Clearing ist in der Praxis häufig. Dieses Dokument klärt die Rollen, Kompetenzen und das Zusammenspiel der Institutionen.

## Inhalt

### Institutionenüberblick

```mermaid
graph TD
    EZB[EZB / Eurosystem<br/>Zentralbank] --> B1[Betreibt T2, TIPS, T2S]
    EZB --> B2[Beaufsichtigt EURO1, STEP2, MasterCard<br/>Eurosystem Oversight Framework]

    EBA[EBA — European Banking Authority<br/>EU-Regulierungsbehörde, Paris] --> C1[Entwickelt RTS für PSD2<br/>z.B. SCA-RTS EU 2018/389]
    EBA --> C2[Führt EU-Register Zahlungslizenzen<br/>Q&A zu PSD2]

    EBA_CL[EBA Clearing S.A.S.<br/>Privatunternehmen der Banken] --> D1[Betreibt STEP2, EURO1, RT1]

    BaFin[BaFin<br/>Deutsche NCA] --> E1[Erteilt Zahlungslizenzen ZAG<br/>Beaufsichtigt deutsche Institute]
```

### EZB — Doppelrolle

**1. Betreiberin:** T2 (RTGS), TIPS (Instant), T2S (Wertpapiere), ECMS (Collateral)

**2. Aufseherin (Oversight):**
- **Direkte Aufsicht:** EURO1, STEP2, CORE (FR), MasterCard
- **Kooperative Aufsicht:** Visa, SWIFT (gemeinsam mit G10-Zentralbanken)
- **Selbstaufsicht:** T2, TIPS, T2S (konzeptionelles Spannungsfeld)

Rechtsgrundlage: AEUV Art. 127(2), Eurosystem PISA Framework, BIS PFMIs (24 Prinzipien).

### EBA vs. EBA Clearing

| Merkmal | EBA (European Banking Authority) | EBA Clearing S.A.S. |
|---|---|---|
| Art | EU-Regulierungsbehörde | Privatrechtlich |
| Sitz | Paris | Paris |
| Eigentümer | EU | ~50 europäische Großbanken |
| Funktion | Macht Regeln (RTS, Guidelines) | Verarbeitet Zahlungen |
| Zahlungssysteme | Keine | STEP2, EURO1, RT1 |

Der Name „EBA Clearing" stammt historisch von der Gründerorganisation „Euro Banking Association".

### Zusammenspiel bei PSD2

1. EU-Kommission → Entwurf PSD2
2. EU-Parlament + Rat → Verabschiedung
3. **EBA** → entwickelt bindende RTS (SCA, API-Standards)
4. EU-Kommission → formelle Verabschiedung der RTS
5. Mitgliedsstaaten → Umsetzung (Deutschland: ZAG)
6. **BaFin** → Lizenzierung und laufende Aufsicht nationaler Institute

## Häufige Missverständnisse

**„Die EBA beaufsichtigt TARGET2."** T2/TARGET2 wird von der EZB betrieben und selbst beaufsichtigt. Die EBA hat keine Aufsichtsfunktion über T2.

**„Die EBA erlässt Zahlungslizenzen."** Die EBA führt nur ein Register aller national erteilten Lizenzen. Die Lizenzerteilung liegt bei den nationalen Behörden — in Deutschland bei der BaFin.

## Querverweise

- Voraussetzung: [Rolle der Zentralbanken](../stufe-1-fundamentals/rolle-zentralbanken.md)
- Vertiefung: [PSD2 und PSD3](psd2-psd3.md), [ZAG und BaFin-Lizenztypen](../stufe-5-compliance/zag-bafin-lizenztypen.md)
- Verwandte Themen: [STEP2 und EURO1](../stufe-2-inland/step2-euro1.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EZB: Eurosystem Oversight Framework](https://www.ecb.europa.eu/paym/pol/oversight/html/index.en.html) | EZB-Dokumentation | ⭐⭐⭐⭐⭐ |
| [BIS PFMIs](https://www.bis.org/cpmi/publ/d101a.htm) | Internationaler Standard | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Erklären Sie die Doppelrolle der EZB als Betreiberin und Aufseherin — welches konzeptionelle Spannungsfeld entsteht?
2. Was ist der Unterschied zwischen EBA (European Banking Authority) und EBA Clearing?
3. Welche Rolle spielt die EBA bei der PSD2-Regulierung, und was macht die BaFin?
