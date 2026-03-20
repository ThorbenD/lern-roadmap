---
title: "Verdachtsmeldungen (STR/SAR) nach GwG"
stufe: 5
kategorie: "Compliance & Regulierung"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "Geldwäschegesetz (GwG), insbesondere §§ 43–47, 56"
  - "BaFin — Auslegungs- und Anwendungshinweise zum GwG (AuA GwG), 2021"
  - "Financial Intelligence Unit (FIU) Deutschland — Jahresbericht 2023"
verwandte_themen:
  - "./kyc-cdd-edd.md"
  - "./sanktionslisten-screening.md"
  - "./zag-bafin-lizenztypen.md"
---

# Verdachtsmeldungen (STR/SAR) nach GwG

## Lernziel

> - § 43 GwG interpretieren und die Meldepflicht anhand konkreter Sachverhalte auf ihre Anwendbarkeit
>   prüfen — insbesondere die Niederschwelligkeit des Verdachtserfordernisses.
> - Den internen Meldeprozess vom externen Meldeprozess an die FIU abgrenzen und die Rollen
>   (Mitarbeiter, Geldwäschebeauftragter, FIU) benennen.
> - Das Tipping-Off-Verbot nach § 47 GwG erklären und typische Verstöße identifizieren.
> - Die Bußgeldtatbestände des § 56 GwG bei Nichtmeldung benennen und die strafrechtliche
>   Dimension von § 261 StGB abgrenzen.

## Einordnung

Die Verdachtsmeldung (Suspicious Transaction Report, STR; in angelsächsischen Systemen auch Suspicious
Activity Report, SAR) ist das zentrale Instrument der aktiven Geldwäschebekämpfung durch private
Verpflichtete. Sie überbrückt die Informationslücke zwischen den transaktionsverarbeitenden Instituten
und den Strafverfolgungsbehörden, indem auffällige Sachverhalte systematisch an die Financial Intelligence
Unit (FIU) gemeldet werden. Das deutsche Recht normiert diese Pflicht in § 43 GwG und stellt sie unter
das Prinzip des Verdachts — nicht der Gewissheit.

## Inhalt

### Meldepflicht nach § 43 GwG

Der Verpflichtete hat unverzüglich eine Meldung an die FIU zu erstatten, wenn Tatsachen vorliegen, die
darauf **hindeuten** (nicht: beweisen), dass ein Vermögensgegenstand aus einer strafbaren Handlung stammt,
der Zweck der Transaktion der Geldwäsche oder Terrorismusfinanzierung dient, oder der Vertragspartner
seinen Pflichten zur Offenlegung des wirtschaftlich Berechtigten nicht nachgekommen ist.

**Meldungsschwelle:** Das Gesetz verwendet bewusst den Begriff „Verdacht" — ein konkreter Tatverdacht
im strafprozessualen Sinne ist nicht erforderlich. Es reicht ein **subjektiver Anfangsverdacht**, der
auf objektiven Anhaltspunkten beruht. Die AuA GwG der BaFin betonen ausdrücklich: Im Zweifelsfall
ist zu melden.

**Auslösende Sachverhalte (nicht abschließend):**
- Transaktionen ohne erkennbaren wirtschaftlichen Hintergrund.
- Ungewöhnliche Bareinzahlungen oder Strukturierung (Smurfing).
- Zahlungsströme in Hochrisikoländer ohne plausiblen Bezug.
- Kunden, die Angaben zur Identität oder zum BO verweigern.
- Widersprüche zwischen erklärtem Geschäftszweck und Transaktionsmuster.

### Interne vs. externe Meldung

```
Mitarbeiter
    ↓  interne Meldung (unverzüglich)
Geldwäschebeauftragter (GWB)
    ↓  Prüfung & externe Meldung (unverzüglich nach Entscheidung)
FIU Deutschland (goAML-Portal)
    ↓  Analyse & Weiterleitung
Strafverfolgungsbehörden / BKA / Zoll
```

**Geldwäschebeauftragter (GWB):** Verpflichtete ab bestimmter Größe müssen einen GWB benennen
(§ 7 GwG). Er ist die zentrale Stelle für die Entgegennahme interner Meldungen und entscheidet, ob
eine externe Meldung an die FIU erfolgt.

**Meldefrist:** § 43 Abs. 1 GwG fordert „unverzüglich" — in der Praxis bedeutet dies: sobald der
Entschluss zur Meldung gefasst ist, ohne schuldhaftes Zögern (§ 121 BGB analog). Spätestens am
nächsten Werktag nach Entscheidung.

### goAML-Portal der FIU Deutschland

