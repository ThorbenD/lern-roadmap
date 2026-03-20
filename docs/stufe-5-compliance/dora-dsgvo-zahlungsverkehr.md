---
title: "DORA und DSGVO im Zahlungsverkehr"
stufe: 5
kategorie: "Compliance & Regulierung"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "Verordnung (EU) 2022/2554 — Digital Operational Resilience Act (DORA)"
  - "Verordnung (EU) 2016/679 — Datenschutz-Grundverordnung (DSGVO)"
  - "BaFin Rundschreiben 01/2025 (BA) — DORA-Umsetzungshinweise für beaufsichtigte Institute"
verwandte_themen:
  - "./zag-bafin-lizenztypen.md"
  - "./kyc-cdd-edd.md"
  - "./mica-crypto-schnittstelle.md"
---

# DORA und DSGVO im Zahlungsverkehr

## Lernziel

> - Den Anwendungsbereich von DORA für Zahlungsdienstleister beschreiben und die fünf Säulen des
>   ICT-Risikomanagement-Frameworks (Art. 6–16 DORA) benennen.
> - Die Meldepflichten für wesentliche IKT-bezogene Vorfälle nach DORA (Art. 17–23) erläutern und
>   von den Meldepflichten der DSGVO und NIS2 abgrenzen.
> - Das Spannungsfeld zwischen DSGVO-Datensparsamkeit und AML-Dokumentationspflichten nach § 8 GwG
>   anhand konkreter Beispiele darstellen.
> - Third-Party-Risiken nach DORA (Art. 28–44) beschreiben und die Anforderungen an kritische
>   IKT-Drittdienstleister erklären.

## Einordnung

Der Digital Operational Resilience Act (DORA, Verordnung (EU) 2022/2554) ist seit dem 17. Januar 2025
vollständig anwendbar und adressiert die digitale Widerstandsfähigkeit des gesamten Finanzsektors —
einschließlich Zahlungsdienstleister, Kreditinstitute, Versicherungen und ihrer IKT-Dienstleister.
Parallel gilt die DSGVO (Verordnung (EU) 2016/679) als horizontales Datenschutzrecht, das im
Zahlungsverkehr durch die Verarbeitung sensibler Zahlungsdaten besondere Relevanz entfaltet. Beide
Verordnungen schaffen an kritischen Schnittstellen Spannungsfelder — insbesondere zwischen dem
DSGVO-Gebot der Datensparsamkeit und den umfangreichen AML-Aufbewahrungspflichten nach GwG.

## Inhalt

### DORA — Anwendungsbereich

DORA gilt direkt (ohne nationale Umsetzung) für eine breite Palette von Finanzmarktteilnehmern,
darunter (Art. 2 DORA):

- Kreditinstitute, Zahlungsinstitute, E-Geld-Institute.
- Wertpapierfirmen, OGAW-Verwaltungsgesellschaften.
- Versicherungen und Rückversicherungen.
- Kryptowerte-Dienstleister (CASPs) nach MiCA.
- **Kritische IKT-Drittdienstleister** (CTPP — Critical Third-Party Providers): direkt unter DORA-Aufsicht.

**Nicht erfasst:** Kleine und Kleinstunternehmen (KMU) unter bestimmten Schwellenwerten erhalten
Erleichterungen (Verhältnismäßigkeitsprinzip, Art. 4 DORA).

### ICT-Risikomanagement nach DORA (Art. 6–16)

DORA definiert ein umfassendes **IKT-Risikomanagement-Framework** mit fünf Kernsäulen:

#### Säule 1 — Governance und Organisation (Art. 5–6)

Das Leitungsorgan trägt die Gesamtverantwortung für IKT-Risiken. Anforderungen:
- Genehmigung der IKT-Risikostrategien.
- Laufende Weiterbildung zu IKT-Risiken auf Vorstandsebene.
- Einrichtung einer IKT-Risiko-Funktion.

#### Säule 2 — IKT-Risikomanagement-Rahmen (Art. 6–10)

- **Identifizierung**: Inventarisierung aller IKT-Assets und Abhängigkeiten (Art. 8 DORA).
- **Schutz und Prävention**: Informationssicherheitsrichtlinien, Netzwerksegmentierung,
  Zugangskontrollen, Kryptographie-Mindeststandards (Art. 9 DORA).
