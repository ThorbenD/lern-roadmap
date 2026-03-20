---
title: "Sanktionslisten-Screening"
stufe: 5
kategorie: "Compliance & Regulierung"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "EU-Sanktionsverordnungen (u.a. VO 765/2006, VO 269/2014, VO 833/2014)"
  - "OFAC — SDN List und OFAC Compliance Framework, 2023"
  - "BaFin Rundschreiben zu Finanzsanktionen und Embargos"
verwandte_themen:
  - "./kyc-cdd-edd.md"
  - "./verdachtsmeldungen.md"
  - "./zag-bafin-lizenztypen.md"
---

# Sanktionslisten-Screening

## Lernziel

> - Die wesentlichen Sanktionsregime (EU, OFAC, UN, HMT) benennen und deren Verbindlichkeit für
>   deutsche Zahlungsdienstleister einordnen.
> - Echtzeit-Transaktionsscreening und Stammdaten-Screening voneinander abgrenzen und den
>   jeweiligen Einsatzzweck erläutern.
> - Das Problem der False Positives erklären und gängige Methoden des False-Positive-Managements
>   (Fuzzy Matching, Schwellenwerte, Whitelisting) beschreiben.
> - Das Korrespondenzbanken-Risiko und den Begriff des Derisking im Kontext von Sanktionen definieren.

## Einordnung

Sanktionslisten-Screening ist die systematische Prüfung, ob an einer Transaktion oder Geschäftsbeziehung
eine sanktionierte Person, Organisation oder ein sanktionierter Staat beteiligt ist. Es ist von den
Kundensorgfaltspflichten nach GwG konzeptionell zu trennen: Während KYC/CDD der Geldwäscheprävention
dient, setzt das Sanktionsscreening unmittelbar EU-Verordnungen und Außenwirtschaftsrecht um, bei deren
Verstoß zivilrechtliche Nichtigkeit und Strafbarkeit drohen. Für Zahlungsdienstleister ist eine lückenlose
Implementierung daher zwingend, da Sanktionsverstöße auch bei bloßer Fahrlässigkeit erhebliche Bußgelder
und Reputationsschäden nach sich ziehen.

## Inhalt

### Sanktionsregime im Überblick

#### EU-Sanktionsverordnungen

EU-Sanktionen sind unmittelbar geltendes Recht in allen Mitgliedstaaten (Art. 288 AEUV). Sie werden
als Verordnungen im Amtsblatt der EU veröffentlicht und bedürfen keiner nationalen Umsetzung.

Relevante EU-Sanktionsverordnungen (Auswahl):

| Verordnung | Bezug | Inhalt |
|---|---|---|
| VO (EG) 765/2006 | Belarus | Einfrieren von Vermögenswerten |
| VO (EU) 269/2014 | Russland / Ukraine | Maßnahmen nach Annexion Krim |
| VO (EU) 833/2014 | Russland | Wirtschaftssektoren, Finanztransaktionen |
| VO (EU) 2580/2001 | Terrorismusfinanzierung | Weltweite Liste |
| VO (EG) 881/2002 | Al-Qaida / IS | UN-Umsetzung |

Die **EU Consolidated List** ist die zentrale Datenbank aller EU-gesanktionten Personen und Einrichtungen
(abrufbar über das EU Financial Sanctions Files-Portal).

#### OFAC SDN-Liste (USA)

Das Office of Foreign Assets Control (OFAC) des US-Finanzministeriums verwaltet die
**Specially Designated Nationals and Blocked Persons List (SDN List)**. Sie enthält Personen, Unternehmen
und Staaten, mit denen US-Personen keine Transaktionen durchführen dürfen.

Für europäische Institute ist die SDN-Liste aus zwei Gründen relevant:
1. **USD-Korrespondenz**: Jede USD-Zahlung durchläuft US-Korrespondenzbanken — OFAC-Verstöße drohen.
2. **Extraterritoriale Sekundärsanktionen**: OFAC kann auch Nicht-US-Unternehmen sanktionieren, die
   Geschäfte mit primär sanktionierten Parteien machen (z. B. Iran, Nordkorea).

#### UN Security Council Consolidated List

Die **UN Sanctions List** (auch: UN Consolidated List) umfasst Personen und Einrichtungen, die vom
UN-Sicherheitsrat unter Kapitel VII UN-Charta sanktioniert wurden (v.a. Terrorismusbezug, Al-Qaida,
IS, Taliban, Nordkorea, Iran). Die EU setzt UN-Sanktionen automatisch in EU-Recht um.

#### HMT (His Majesty's Treasury — UK)

