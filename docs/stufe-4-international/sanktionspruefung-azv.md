---
title: "Sanktionsprüfung im Außenwirtschaftlichen Zahlungsverkehr"
stufe: 4
kategorie: "Internationaler Zahlungsverkehr"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "EU-Verordnung 2580/2001 (EU-Terrorismus-Sanktionen)"
  - "OFAC SDN List (Office of Foreign Assets Control)"
  - "BaFin: Sanktionsrechtliche Anforderungen"
  - "EU 2024/886 — Instant Payments Regulation Art. 5c"
verwandte_themen:
  - "awv-meldepflichten.md"
  - "../stufe-5-compliance/sanktionslisten-screening.md"
  - "../stufe-3-europa/sepa-verordnung.md"
---

# Sanktionsprüfung im Außenwirtschaftlichen Zahlungsverkehr

## Lernziel

> - Die verschiedenen Sanktionsregime (EU, US-OFAC, UN, national) und ihre Wechselwirkungen beschreiben.
> - Transaktionsbasiertes vs. listenbasiertes Screening unterscheiden und EU 2024/886 Art. 5c einordnen.
> - Den Screening-Workflow und die Konsequenzen eines Treffers (Match, False Positive, True Positive) kennen.
> - Extraterritoriale Wirkung US-amerikanischer Sanktionen (OFAC) für europäische Banken verstehen.

## Einordnung

Sanktionsprüfung ist eine der kritischsten Compliance-Anforderungen im internationalen Zahlungsverkehr. Verstöße können zu Milliardenstrafen führen (BNP Paribas: 8,9 Milliarden USD, 2014). Die EU 2024/886 hat die Screening-Methodik für Instant Payments fundamental geändert.

## Inhalt

### Sanktionsregime: Überblick

Banken in Deutschland müssen mehrere, teilweise überlappende Sanktionsregime beachten:

**1. UN-Sanktionen:**
Verhängt vom UN-Sicherheitsrat. Bindend für alle UN-Mitgliedstaaten. Beispiele: UN-Sanktionen gegen Al-Qaida (Res. 1267), Iran (Res. 1737), Nordkorea.

**2. EU-Sanktionen (Restrictive Measures):**
Die EU erlässt eigene Sanktionen, die über UN-Sanktionen hinausgehen können:
- Rechtsgrundlage: GASP (Gemeinsame Außen- und Sicherheitspolitik), Art. 29 EUV + Art. 215 AEUV
- Direkt anwendbare EU-Verordnungen (keine nationale Umsetzung nötig)
- Listen: EU Consolidated Financial Sanctions List (CFSL)
- Beispiele: Iran-Sanktionen (EU 267/2012), Russland-Sanktionen (EU 269/2014 erweitert 2022)

**3. Nationale Sanktionen (Außenwirtschaftsgesetz):**
Deutschland kann eigene Sanktionen verhängen, tut dies aber meist im EU-Rahmen. Das Außenwirtschaftsgesetz (AWG) und die AWV enthalten Sanktionsumsetzungen.

**4. US-Sanktionen (OFAC):**
Das US Office of Foreign Assets Control (OFAC) des US Treasury Department ist die bedeutsamste Einzelbehörde weltweit für Finanzsanktionen:
- SDN List (Specially Designated Nationals and Blocked Persons)
- OFAC-Sanktionsprogramme: Iran, Russland, Kuba, Nordkorea, Venezuela, Syrien, Myanmar, etc.
- **Extraterritoriale Wirkung** (s.u.)

### Die SDN-Liste (OFAC)

**SDN = Specially Designated Nationals and Blocked Persons**

Die SDN-Liste enthält:
- Einzelpersonen (Terroristen, Proliferateure, Drogenhändler, Staatsangehörige sanktionierter Länder)
- Unternehmen (owned or controlled by SDNs)
- Schiffe (Vessels)
- Flugzeuge

**50%-Regel (OFAC Guidance):**
Unternehmen, die zu **50% oder mehr** von einem SDN gehalten werden, sind selbst SDN — auch wenn nicht auf der Liste. Das macht das Screening komplex: Nicht nur die Liste selbst, sondern auch Eigentumsketten müssen geprüft werden.

**SDN-Liste Größe:** Ca. 15.000–20.000 Einträge (Stand 2024), ständig aktualisiert.

**OFAC Format:**
SDN-Daten werden als CSV, XML und über APIs bereitgestellt. Viele Screening-Anbieter (Refinitiv, Dow Jones, ComplyAdvantage) aggregieren OFAC und EU-Listen.

### Extraterritoriale Wirkung US-Sanktionen

**Das Kernproblem:**
US-Sanktionen gelten nicht nur für US-Personen und US-Unternehmen. Sie treffen auch ausländische (z.B. europäische) Banken, wenn:

