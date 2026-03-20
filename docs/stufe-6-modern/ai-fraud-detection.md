---
title: "KI im Fraud Detection & AML"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "EBA Guidelines on ICT and Security Risk Management (EBA/GL/2019/04)"
  - "BIS Innovation Hub – Artificial Intelligence and Machine Learning in Central Banking (2021)"
  - "Europol – Internet Organised Crime Threat Assessment (IOCTA) 2023"
verwandte_themen:
  - "./iso20022-vollmigration.md"
  - "./open-banking-apis.md"
  - "./bnpl-struktur.md"
---

# KI im Fraud Detection & AML

## Lernziel

> - Regelbasierte Fraud-Detection-Systeme von ML-basierten Ansätzen konzeptionell und hinsichtlich
>   Performance (False-Positive-Rate, Skalierbarkeit) vergleichen.
> - Die wichtigsten ML-Methoden im Zahlungsverkehrs-Fraud (Supervised Learning, Unsupervised Learning,
>   Graph Neural Networks) beschreiben und typische Feature-Engineering-Merkmale benennen.
> - Die Echtzeit-Anforderungen (< 100 ms) für SCT-Inst.-Scoring und typische Systemarchitekturen
>   erläutern.
> - Das Explainability-Problem (XAI) in regulierten Umgebungen und die Anforderungen nach DSGVO Art. 22
>   darstellen.

## Einordnung

Fraud Detection und Anti-Money-Laundering (AML) sind seit Jahrzehnten Kernaufgaben im Zahlungsverkehr.
Klassische regelbasierte Systeme stoßen jedoch bei modernem Zahlungsbetrug an Grenzen: Betrüger
adaptieren ihr Verhalten schnell, Regelwerke veralten, und die False-Positive-Rate bei AML-Screening
liegt bei manchen Instituten bei über 95 % (d. h. 95 % aller Alarme sind harmlose Transaktionen).
Machine Learning bietet die Möglichkeit, aus historischen Daten Muster zu lernen, neue Betrugsvarianten
zu erkennen und die False-Positive-Rate signifikant zu reduzieren. Die regulatorischen Anforderungen
nach DSGVO, PSD2 und EBA-Leitlinien setzen dabei Grenzen für vollständig automatisierte Entscheidungen
ohne menschliche Überprüfung.

## Inhalt

### Regelbasiert vs. Machine Learning: Systemvergleich

**Regelbasierte Systeme:**
Explizite If-Then-Regeln, manuell von Experten gepflegt. Beispiel: "Wenn Transaktionsbetrag > 10.000 EUR
UND Land = Hochrisikoland UND Uhrzeit = 02:00–04:00 Uhr → Alert". Vorteile: Vollständig erklärbar,
einfach auditierbar, sofortige Anpassbarkeit durch Regeländerung. Nachteile: Skaliert schlecht,
hohe False-Positive-Rate, reagiert langsam auf neue Betrugstypen.

**Machine-Learning-Systeme:**
Lernen Muster aus historischen Transaktionsdaten (mit Labels: Fraud/kein Fraud). Kann komplexe,
nicht-lineare Muster erkennen, die Regelwerke nicht erfassen. Nachteile: "Black Box"-Charakter,
erfordert große Trainingsdatenmengen, Bias durch historische Daten möglich.

**Hybride Ansätze (Best Practice):**
In der Praxis kombinieren führende Institute beide Ansätze: ML-Score als ein Feature unter vielen,
Regelwerke für regulatorisch erzwungene Prüfungen (z. B. Sanktionslisten), menschliche Analysten
für komplexe Fälle.

### ML-Ansätze im Fraud Detection

**Supervised Learning (Klassifikation):**
Trainiert auf historischen Transaktionen mit bekanntem Ergebnis (fraud/legit). Algorithmen:
Random Forest, Gradient Boosting (XGBoost, LightGBM), Deep Neural Networks. Output: Fraud-
Wahrscheinlichkeit (Score 0–1). Problem: Class Imbalance (typisch 0,1–1 % Fraud-Rate) → Oversampling
(SMOTE), Cost-Sensitive Learning notwendig.

