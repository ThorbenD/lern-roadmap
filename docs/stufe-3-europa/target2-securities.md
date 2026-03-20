---
title: "TARGET2-Securities (T2S)"
stufe: 3
kategorie: "Europäischer Zahlungsverkehr"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "EZB: T2S User Detailed Functional Specifications"
  - "EZB: T2S Annual Statistics"
  - "BIS CPMI: Securities settlement systems worldwide"
verwandte_themen:
  - "target2-vertieft.md"
  - "../stufe-1-fundamentals/clearing-vs-settlement.md"
  - "../stufe-7-experten/intraday-liquiditaet.md"
---

# TARGET2-Securities (T2S)

## Lernziel

> - T2S als europäische Wertpapierabwicklungsplattform erklären und seine Rolle im europäischen Kapitalmarkt einordnen.
> - Das DvP-Prinzip (Delivery versus Payment) und seine Bedeutung für die Risikoelimination verstehen.
> - Die Verbindung zwischen T2S (Wertpapierseite) und T2/TARGET2 (Geldseite) beschreiben.
> - Die am T2S teilnehmenden CSDs kennen.

## Einordnung

T2S ist eine der bedeutendsten Infrastrukturprojekte des Eurosystems nach TARGET2 selbst. Durch die Zentralisierung der Wertpapierabwicklung auf einer Plattform werden grenzüberschreitende Wertpapiergeschäfte in Europa erheblich vereinfacht und das Settlement-Risiko reduziert.

## Inhalt

### Was ist T2S?

**TARGET2-Securities (T2S)** ist die einheitliche europäische Plattform für das Settlement (Abwicklung) von Wertpapiertransaktionen:
- **Betreiber:** EZB im Auftrag des Eurosystems
- **Start:** 2015 (schrittweise Migration, vollständig 2017)
- **Prinzip:** DvP (Delivery versus Payment) — simultane Lieferung von Wertpapieren und Zahlung in Zentralbankgeld
- **Teilnehmer:** CSDs (Central Securities Depositories) und deren Mitglieder (Depotbanken, Broker)
- **Währungen:** EUR (Hauptwährung), DKK (Dänemark), HUF (Ungarn), RON (Rumänien)

### Das DvP-Prinzip

**Delivery versus Payment (DvP)** ist das zentrale Sicherheitsprinzip der Wertpapierabwicklung:

**Problem ohne DvP:**
- Käufer A schickt EUR-Zahlung an Verkäufer B
- Verkäufer B liefert Wertpapiere an Käufer A
- Wenn diese Schritte nicht synchronisiert sind: einer der beiden trägt Principal Risk (voller Betrag in Gefahr)

**DvP-Lösung:**
Beide Seiten werden **simultan und bedingt** abgewickelt:
- Wenn Wertpapier geliefert wird, wird Geld automatisch transferiert
- Wenn Geld transferiert wird, werden Wertpapiere automatisch geliefert
- Kein einseitiges Settlement möglich → kein Principal Risk

**Drei DvP-Modelle (BIS):**
- **Modell 1:** Simultanes RTGS auf Gross Basis (Wertpapiere und Geld einzeln, sofort)
- **Modell 2:** Geld via RTGS, Wertpapiere via Net
- **Modell 3:** Beide via Net Settlement

T2S nutzt hauptsächlich Modell 1 (Gross DvP in Echtzeit).

### Architektur: T2S und T2/TARGET2

T2S ist technisch in das T2-Ökosystem integriert. Die Geldseite der Wertpapierabwicklung läuft über:

**DCA in T2S (Dedicated Cash Account):**
- Ähnlich wie DCA in TIPS: Spezialkonto für die Geldseite von Wertpapiergeschäften
- Verknüpft mit dem PM-Account des Direktteilnehmers in T2
- Gelder können zwischen DCA und PM-Account transferiert werden

**Verbindung:**
```
CSD-Mitglied → DCA in T2S ← → PM-Account in T2
                    ↓
           Geld-Settlement für Wertpapiergeschäfte in ZBG
```

### CSDs (Central Securities Depositories) in T2S

T2S ist kein direktes Settlement-System für Endnutzer — CSDs sind die Teilnehmer. CSDs führen die Wertpapier-Depotstellen (Effekten-Giro).

**Am T2S teilnehmende CSDs (Auswahl):**
| CSD | Land | Notiz |
|---|---|---|
| Clearstream Banking AG (CBF) | Deutschland | Euroclear-Gruppe |
| Euroclear Bank | Belgien | International CSD |
| IBERCLEAR | Spanien | |
| Monte Titoli | Italien | |
| SIX SIS | Schweiz | Nicht-EU |
| Euroclear France (ESES) | Frankreich | |
| OeKB CSD | Österreich | |
| VP Securities | Dänemark | DKK |