1. **USD-Transaktionen:** Die Zahlung in USD läuft durch das US-Bankensystem (Fedwire, CHIPS) → US-Gerichtsbarkeit greift
2. **US-Correspondent Banking:** Die europäische Bank hat ein Korrespondenzkonto bei einer US-Bank → US-Bank kann Correspondent-Relationship kündigen
3. **US-Personen:** US-Staatsbürger oder US-Unternehmen an der Transaktion beteiligt
4. **Secondary Sanctions:** OFAC kann auch non-US-Personen sanktionieren, die bedeutende Geschäfte mit primär sank tionierten Parteien durchführen

**Beispiel BNP Paribas (2014):**
BNP Paribas (französische Bank) zahlte 8,9 Milliarden USD Strafe an US-Behörden für USD-Transaktionen zugunsten sudanischer, kubanischer und iranischer Unternehmen — obwohl EU-Recht diese Transaktionen teilweise erlaubte. Der Schlüssel: USD-Settlement über US-Korrespondenzbanken.

**EU-Reaktion: Blocking Statute (EU 2271/96):**
Als Reaktion auf US-Sekundärsanktionen (insbesondere nach US-Ausstieg aus dem Iran JCPOA 2018) verstärkte die EU ihre Blocking-Regulation. Sie verbietet EU-Unternehmen, US-Sekundärsanktionen zu befolgen — und stellt europäische Unternehmen in ein rechtliches Dilemma (Befolgung US-Sanktionen = Verstoß EU-Recht; Nichtbefolgung = Risiko US-Marktzugang).

### Screening-Prozess: Transaktionsbasiert

**Klassisches transaktionsbasiertes Screening:**
Bei jeder Zahlung werden alle relevanten Datenpunkte gegen Sanktionslisten geprüft:

**Zu prüfende Datenpunkte:**
- Auftraggeber-Name und -Adresse
- Auftraggeber-IBAN / Kontonummer
- Begünstigter-Name und -Adresse
- Begünstigter-IBAN / Kontonummer
- Ziel-Bank (BIC, Land)
- Verwendungszweck (auf sanktionsrelevante Begriffe)
- Betrag und Währung (bestimmte Länder haben volume-based Sanktionen)

**Fuzzy Matching:**
Namen werden nicht nur exakt, sondern auch mit Fuzzy-Matching geprüft (Tipp-Fehler, alternative Schreibweisen, Transliterationen). Algorithmen: Levenshtein-Distanz, phonetische Ähnlichkeit (Soundex).

**Ergebnis der Prüfung:**
- **No Match:** Zahlung wird freigegeben
- **Potential Match (Alert):** Zahlung wird gestoppt, manuelle Prüfung
- **True Positive (Confirmed Match):** Zahlung wird blockiert/zurückgegeben, Behörden informiert
- **False Positive:** Prüfung ergibt: Kein Sanktionsfall trotz Namensähnlichkeit → Zahlung freigegeben

**False-Positive-Problem:**
In der Praxis sind 95–99% aller Alerts False Positives. "Mohammed Al-Rashid" als Überweiser kann einen SDN-Treffer gegen "Mohammed Al-Rashid" (SDN) auslösen — auch wenn es unterschiedliche Personen sind. Hohe False-Positive-Raten belasten Compliance-Teams und verlangsamen Zahlungen.

### Neues Screening-Modell: EU 2024/886 Art. 5c

**Hintergrund:**
Die EU 2024/886 (Instant Payments Regulation) erkannte, dass transaktionsbasiertes Echtzeit-Screening mit dem 10-Sekunden-Limit für SCT Inst. technisch kaum vereinbar ist. Art. 5c führt ein neues, listenbasiertes Kunden-Screening ein.

**Listenbasiertes Kunden-Screening (Art. 5c):**

**Neue Methodik:**
- PSPs prüfen **täglich** ihren gesamten Kundenstamm gegen Sanktionslisten (EU Consolidated Financial Sanctions List, mindestens)
- Bei **Neukunden:** Prüfung bei Kontoeröffnung
- Vor **Transaktionsausführung:** Keine vollständige Echtzeit-Sanktionsprüfung mehr erforderlich
- Ausnahme: Bei konkretem Verdacht werden Gelder trotzdem eingefroren

**Rationale:**
- Reguläre Kunden (bereits gescreent) müssen nicht bei jeder Transaktion erneut geprüft werden
- Neue Sanktionierte werden durch tägliches Screening innerhalb von 24 Stunden erfasst
- False-Positive-Rate bei transaktionsbasiertem Echtzeit-Screening entfällt

**Einschränkungen Art. 5c:**
- Gilt nur für SEPA-Zahlungen im EU-Rahmen
- US OFAC-Anforderungen für USD-Zahlungen bleiben transaktionsbasiert
- Banken müssen dokumentieren, dass ihre tägliche Batch-Prüfung zuverlässig ist