**Unsupervised Learning (Anomalieerkennung):**
Kein Label notwendig – erkennt Abweichungen vom "normalen" Transaktionsverhalten. Algorithmen:
Isolation Forest, Autoencoder, Local Outlier Factor. Vorteil: Erkennt unbekannte Betrugstypen
(Zero-Day-Fraud). Nachteil: Hohe False-Positive-Rate – jede statistische Anomalie ist verdächtig.
Einsatz: Erstverdacht, Eingangsfilter für manuelles Review.

**Graph Neural Networks (GNN) und Netzwerkanalyse:**
Betrug hinterlässt oft Strukturen in Transaktionsgraphen (z. B. Geldwäsche-Layering-Muster,
Mule-Account-Netzwerke). GNN analysieren nicht nur die einzelne Transaktion, sondern die Beziehungen
zwischen Accounts, Geräten und Zahlungsempfängern. Besonders wertvoll für AML-Transaction-Monitoring
und Identifikation von Geldwäschenetzwerken. Rechenintensiv – eher im Batch-Modus als Echtzeit.

### Feature Engineering im Zahlungsverkehr

Feature Engineering – die Auswahl und Konstruktion von Eingabemerkmalen für ML-Modelle – ist im
Zahlungsverkehr besonders wichtig:

| Feature-Kategorie | Beispiele |
|---|---|
| Transaktionsdaten | Betrag, Währung, Uhrzeit, Wochentag, Kanal (Online/POS) |
| Velocity Checks | Anzahl Tx in letzten 1/5/24 Stunden, Summe in 24h, neue Empfänger in 7 Tagen |
| Geräte-Fingerabdruck | Device-ID, IP-Adresse, Geolocation, User-Agent, Browserfingerprint |
| Historisches Verhalten | Abweichung vom 30-Tage-Durchschnittsbetrag, unbekannter Merchant-Typ |
| Kontokontext | Alter des Kontos, Verifizierungsstatus, bisherige Chargebacks |
| Netzwerkmerkmale | Empfänger-Account-Alter, Verbindungen zu bekannten Betrugsfällen |

**Velocity Checks** sind besonders wichtig: Bei Card-Not-Present-Fraud werden gestohlene Daten
oft in kurzer Zeit für viele kleine Transaktionen genutzt. Hohe Transaktionsfrequenz in kurzem
Zeitfenster ist ein starkes Signal.

### Echtzeit-Scoring für SCT Inst.

SEPA Instant Credit Transfer (SCT Inst.) erfordert Settlement in unter 10 Sekunden. Das
Fraud-Scoring muss daher in Echtzeit erfolgen:

**Anforderungen:**
- Latenz: < 100 ms (Gesamtprozesszeit inkl. Netzwerk) – typischer Benchmark ist < 50 ms
- Verfügbarkeit: 99,999 % (Five Nines) – 24/7/365 Betrieb
- Durchsatz: Tausende Transaktionen pro Sekunde (Spitzenlast Weihnachten, Black Friday)

**Architektonische Lösung:**
- In-Memory-Feature-Store (Redis, Apache Flink) für Velocity-Features in Echtzeit
- Pre-computed Features für historische Aggregate (Batch-Processing)
- Leichte Modelle für Echtzeit (Gradient Boosting, flache Neural Nets) – keine tiefen Netze
- Schwere GNN-Analysen im Batch-Modus nachgelagert (nicht blockendes Review)
- A/B-Testing-Infrastruktur für kontinuierliches Modell-Monitoring

### AML Transaction Monitoring: Das False-Positive-Problem

AML Transaction Monitoring ist regulatorisch verpflichtend (5. EU-Geldwäscherichtlinie, AMLD5).
Klassische Systeme (Actimize, Temenos) nutzen Regelwerke mit Schwellenwerten.

**Das Problem:**
Regelbasiertes AML erzeugt bei vielen Instituten eine False-Positive-Rate von 95–99 %. Das
bedeutet: Fast alle Alarme sind unbegründet. Compliance-Teams verbringen den Großteil der Zeit mit
der Bearbeitung harmloser Alerts – manuelle Kapazitätsverschwendung, Mitarbeiter-Burnout.