- **Erkennung**: Kontinuierliches Monitoring, Anomalie-Erkennung, Protokollierung (Art. 10 DORA).
- **Reaktion und Wiederherstellung**: Business Continuity Plan (BCP), Disaster Recovery Plan (DRP),
  Recovery Time Objective (RTO) und Recovery Point Objective (RPO) dokumentiert (Art. 11–12 DORA).
- **Lernen und Weiterentwicklung**: Post-Incident-Analysen, Lessons Learned (Art. 13 DORA).

#### Säule 3 — IKT-bezogene Vorfälle und Meldepflichten (Art. 17–23)

Finanzunternehmen müssen wesentliche IKT-bezogene Vorfälle (Major ICT-related incidents) melden:
- **Erstmeldung** (Initial Notification): Innerhalb von 4 Stunden nach Klassifizierung als
  wesentlicher Vorfall, spätestens 24 Stunden nach Ersterkennung (Art. 19 Abs. 4 lit. a DORA).
- **Zwischenbericht** (Intermediate Report): Innerhalb von 72 Stunden.
- **Abschlussbericht** (Final Report): Innerhalb von 1 Monat nach Schließung des Vorfalls.

**Klassifizierungskriterien** (Art. 18 DORA, präzisiert durch RTS der EBA/ESMA/EIOPA):
- Anzahl betroffener Kunden / Transaktionen.
- Dauer und geografische Verbreitung des Vorfalls.
- Reputationsschäden, wirtschaftliche Verluste.
- Kritikalität der betroffenen Dienste.

**Meldestelle DE:** BaFin als zuständige Behörde; bei CASPs ggf. ESMA.

#### Säule 4 — Digitale operationale Resilienztests (Art. 24–27)

- **Basis-Tests**: Jährlich für alle Finanzunternehmen (Vulnerability Assessments, Penetrationstests).
- **Threat-Led Penetration Testing (TLPT)**: Alle 3 Jahre für bedeutende Institute (Art. 26 DORA).
  TLPT basiert auf dem TIBER-EU-Framework und wird gegen realistische Bedrohungsszenarien durchgeführt.

#### Säule 5 — IKT-Drittparteienrisiko (Art. 28–44)

Finanzunternehmen müssen:
- Eine **Register** aller IKT-Vertragsbeziehungen führen (Art. 28 Abs. 3 DORA).
- IKT-Drittdienstleister risikobasiert klassifizieren (kritisch / nicht-kritisch).
- Vertragsklauseln zu Ausstiegsstrategien, Auditzugangsrechten, Servicelevel-Definitionen
  einfordern (Art. 30 DORA).
- **Kritische IKT-Drittdienstleister (CTPP)** werden direkt von den ESAs beaufsichtigt (Art. 31 DORA).
  Derzeit laufen Designationsverfahren für Cloud-Hyperscaler (AWS, Azure, GCP).

### DSGVO im Zahlungsverkehr

Der Zahlungsverkehr verarbeitet täglich Milliarden von Datensätzen mit personenbezogenem Bezug:
Zahlungsempfänger, Beträge, Verwendungszwecke, IBAN, IP-Adressen (bei Online-Zahlungen).

**Relevante DSGVO-Prinzipien:**

| Prinzip | Art. DSGVO | Anwendung im Zahlungsverkehr |
|---|---|---|
| Zweckbindung | Art. 5 Abs. 1 lit. b | Zahlungsdaten dürfen nicht für Marketingprofile genutzt werden |
| Datensparsamkeit | Art. 5 Abs. 1 lit. c | Nur notwendige Transaktionsdaten speichern |
| Speicherbegrenzung | Art. 5 Abs. 1 lit. e | Löschkonzept für abgeschlossene Vorgänge |
| Rechtsgrundlage | Art. 6 | Vertragserfüllung (lit. b), gesetzliche Pflicht (lit. c) |
| Betroffenenrechte | Art. 15–22 | Auskunft über gespeicherte Zahlungsdaten |

**Besonders sensible Daten im Zahlungsverkehr:** Zahlungsdaten ermöglichen Rückschlüsse auf
Gesundheit (Apothekenüberweisung), religiöse Überzeugungen (Kirchensteuer), politische
Betätigung (Parteispenden) — sie können damit indirekt besondere Kategorien nach Art. 9 DSGVO berühren.