Die FIU Deutschland beim Zollkriminalamt ist die zentrale Meldestelle für Verdachtsmeldungen. Meldungen
erfolgen ausschließlich über das **goAML-Webportal** (https://goaml.fiu.bund.de), das einen
standardisierten XML-basierten Datenaustausch nach dem UNODC-goAML-Standard implementiert.

Pflichtangaben im goAML-Formular umfassen:
- Angaben zum Verpflichteten (Name, Lizenz, BIC/BLZ).
- Angaben zum Verdächtigen (soweit bekannt).
- Beschreibung der Transaktion (Betrag, Datum, IBAN, Verwendungszweck).
- Sachverhaltsdarstellung (Freitext) mit Begründung des Verdachts.
- Angabe, ob die Transaktion ausgeführt oder noch ausstehend ist.

Die FIU analysiert die Meldungen, reichert sie mit eigenen Daten an und leitet sie bei hinreichendem
Anfangsverdacht an die zuständigen Strafverfolgungsbehörden weiter.

### Tipping-Off-Verbot (§ 47 GwG)

§ 47 GwG untersagt es dem Verpflichteten und seinen Mitarbeitern, den Betroffenen oder Dritte darüber
zu informieren, dass eine Verdachtsmeldung erstattet wurde oder wird, oder dass eine Ermittlung läuft.

**Zweck:** Verhinderung der Spurenverwischung (Flucht von Vermögenswerten, Vernichtung von Beweisen)
durch den Verdächtigen.

**Ausnahmen:** § 47 Abs. 2 GwG erlaubt den Informationsaustausch zwischen Verpflichteten derselben
Gruppe sowie zwischen Finanzinstituten in begründeten Fällen zur Verhinderung von Geldwäsche
(Group-Level-Exception).

**Praktische Konsequenzen:**
- Kontosperrung ohne Mitteilung des Grundes möglich und erforderlich.
- Rückfragen des Kunden sind ausweichend zu beantworten.
- Interne Kommunikation über die Verdachtsmeldung ist auf Need-to-know-Basis zu beschränken.

### STR vs. SAR — Begriffliche Abgrenzung

| Merkmal | STR (Suspicious Transaction Report) | SAR (Suspicious Activity Report) |
|---|---|---|
| Bezug | Einzelne Transaktion | Gesamtes Verhaltensmuster / Aktivität |
| Verwendung | FATF, EU, Deutschland (GwG) | USA (FinCEN), UK (NCA) |
| Auslöser | Verdächtige Transaktion | Verdächtige Aktivität ohne zwingend Transaktion |
| Rechtsbasis DE | § 43 GwG | Nicht gebräuchlich in DE |

In Deutschland ist die Meldung nach § 43 GwG technisch ein STR, deckt aber auch aktivitätsbezogene
Sachverhalte ab (z. B. Identitätsverweigerung ohne Transaktion).

### Konsequenzen bei Nichtmeldung (§ 56 GwG)

§ 56 GwG normiert Bußgeldtatbestände für Verstöße gegen das GwG:

- Unterlassene oder verspätete Verdachtsmeldung: Bußgeld bis **1 Mio. EUR** (§ 56 Abs. 1 Nr. 67 GwG).
- Bei schwerwiegenden, wiederholten oder systematischen Verstößen: bis zu **5 Mio. EUR** oder
  10 % des jährlichen Gesamtumsatzes — je nachdem, welcher Betrag höher ist (§ 56 Abs. 2 GwG).
- Namentliche Veröffentlichung auf der BaFin-Website (Naming & Shaming, § 57 GwG).
- Strafrechtlich: Beihilfe zur Geldwäsche nach § 261 StGB, wenn die Nichtmeldung vorsätzlich
  zur Verschleierung dient.

## Ablauf / Prozess

```mermaid
flowchart TD
    A([Mitarbeiter beobachtet\nauffälligen Sachverhalt]) --> B{Begründeter\nVerdacht?}
    B -->|Nein| C([Dokumentation &\nweiter beobachten])
    B -->|Ja| D[Interne Meldung an\nGeldwäschebeauftragten\n§ 43 Abs. 1 GwG]
    D --> E[GWB prüft Sachverhalt\nund dokumentiert]
    E --> F{Meldung an\nFIU erforderlich?}
    F -->|Nein| G[Ablehnung mit\nDokumentation]
    F -->|Ja| H[Externe Meldung via\ngoAML-Portal an FIU\n§ 43 Abs. 1 GwG]
    H --> I{Transaktion\nnoch offen?}
    I -->|Ja — Wartefrist| J[Warten auf FIU-Freigabe\noder 3 Werktage § 46 GwG]
    I -->|Nein — bereits ausgeführt| K[Meldung dokumentieren]
    J --> L{FIU-Freigabe\nerteilt?}
    L -->|Ja| M[Transaktion ausführen]
    L -->|Nein / Frist abgelaufen| M
    K --> N([Tipping-Off-Verbot\n§ 47 GwG beachten])
    M --> N
    G --> O([Weiterführung wie\nnormal])
```

## Häufige Missverständnisse

**1. „Ich muss erst sicher sein, dass Geldwäsche vorliegt, bevor ich melde."**
Falsch. § 43 GwG setzt nur einen Verdacht voraus, keinen Beweis. Die Beurteilung, ob tatsächlich
Geldwäsche vorliegt, obliegt den Strafverfolgungsbehörden, nicht dem Verpflichteten. Eine zu hohe
Hemmschwelle führt zu unterlassenen Meldungen und den damit verbundenen Bußgeldrisiken.

**2. „Nach einer Meldung muss ich die Transaktion sofort stoppen."**
Falsch. § 46 GwG regelt, dass die Transaktion zunächst nicht ausgeführt werden soll, bis die FIU
zustimmt oder drei Werktage vergangen sind. In Ausnahmefällen (z. B. wenn das Stoppen die Ermittlung
gefährden würde) kann die Ausführung im Absprache mit der FIU dennoch erfolgen. Es gibt keine
automatische Sperrpflicht.

**3. „Das Tipping-Off-Verbot gilt nur gegenüber dem Verdächtigen selbst."**
Falsch. § 47 GwG verbietet die Information an **jede** Dritte Person — also auch Geschäftspartner
des Kunden, Familienmitglieder oder andere Institute, sofern keine gesetzliche Ausnahme greift.
Auch interne Weitergabe an nicht beteiligte Mitarbeiter kann problematisch sein.

## Querverweise

- Voraussetzung: [KYC, CDD & EDD](./kyc-cdd-edd.md)
- Vertiefung: [Sanktionslisten-Screening](./sanktionslisten-screening.md)
- Verwandte Themen: [ZAG und BaFin-Lizenztypen](./zag-bafin-lizenztypen.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [Geldwäschegesetz (GwG) — §§ 43–47, 56](https://www.gesetze-im-internet.de/gwg_2017/) | Gesetz | ⭐⭐⭐⭐⭐ |
| [BaFin AuA GwG — Auslegungs- und Anwendungshinweise](https://www.bafin.de/SharedDocs/Veroeffentlichungen/DE/Auslegungsentscheidung/2021/ae_210330_AuA_GwG.html) | Behördenleitfaden | ⭐⭐⭐⭐⭐ |
| [FIU Deutschland — Jahresbericht 2023](https://www.zoll.de/DE/Fachthemen/Finanzkontrolle/FIU-Deutschland/FIU-Deutschland_node.html) | Jahresbericht | ⭐⭐⭐⭐⭐ |
| [goAML-Portal der FIU](https://goaml.fiu.bund.de) | Behördenportal | ⭐⭐⭐⭐ |
| [FATF — 40 Recommendations (Rec. 20 STR)](https://www.fatf-gafi.org/en/topics/fatf-recommendations.html) | Internationaler Standard | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Ein Bankmitarbeiter bemerkt, dass ein Kunde regelmäßig Bareinzahlungen knapp unterhalb von 10.000 EUR
   vornimmt. Liegt ein meldepflichtiger Verdacht vor? Welche Rechtsgrundlage greift, und welche
   Schritte sind einzuleiten?

2. Der Geldwäschebeauftragte entscheidet, eine interne Meldung nicht an die FIU weiterzuleiten.
   Welche Dokumentationspflichten bestehen? Welche Konsequenzen drohen, wenn die BaFin die Entscheidung
   im Nachhinein als unzutreffend beurteilt?

3. Ein Kunde fragt, warum seine Überweisung seit zwei Tagen nicht ausgeführt wurde. Wie darf der
   Mitarbeiter antworten? Welche rechtliche Regelung ist maßgeblich, und was darf er unter keinen
   Umständen sagen?

4. Erläutern Sie den Unterschied zwischen STR und SAR. Warum verwendet Deutschland primär den
   STR-Begriff, und in welchen Fällen kann auch ohne konkrete Transaktion eine Meldung erforderlich sein?

5. Welche Bußgelder drohen bei systematischer Nichtmeldung? Nennen Sie die konkreten Beträge und
   zusätzliche Sanktionsmechanismen nach dem GwG.