**ML-Verbesserung:**
ML-basiertes AML-Screening kann die False-Positive-Rate um 30–60 % reduzieren durch:
- Kontextualisierung: Ist diese "ungewöhnliche" Transaktion für diesen Kunden tatsächlich
  ungewöhnlich, oder entspricht sie historischem Verhalten?
- Peer-Group-Analyse: Vergleich mit ähnlichen Kunden (gleiche Branche, ähnliches Profil)
- Netzwerkanalyse: Erkennung von Layering-Mustern über mehrere Accounts

### Explainability (XAI) und DSGVO Art. 22

**Das Explainability-Problem:**
Komplexe ML-Modelle (Deep Neural Networks, Ensembles) sind "Black Boxes": Warum wurde eine
Transaktion als Fraud eingestuft? Die Entscheidung ist nicht trivial erklärbar – problematisch
in regulierten Umgebungen.

**DSGVO Art. 22 – Automatisierte Entscheidungen:**
Betroffene haben das Recht, nicht ausschließlich einer automatisierten Entscheidung unterworfen
zu sein, die ihnen gegenüber rechtliche Wirkung entfaltet oder sie in ähnlicher Weise erheblich
beeinträchtigt. Konsequenz: Kontozugangssperrung oder Zahlungsablehnung auf Basis eines
Black-Box-Scores ohne menschliche Überprüfbarkeit ist problematisch.

**XAI-Methoden in der Praxis:**
- **SHAP (SHapley Additive exPlanations):** Erklärt den Beitrag jedes Features zur Modellentscheidung
  in Euro-/Prozenteinheiten. "Diese Transaktion wurde als Fraud eingestuft, weil: Velocity (+0.35),
  unbekannte IP (+0.28), Betrag abweichend (+0.15)"
- **LIME (Local Interpretable Model-agnostic Explanations):** Lokale lineare Approximation
  des Modells für eine spezifische Entscheidung
- **Regelextraktion:** Post-hoc-Destillation von ML-Modellen in interpretierbare Regelwerke

## Ablauf / Prozess

```mermaid
flowchart TD
    TX["Eingehende Transaktion\n(SCT Inst. / Kartenzahlung)"]
    FE["Feature Extraction\n(< 10ms)\nVelocity, Device, History, Network"]
    STORE["Feature Store\n(In-Memory: Redis/Flink)\nPre-computed Aggregates"]
    SCORE["ML-Scoring Engine\n(< 30ms)\nGradient Boost / Neural Net"]
    THRESH{Score > Threshold?}
    AUTO_BLOCK["Automatische Ablehnung\n(Hard Block: Score > 0.95)"]
    REVIEW["Manuelle Prüfung\n(Soft Flag: Score 0.7–0.95)"]
    PASS["Transaktion genehmigt\n(Score < 0.7)"]
    XAI["XAI-Erklärung\n(SHAP-Werte)\nfür Analyst / Audit"]
    MONITOR["Modell-Monitoring\n(Drift Detection)\nBatch / Täglich"]

    TX --> FE
    STORE --> FE
    FE --> SCORE
    SCORE --> THRESH
    THRESH -->|"Hard Block"| AUTO_BLOCK
    THRESH -->|"Soft Flag"| REVIEW
    THRESH -->|"Kein Verdacht"| PASS
    AUTO_BLOCK --> XAI
    REVIEW --> XAI
    SCORE --> MONITOR
```

## Häufige Missverständnisse

**Missverständnis 1: „KI in der Fraud Detection ersetzt menschliche Analysten vollständig."**
Richtigstellung: ML-Modelle sind Entscheidungsunterstützungssysteme, keine autonomen Entscheidungs-
träger. DSGVO Art. 22 verlangt bei schwerwiegenden Konsequenzen (Kontosperrung, Zahlungsablehnung)
menschliche Überprüfbarkeit. In der Praxis automatisieren ML-Systeme die Ablehnung offensichtlicher
Fälle (sehr hoher Score) und reduzieren den manuellen Review-Aufwand für mittlere Scores – aber
ersetzen Analysten nicht, sondern verlagern ihre Arbeit auf komplexere Fälle.