Nach dem Brexit pflegt das UK eine eigene Sanktionsliste (UK Sanctions List), die vom OFSI (Office of
Financial Sanctions Implementation) im HMT verwaltet wird. Für britisch-europäische Korrespondenzbanken
und UK-Filialen ist diese parallel zu prüfen.

### Echtzeit-Transaktionsscreening vs. Stammdaten-Screening

| Merkmal | Echtzeit-Transaktionsscreening | Stammdaten-Screening (Batch) |
|---|---|---|
| Zeitpunkt | Vor / während der Transaktionsverarbeitung | Periodisch (täglich, wöchentlich) |
| Auslöser | Jede eingehende / ausgehende Zahlung | Listenaktualisierung oder Zeitplan |
| Konsequenz bei Treffer | Sofortige Sperrung / Rücklauf der Transaktion | Review-Prozess, ggf. Konteneinfrierung |
| Datenquellen | SWIFT-Felder (Name, BIC, Adresse), IBAN | CRM-Daten, KYC-Stammdaten |
| Latenz | Millisekunden bis Sekunden | Stunden bis Tage |
| Typische Tools | Fircosoft (SWIFT), Oracle FSS, Bottomline | Accelus, World-Check, Dow Jones RMS |

**Screening-Felder bei SWIFT-Zahlungen (MT103):**
- Field 50 (Auftraggeber): Name und Adresse.
- Field 56 / 57 (Intermediär- / Korrespondenzbank): BIC und Name.
- Field 59 (Begünstigter): Name und Kontonummer.
- Verwendungszweck (Field 70): Produktbezug prüfen (z. B. Dual-Use-Güter).

### False-Positive-Management

In der Praxis generieren Screening-Systeme hohe Raten an False Positives — Treffern, die nach manueller
Prüfung keine tatsächliche Sanktionsperson darstellen. Ursachen sind häufige Namen, Übersetzungsvarianten
oder Geburtsjahrgang-Abweichungen.

**Methoden zur Reduktion:**

- **Fuzzy Matching / Phonetische Algorithmen**: Algorithmen wie Soundex, Levenshtein-Distanz oder
  proprietäre Matching-Engines ordnen ähnlich klingende Namen einander zu. Der Schwellenwert
  (Score ≥ 85 % = Treffer) ist risikoadjustiert zu kalibrieren.
- **Whitelisting**: Geprüfte und freigegebene Kombinationen (Name + IBAN + BIC) werden in einer
  Whitelist gepflegt, um Wiederholungsprüfungen zu vermeiden.
- **Disambiguierungsfelder**: Geburtsdatum, Staatsangehörigkeit, Adresse reduzieren False Positives
  erheblich, wenn diese Felder in der Zahlung vorhanden sind.
- **Schwellenwertsteuerung**: Unterschiedliche Schwellenwerte je Risikoregion oder Sanktionsliste
  (OFAC SDN: höchster Score = maximale Sensitivität).

**Regulatorische Anforderung:** Die BaFin erwartet, dass Institute die False-Positive-Rate überwachen,
dokumentieren und bei systematisch zu niedrigen Erkennungsquoten die Kalibrierung anpassen.

### Korrespondenzbanken-Risiko & Derisking

**Korrespondenzbanken-Risiko:** Beim Einsatz von Korrespondenzbanken für grenzüberschreitende Zahlungen
übernimmt die durchleitende Bank ein Sanktionsrisiko, da sie die Endparteien der Zahlung nicht direkt
kennt. OFAC und BaFin erwarten, dass Korrespondenzbanken auch bei Durchleitungen angemessenes Screening
durchführen.

**Derisking:** Als Reaktion auf regulatorischen Druck und Haftungsrisiken kündigen große Banken
zunehmend Korrespondenzbankbeziehungen zu Instituten in Hochrisikoregionen (z. B. Westafrika, Karibik),
was dort die Teilnahme am internationalen Zahlungsverkehr einschränkt. Die BIS und der IWF bezeichnen
Derisking als systemisches Problem für die Finanzinklusion.

## Ablauf / Prozess

```mermaid
flowchart TD
    A([Eingehende Zahlung\nz.B. SEPA Credit Transfer]) --> B[Feldextraktion\nAuftraggeber, Begünstigter,\nIntermediar, Verwendungszweck]
    B --> C[Screening gegen\nSanktionslisten\nEU / OFAC / UN / HMT]
    C --> D{Treffer?}
    D -->|Kein Treffer| E[Freigabe zur\nWeiterverarbeitung]
    D -->|Möglicher Treffer\nFalse Positive?| F[Automatische\nDisambiguierung\nGeburtsdatum, Adresse]
    F --> G{Disambiguierung\nerfolgreich?}
    G -->|Ja — kein Match| E
    G -->|Nein — unklar| H[Manuelle Prüfung\ndurch Compliance-Team]
    H --> I{Echter Treffer?}
    I -->|Nein| J[Freigabe +\nWhitelist-Eintrag]
    I -->|Ja| K[Transaktion sperren\nVermögen einfrieren]
    K --> L[Meldung an\nzuständige Behörde\nz.B. Bundesbank, BaFin]
    L --> M[Dokumentation &\nAufbewahrung\n§ 8 GwG: 5 Jahre]
    J --> N([Zahlung ausgeführt])
    E --> N
```

