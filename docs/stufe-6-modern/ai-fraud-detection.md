---
title: "KI im Fraud Detection & AML"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "EBA Guidelines on ICT and Security Risk Management (EBA/GL/2019/04)"
  - "BIS Innovation Hub – Artificial Intelligence and Machine Learning in Central Banking (2021)"
verwandte_themen:
  - "./iso20022-vollmigration.md"
  - "./bnpl-struktur.md"
---

# KI im Fraud Detection & AML

## Lernziel

> - Regelbasierte vs. ML-basierte Fraud-Detection-Systeme hinsichtlich False-Positive-Rate und Skalierbarkeit vergleichen.
> - Echtzeit-Anforderungen für SCT-Inst.-Scoring (< 100 ms) und typische Systemarchitektur beschreiben.
> - DSGVO Art. 22 (automatisierte Entscheidungen) und XAI-Methoden (SHAP) erklären.

## Einordnung

Klassische Regelwerke liefern 95–99 % False-Positive-Rate bei AML-Monitoring. ML reduziert dies um 30–60 % — aber erfordert Explainability (XAI) für DSGVO-Compliance und regulatorische Auditierbarkeit.

## Inhalt

### Regelbasiert vs. ML

| Merkmal | Regelbasiert | ML (Supervised/Unsupervised) |
|---|---|---|
| Erklärbarkeit | Vollständig | Black Box (ohne XAI) |
| Anpassung an neue Betrugstypen | Sofort (Regeländerung) | Retraining erforderlich |
| False-Positive-Rate | Hoch | 30–60 % geringer |
| Class Imbalance (0,1 % Fraud) | Kein Problem | SMOTE / Cost-Sensitive nötig |

**Graph Neural Networks (GNN):** Erkennen Geldwäsche-Netzwerkmuster (Layering, Mule-Accounts) über Transaktionsgraphen — rechenintensiv, daher Batch-Modus (nicht Echtzeit).

### Feature Engineering (Auswahl)

| Kategorie | Beispiele |
|---|---|
| Velocity Checks | Anzahl Tx in 1h/24h, Summe 24h, neue Empfänger 7 Tage |
| Gerät / Kanal | Device-ID, IP, Geolocation, User-Agent |
| Historisches Verhalten | Abweichung vom 30-Tage-Durchschnitt, unbekannter Merchant-Typ |
| Netzwerk | Empfänger-Account-Alter, Verbindungen zu Betrugsfällen |

**SCT-Inst.-Anforderung:** < 100 ms Latenz (Ziel < 50 ms), 99,999 % Verfügbarkeit, tausende TPS. Architektur: **In-Memory Feature Store** (Redis/Flink) + leichte Modelle (Gradient Boosting) in Echtzeit; schwere GNN im Batch-Modus.

### DSGVO Art. 22 & XAI

**Art. 22:** Betroffene dürfen nicht ausschließlich automatisierten Entscheidungen mit erheblicher Wirkung unterliegen → Kontozugangssperrung durch Black-Box-Score allein problematisch.

**XAI-Methoden:** **SHAP** (SHapley Additive exPlanations) erklärt Feature-Beiträge je Entscheidung: „Velocity (+0.35), unbekannte IP (+0.28), Betrag abweichend (+0.15)". **LIME:** lokale lineare Approximation.

## Ablauf / Prozess

```mermaid
flowchart TD
    TX["Eingehende Transaktion"]
    FE["Feature Extraction (< 10ms)\nVelocity, Device, History"]
    STORE["Feature Store (Redis/Flink)"]
    SCORE["ML-Scoring Engine (< 30ms)"]
    THRESH{Score > Threshold?}
    BLOCK["Automatische Ablehnung\n(Hard Block > 0.95)"]
    REVIEW["Manuelle Prüfung\n(Soft Flag 0.7–0.95)"]
    PASS["Transaktion genehmigt\n(< 0.7)"]
    XAI["XAI-Erklärung (SHAP)"]

    TX --> FE
    STORE --> FE
    FE --> SCORE
    SCORE --> THRESH
    THRESH -->|Hard Block| BLOCK
    THRESH -->|Soft Flag| REVIEW
    THRESH -->|Kein Verdacht| PASS
    BLOCK --> XAI
    REVIEW --> XAI
```

## Häufige Missverständnisse

**„KI ersetzt menschliche Analysten vollständig."** DSGVO Art. 22 verlangt menschliche Überprüfbarkeit bei schwerwiegenden Konsequenzen. ML automatisiert offensichtliche Fälle — Analysten bearbeiten komplexere.

**„Ein ML-Modell mit niedriger FPR ist immer besser als ein Regelwerk."** Concept Drift: Betrüger adaptieren ihr Verhalten, das Modell verliert Präzision. Regelwerke reagieren sofort; ML muss neu trainiert werden.

## Querverweise

- Vertiefung: [ISO 20022 Datenreichtum](./iso20022-vollmigration.md)
- Verwandte Themen: [BNPL und Kreditrisiko](./bnpl-struktur.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EBA Guidelines on ICT Security (2019)](https://www.eba.europa.eu/regulation-and-policy/internal-governance/guidelines-on-ict-and-security-risk-management) | EBA-Leitlinie | ⭐⭐⭐⭐⭐ |
| [FATF – AI use in AML/CFT (2021)](https://www.fatf-gafi.org/publications/fatfrecommendations/documents/stocktake-ai-aml-cft.html) | FATF-Bericht | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Erkläre den FPR/FNR-Trade-off: Was sind die Kosten eines zu niedrigen vs. zu hohen Scoring-Schwellenwerts?
2. Welche Latenz-Anforderung stellt SCT Inst. an ein Fraud-Scoring-System, und wie ermöglicht ein Feature Store deren Einhaltung?
3. Was schreibt DSGVO Art. 22 für automatisierte Entscheidungen vor, und welche Konsequenzen hat das für automatische Zahlungssperrungen?