### Spannungsfeld DSGVO vs. AML-Dokumentationspflichten

Das gravierendste Spannungsfeld im regulatorischen Alltag:

**§ 8 GwG:** Verpflichtete müssen Unterlagen und Aufzeichnungen aus der Erfüllung ihrer
Sorgfaltspflichten **5 Jahre** nach Beendigung der Geschäftsbeziehung oder Durchführung der
Transaktion aufbewahren. Dazu gehören Kopien von Ausweisdokumenten, Transaktionsbelege,
Risikoanalysen, Verdachtsmeldungsunterlagen.

**DSGVO Art. 5 Abs. 1 lit. e:** Personenbezogene Daten dürfen nur so lange gespeichert werden,
wie es für den Zweck erforderlich ist (Speicherbegrenzung). Nach Zweckerfüllung sind sie zu löschen.

**Auflösung des Konflikts:**
- § 8 GwG i.V.m. Art. 6 Abs. 1 lit. c DSGVO: Gesetzliche Verpflichtung als Rechtsgrundlage.
  Die AML-Aufbewahrungspflicht ist eine gesetzliche Pflicht im Sinne der DSGVO und rechtfertigt
  die Datenspeicherung für den gesetzlichen Mindestzeitraum.
- Nach Ablauf der 5-Jahres-Frist (§ 8 GwG) ist eine Verlängerung nur bei konkretem
  Verdachtsfall (laufendes Ermittlungsverfahren) zulässig.
- Getrennte Datenhaltung: AML-Daten sind von Marketing- und Produktdaten zu segregieren.
- Transparenzpflicht: Kunden sind in der Datenschutzerklärung über die AML-Aufbewahrungspflicht
  und deren Rechtsgrundlage zu informieren (Art. 13 DSGVO).

## Ablauf / Prozess

```mermaid
flowchart TD
    A([IKT-Asset oder System\nim Zahlungsverkehr]) --> B[Inventarisierung\nArt. 8 DORA\nAsset-Register]
    B --> C[Risikobewertung\nIKT-Risikomanagement-Rahmen\nArt. 6 DORA]
    C --> D[Schutzmaßnahmen\nZugangskontrollen, Verschlüsselung\nNetzwerksegmentierung\nArt. 9 DORA]
    D --> E[Kontinuierliches Monitoring\nAnomalie-Erkennung\nProtokollierung\nArt. 10 DORA]
    E --> F{IKT-Vorfall\nerkannt?}
    F -->|Nein| G[Regelmäßige Tests\nVulnerability Assessment\nArt. 24 DORA]
    G --> E
    F -->|Ja| H[Klassifizierung des Vorfalls\nArt. 18 DORA]
    H --> I{Wesentlicher\nVorfall?}
    I -->|Nein| J[Internes Incident-Management\nDokumentation]
    I -->|Ja| K[Erstmeldung an BaFin\ninnerhalb 24 Std.\nArt. 19 Abs. 4 DORA]
    K --> L[Zwischenbericht\ninnerhalb 72 Std.]
    L --> M[Vorfallsbehebung\nBCP / DRP aktivieren\nArt. 11 DORA]
    M --> N[Abschlussbericht\ninnerhalb 1 Monat\nArt. 19 Abs. 4 lit. c DORA]
    N --> O[Post-Incident-Analyse\nLessons Learned\nArt. 13 DORA]
    J --> O
    O --> P{IKT-Drittdienstleister\nbeteiligt?}
    P -->|Ja| Q[Third-Party-Risiko-Review\nVertrag prüfen\nArt. 28-30 DORA]
    P -->|Nein| R([Weiterentwicklung\nRisikorahmen])
    Q --> R
```

## Häufige Missverständnisse

**1. „DORA gilt nur für Banken — kleinere Zahlungsdienstleister sind ausgenommen."**
Falsch. Art. 2 DORA listet Zahlungsinstitute und E-Geld-Institute explizit als verpflichtete
Unternehmen. Das Verhältnismäßigkeitsprinzip (Art. 4 DORA) gewährt Erleichterungen für
Kleinstunternehmen, aber es gibt keine pauschale Ausnahme für ZI oder E-Geld-Institute auf Basis
ihrer Größe. Jedes ZAG-lizenzierte Zahlungsinstitut unterliegt grundsätzlich DORA.