### True Positive: Was passiert bei einem Match?

Wenn ein Sanktions-Match bestätigt wird:

**1. Sofortige Zahlung blockieren**
**2. Gelder einfrieren (Freezing)**
- EU-Verordnungen verpflichten zur sofortigen Einfrierung sanktionierter Gelder
- Bank darf weder zugunsten noch zulasten des sank tionierten Kontos buchen

**3. Behördenmeldung**
- Deutschland: Meldung an Deutsche Bundesbank und BaFin
- Bei OFAC: Meldung an OFAC (US Treasury)
- Fristen: OFAC erwartet Meldung binnen 10 Tagen

**4. Anfrage Lizenz (OFAC License)**
In bestimmten Fällen (z.B. humanitäre Ausnahmen) kann eine OFAC-Genehmigung (License) beantragt werden, um blockierte Transaktionen dennoch durchzuführen.

**5. Dokumentation**
Vollständige Dokumentation des Treffers, der Prüfung, der Entscheidung und der Meldungen.

## Ablauf / Prozess

```mermaid
graph TD
    A[Zahlungsauftrag eingeht] --> B[Sanktions-Screening]

    B --> C{Match-Ergebnis?}

    C -- No Match --> D[Zahlung freigeben]
    C -- Potential Match --> E[Alert — Manuelle Prüfung]
    C -- True Positive --> F[Zahlung blockieren]

    E --> G{Manuelle Entscheidung}
    G -- False Positive --> D
    G -- True Positive --> F

    F --> H[Gelder einfrieren]
    F --> I[Behördenmeldung:<br/>BaFin / OFAC]
    F --> J[Dokumentation]

    H --> K{Lizenz-Antrag<br/>erforderlich?}
    K -- Ja --> L[OFAC/EU Lizenzantrag]
    K -- Nein --> M[Dauerhaftes Einfrieren]
```

## Häufige Missverständnisse

**1. "EU-Sanktionen und US-OFAC-Sanktionen sind dasselbe"**
Sie überlappen, aber nicht vollständig. EU-Sanktionen gegen Russland können weniger oder andere Personen umfassen als US OFAC-Sanktionen. Europäische Banken müssen beide Regime einhalten — und US-Sekundärsanktionen können EU-Recht widersprechen (Blocking Statute-Dilemma).

**2. "Das listenbasierte Screening nach EU 2024/886 reicht für alle Zahlungen"**
Art. 5c gilt speziell für Instant Payments im EU/SEPA-Bereich. Für USD-Zahlungen, OFAC-Compliance und andere Sanktionsregime bleibt transaktionsbasiertes Screening weiterhin erforderlich.

**3. "Ein False Positive muss gemeldet werden"**
Nein. Ein False Positive wird nach manueller Prüfung als kein Sanktionsfall eingestuft und dokumentiert. Nur True Positives (bestätigte Sanktionstreffer) führen zu Blockierung und Behördenmeldung.

## Querverweise

- Voraussetzung: [AWV-Meldepflichten](awv-meldepflichten.md), [Korrespondenzbanken vertieft](korrespondenzbanken-vertieft.md)
- Vertiefung: [Sanktionslisten-Screening](../stufe-5-compliance/sanktionslisten-screening.md)
- Verwandte Themen: [SEPA-Verordnung EU 2024/886](../stufe-3-europa/sepa-verordnung.md), [AML-Grundlagen](../stufe-5-compliance/aml-grundlagen.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [OFAC: Sanctions Programs and Information](https://ofac.treasury.gov/) | US-Behörde | ⭐⭐⭐⭐⭐ |
| [EU: Consolidated Financial Sanctions List](https://data.europa.eu/data/datasets/consolidated-list-of-persons-groups-and-entities-subject-to-eu-financial-sanctions) | EU-Behörde | ⭐⭐⭐⭐⭐ |
| [BaFin: Finanzsanktionen](https://www.bafin.de/DE/Aufsicht/Geldwaeschebekaempfung/Finanzsanktionen/finanzsanktionen_node.html) | BaFin-Dokumentation | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was ist die SDN-Liste, und wer pflegt sie?
2. Erklären Sie die extraterritoriale Wirkung von US OFAC-Sanktionen für eine europäische Bank.
3. Was ist der Unterschied zwischen transaktionsbasiertem und listenbasiertem Sanktions-Screening nach EU 2024/886?
4. Was versteht man unter einem False Positive im Sanktions-Screening, und welches praktische Problem verursachen hohe False-Positive-Raten?
5. Welche Schritte muss eine Bank bei einem bestätigten Sanktions-Treffer (True Positive) unternehmen?