**Missverständnis 2: „Ein ML-Modell mit niedriger False-Positive-Rate ist immer besser als
ein Regelwerk."**
Richtigstellung: Der Trade-off zwischen False-Positive-Rate (FPR) und False-Negative-Rate (FNR)
ist ein zentrales Design-Problem. Ein Modell, das kaum Alarme auslöst (niedrige FPR), verpasst
möglicherweise echten Betrug (hohe FNR). Außerdem sind ML-Modelle anfällig für "Concept Drift":
Betrüger adaptieren ihr Verhalten, und das Modell wird mit der Zeit weniger präzise. Regelwerke
können hingegen sofort auf neue Betrugstypen reagiert werden – ML-Modelle müssen neu trainiert werden.

**Missverständnis 3: „Blockchain-Transaktionen sind für Fraud Detection transparent und einfach
zu überwachen."**
Richtigstellung: Blockchain-Transaktionen sind pseudonym, nicht anonym – sie sind öffentlich
einsehbar, aber ohne Identitätsinformation. Blockchain-Forensik-Tools (Chainalysis, Elliptic)
ermöglichen die Cluster-Analyse von Wallet-Adressen, aber die Verbindung zu realen Personen
erfordert zusätzliche Informationen (KYC-Daten von Exchanges). Der Aufwand ist höher als bei
klassischen Bankkonten, aber es ist keine unlösbare Aufgabe – wie Millionen-Dollar-Beschlagnahmen
durch Behörden belegen.

## Querverweise

- Voraussetzung: [AML-Grundlagen und Geldwäschegesetz](../stufe-3-regulierung/geldwaeschegesetz.md)
- Vertiefung: [ISO 20022 Datenreichtum](./iso20022-vollmigration.md)
- Verwandte Themen: [BNPL und Kreditrisiko](./bnpl-struktur.md), [Open Banking APIs](./open-banking-apis.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EBA Guidelines on ICT and Security Risk Management (2019)](https://www.eba.europa.eu/regulation-and-policy/internal-governance/guidelines-on-ict-and-security-risk-management) | EBA-Leitlinie | ⭐⭐⭐⭐⭐ |
| [BIS – Artificial Intelligence and Machine Learning in Central Banking](https://www.bis.org/publ/work930.htm) | BIS-Arbeitspapier | ⭐⭐⭐⭐⭐ |
| [Europol IOCTA 2023](https://www.europol.europa.eu/publication-events/main-reports/internet-organised-crime-threat-assessment-iocta-2023) | Europol-Bericht | ⭐⭐⭐⭐⭐ |
| [SHAP – A Unified Approach to Interpreting Model Predictions](https://proceedings.neurips.cc/paper/2017/hash/8a20a8621978632d76c43dfd28b67767-Abstract.html) | Wissenschaftliches Paper | ⭐⭐⭐⭐ |
| [FATF – High-Level Synopsis: Stocktake of AI use in AML/CFT (2021)](https://www.fatf-gafi.org/publications/fatfrecommendations/documents/stocktake-ai-aml-cft.html) | FATF-Bericht | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Erkläre den Trade-off zwischen False-Positive-Rate (FPR) und False-Negative-Rate (FNR) im Kontext
   von Fraud Detection: Was sind die Kosten eines zu niedrigen vs. zu hohen Scoring-Schwellenwerts?
2. Warum sind Graph Neural Networks (GNN) für AML-Transaction-Monitoring besonders geeignet, und
   warum laufen sie typischerweise im Batch-Modus statt in Echtzeit?
3. Welche Latenz-Anforderung stellt SCT Inst. an ein Fraud-Scoring-System, und welche architektonischen
   Maßnahmen (Feature Store, Modellauswahl) ermöglichen die Einhaltung dieser Anforderung?
4. Was schreibt DSGVO Art. 22 für automatisierte Entscheidungen vor, und welche praktischen
   Konsequenzen hat das für ein Fraud-Detection-System, das Zahlungen automatisch sperrt?
5. Was ist "Concept Drift" in ML-Modellen, und warum ist es im Fraud-Detection-Kontext besonders
   problematisch? Welche Gegenmaßnahmen gibt es?