**2. „DSGVO und GwG-Aufbewahrungspflichten schließen sich aus — eines muss weichen."**
Falsch. Das Spannungsfeld wird durch Art. 6 Abs. 1 lit. c DSGVO aufgelöst: Gesetzliche Pflichten
(§ 8 GwG) sind eine anerkannte Rechtsgrundlage für die Datenverarbeitung. Das Unternehmen muss
nicht zwischen DSGVO und GwG wählen, sondern muss beide Regime parallel einhalten — mit einem
klaren Löschkonzept nach Ablauf der 5-Jahres-Frist und einer transparenten Information der Betroffenen.

**3. „DORA-Meldungen und DSGVO-Datenpannen-Meldungen sind dasselbe."**
Falsch. DSGVO Art. 33 fordert die Meldung von Datenpannen (unbeabsichtigte Offenlegung
personenbezogener Daten) innerhalb von 72 Stunden an die Datenschutzbehörde (in DE: Landesdatenschutzbehörde).
DORA Art. 19 fordert Meldung wesentlicher IKT-Vorfälle an die Finanzaufsicht (BaFin) — mit
anderen Fristen (Erstmeldung 24 Stunden, Zwischenbericht 72 Stunden) und anderen Kriterien.
Ein Ransomware-Angriff auf ein Zahlungssystem kann beide Meldepflichten gleichzeitig auslösen.

## Querverweise

- Voraussetzung: [ZAG und BaFin-Lizenztypen](./zag-bafin-lizenztypen.md)
- Vertiefung: [MiCA und Schnittstelle zum Zahlungsverkehr](./mica-crypto-schnittstelle.md)
- Verwandte Themen: [KYC, CDD & EDD](./kyc-cdd-edd.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [Verordnung (EU) 2022/2554 — DORA](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32022R2554) | EU-Verordnung | ⭐⭐⭐⭐⭐ |
| [Verordnung (EU) 2016/679 — DSGVO](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32016R0679) | EU-Verordnung | ⭐⭐⭐⭐⭐ |
| [BaFin — DORA: Informationen für beaufsichtigte Unternehmen](https://www.bafin.de/DE/Aufsicht/Versicherungen/DORA/dora_node.html) | Behördeninformation | ⭐⭐⭐⭐⭐ |
| [EBA Final Report — DORA RTS/ITS (2024)](https://www.eba.europa.eu/regulation-and-policy/digital-operational-resilience) | EBA-Technischer Standard | ⭐⭐⭐⭐⭐ |
| [BfDI — DSGVO und Finanzdienstleistungen](https://www.bfdi.bund.de/DE/Fachthemen/Inhalte/Wirtschaft/Finanzdienstleistungen.html) | Datenschutzbehörde | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Ein Zahlungsinstitut nutzt AWS als Cloud-Infrastruktur für seine Kernzahlungsplattform.
   Welche DORA-Anforderungen gelten für diese Drittdienstleister-Beziehung? Nennen Sie konkrete
   Vertragsklauseln, die Art. 30 DORA fordert.

2. Ein Ransomware-Angriff legt die Zahlungsverarbeitung eines ZI für 6 Stunden lahm und betrifft
   50.000 Kunden. Welche Meldepflichten werden ausgelöst (DORA und/oder DSGVO)? Nennen Sie
   Fristen, Empfänger und Inhalt der jeweiligen Meldungen.

3. Erläutern Sie das Spannungsfeld zwischen § 8 GwG und Art. 5 Abs. 1 lit. e DSGVO. Wie wird
   dieses Spannungsfeld rechtlich aufgelöst, und was muss das Institut nach Ablauf der 5-Jahres-Frist
   tun?

4. Was ist Threat-Led Penetration Testing (TLPT) nach Art. 26 DORA, und welche Institute sind dazu
   verpflichtet? Welches Framework liegt dem TLPT in der EU zugrunde?

5. Ein Kunde verlangt nach Art. 17 DSGVO die Löschung aller seiner Daten. Das Institut hält
   jedoch KYC-Unterlagen, die nach § 8 GwG noch 3 Jahre aufbewahrt werden müssen. Wie ist zu
   verfahren, und welche Information erhält der Kunde?