## Häufige Missverständnisse

**1. „Sanktionslisten-Screening ist dasselbe wie AML-Monitoring."**
Falsch. AML-Monitoring zielt auf die Erkennung von Geldwäschemustern (ungewöhnliche Transaktionen,
Strukturierungen) und führt ggf. zu einer GwG-Meldung an die FIU. Sanktionsscreening prüft auf
konkrete Listentreffer und löst bei Bestätigung die Pflicht zur Einfrierung von Vermögen und Meldung
an die zuständige Behörde (z. B. Deutsche Bundesbank) aus — unabhängig von Geldwäscheverdacht.

**2. „Die OFAC SDN-Liste ist nur für US-amerikanische Institute relevant."**
Falsch. Durch USD-Korrespondenz und extraterritoriale Sekundärsanktionen trifft die SDN-Liste
praktisch alle international aktiven Institute. Wer USD-Zahlungen abwickelt, riskiert bei
SDN-Verstößen den Verlust der US-Korrespondenzbeziehung — ein faktisches Ausschluss vom
Dollarraum.

**3. „Ein hoher Matching-Score bedeutet zwingend einen sanktionierten Kunden."**
Falsch. Ein hoher Fuzzy-Matching-Score indiziert Ähnlichkeit, keine Identität. Die rechtliche
Pflicht zur Einfrierung trifft nur bei tatsächlicher Identität des Kunden mit einer sanktionierten
Person. Daher ist die manuelle Disambiguierung bei hohen Scores zwingend — mit vollständiger
Dokumentation der Entscheidungsgrundlage.

## Querverweise

- Voraussetzung: [KYC, CDD & EDD](./kyc-cdd-edd.md)
- Vertiefung: [Verdachtsmeldungen (STR/SAR)](./verdachtsmeldungen.md)
- Verwandte Themen: [DORA und DSGVO im Zahlungsverkehr](./dora-dsgvo-zahlungsverkehr.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EU Financial Sanctions Files (Consolidated List)](https://data.europa.eu/data/datasets/consolidated-list-of-persons-groups-and-entities-subject-to-eu-financial-sanctions) | Behördendatenbank | ⭐⭐⭐⭐⭐ |
| [OFAC SDN List & Compliance Framework](https://ofac.treasury.gov/specially-designated-nationals-and-blocked-persons-list-sdn-human-readable-lists) | Behördendatenbank | ⭐⭐⭐⭐⭐ |
| [UN Security Council Consolidated List](https://www.un.org/securitycouncil/content/un-sc-consolidated-list) | Behördendatenbank | ⭐⭐⭐⭐⭐ |
| [BaFin — Hinweise zu Finanzsanktionen und Embargos](https://www.bafin.de/DE/Aufsicht/Geldwaescheaufsicht/Finanzsanktionen/finanzsanktionen_node.html) | Behördenhinweise | ⭐⭐⭐⭐⭐ |
| [OFAC — A Framework for OFAC Compliance Commitments (2019)](https://ofac.treasury.gov/media/51756/download?inline) | Leitfaden | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Ein deutsches Zahlungsinstitut erhält eine USD-Überweisung. Der Auftraggeber ist eine russische GmbH.
   Welche Sanktionslisten müssen geprüft werden, und warum ist die OFAC SDN-Liste trotz fehlendem
   US-Bezug relevant?

2. Ein Screening-System schlägt für den Namen „Mohammed Al-Rashid" einen Score von 87 % an.
   Welche Schritte sind einzuleiten? Was darf das Institut auf keinen Fall tun, und warum?

3. Erläutern Sie den Unterschied zwischen Echtzeit-Transaktionsscreening und Stammdaten-Screening.
   Welchen Fall deckt Stammdaten-Screening ab, den das Transaktionsscreening allein nicht erfassen kann?

4. Was versteht man unter Derisking, und warum ist es aus regulatorischer und entwicklungspolitischer
   Sicht problematisch? Welche Organisationen thematisieren dieses Problem?

5. Welche konkreten Felder werden bei einer SWIFT MT103-Zahlung gescreent, und welche Herausforderungen
   entstehen, wenn Auftraggeber-Adressdaten unvollständig sind?