**Nicht in T2S:**
- Euroclear UK (Crest): UK hat sich nicht angeschlossen (post-Brexit problematisch)
- Clearstream Luxembourg (CBL): International CSD, nicht in T2S für den Giro

### Harmonisierung durch T2S

T2S hat zahlreiche Harmonisierungsinitiativen vorangetrieben:

**Corporate Actions:**
Vereinheitlichung der Verarbeitung von Dividenden, Kapitalerhöhungen etc. über verschiedene CSDs hinweg. Das "Corporate Actions Standards" Projekt ist noch nicht vollständig abgeschlossen.

**Settlement Discipline (CSDR):**
Die Central Securities Depositories Regulation (EU 909/2014, CSDR) verpflichtet CSDs, Settlement-Ausfälle zu bestrafen (Pönalen) und Internalisation-Reporting einzuführen. T2S implementiert die technischen Mechanismen.

**Lagerstellen-Harmonisierung:**
Früher: Jeder CSD hatte eigene Regeln für Eröffnung von Wertpapier-Depots. T2S-Harmonisierung erleichtert Cross-Border-Zugänge.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant Käufer as Käufer-Depotbank
    participant T2S as T2S Plattform
    participant Verkäufer as Verkäufer-Depotbank

    Note over Käufer,Verkäufer: Wertpapiergeschäft (Trade Match)

    Käufer->>T2S: Settlement-Instruktion:<br/>Geld liefern (DCA Käufer -1 Mio EUR)<br/>Wertpapiere empfangen (Depot +1000 Anleihen)

    Verkäufer->>T2S: Settlement-Instruktion:<br/>Geld empfangen (DCA Verkäufer +1 Mio EUR)<br/>Wertpapiere liefern (Depot -1000 Anleihen)

    Note over T2S: DvP-Matching:<br/>Beide Instruktionen übereinstimmend?

    T2S->>T2S: Simultanes Settlement:<br/>DCA Käufer: -1 Mio EUR<br/>DCA Verkäufer: +1 Mio EUR<br/>Depot Käufer: +1000 Anleihen<br/>Depot Verkäufer: -1000 Anleihen

    Note over T2S: FINAL und SIMULTAN<br/>Kein Principal Risk!

    T2S->>Käufer: Bestätigung
    T2S->>Verkäufer: Bestätigung
```

## Häufige Missverständnisse

**1. "T2S ist für Privatanleger zugänglich"**
T2S ist eine Großhandels-Infrastruktur für CSDs und deren Mitglieder (Banken, Broker). Privatanleger sehen T2S nicht direkt — ihre Depotbank wickelt über die Wertpapier-Giro-Kette ab.

**2. "T2S und TARGET2/T2 sind dasselbe System"**
T2S ist ein eigenständiger Service innerhalb des T2-Ökosystems, speziell für Wertpapierabwicklung. T2/PM ist für Zahlungen. Beide teilen Liquiditäts-Verbindungen über DCAs, sind aber technisch und operativ unterschiedlich.

**3. "Alle europäischen CSDs sind in T2S"**
Nicht alle CSDs haben sich T2S angeschlossen. UK (Crest) ist nach dem Brexit nicht dabei. Euroclear Luxembourg ist dabei für bestimmte Funktionen, aber nicht vollständig.

## Querverweise

- Voraussetzung: [TARGET2 vertieft](target2-vertieft.md), [Clearing vs. Settlement](../stufe-1-fundamentals/clearing-vs-settlement.md)
- Vertiefung: [Intraday-Liquidität](../stufe-7-experten/intraday-liquiditaet.md)
- Verwandte Themen: [TIPS und Instant Settlement](tips-instant-settlement.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EZB: T2S Dokumentation](https://www.ecb.europa.eu/paym/target/t2s/html/index.en.html) | EZB-Dokumentation | ⭐⭐⭐⭐⭐ |
| [BIS CPMI: Delivery vs. Payment (1992)](https://www.bis.org/cpmi/publ/d06.htm) | BIS-Grundlagenpapier | ⭐⭐⭐⭐⭐ |
| [CSDR — EU 909/2014](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32014R0909) | EU-Verordnung | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was ist das DvP-Prinzip und welches Risiko eliminiert es?
2. Warum sind DCAs in T2S notwendig, und wie unterscheiden sie sich von PM-Accounts in T2?
3. Wer sind die Direktteilnehmer von T2S, und warum sind Privatkunden nicht direkt beteiligt?
4. Welche Harmonisierungsprojekte hat T2S vorangetrieben?
5. Was passiert, wenn eine der beiden Seiten (Käufer oder Verkäufer) bei einem DvP-Settlement ausfällt?
