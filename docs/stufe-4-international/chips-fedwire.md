---
title: "CHIPS und Fedwire — USD-Großbetragszahlungssysteme"
stufe: 4
kategorie: "Internationaler Zahlungsverkehr"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "Federal Reserve: Fedwire Funds Service"
  - "The Clearing House: CHIPS Reference Guide"
  - "BIS CPMI: Red Book — Payment Systems in the United States"
verwandte_themen:
  - "internationale-zahlungssysteme-ueberblick.md"
  - "korrespondenzbanken-vertieft.md"
  - "../stufe-1-fundamentals/rtgs-grundlagen.md"
---

# CHIPS und Fedwire — USD-Großbetragszahlungssysteme

## Lernziel

> - Fedwire als RTGS der Federal Reserve und CHIPS als multilaterales Netting-System mit Echtzeit-Finalität beschreiben.
> - Erklären, warum USD-Zahlungen immer durch das US-Bankensystem geroutet werden müssen.

## Einordnung

Fedwire und CHIPS sind die beiden zentralen USD-Großbetragssysteme. Wer USD verarbeitet, muss verstehen, warum jede USD-Zahlung — auch zwischen europäischen Banken — über US-Konten abgewickelt wird.

## Inhalt

### Fedwire vs. CHIPS im Vergleich

| Kriterium | Fedwire | CHIPS |
|---|---|---|
| Betreiber | Federal Reserve (öffentlich) | The Clearing House (privat) |
| Systemtyp | Reines RTGS | Multilaterales Netting + Finalität |
| Teilnehmer | ~9.000 (alle Fed-Kontoinhaber) | ~50 Großbanken |
| Tagesvolumen | ~4–5 Bio. USD | ~1,8 Bio. USD |
| Öffnung (ET) | 21:00 Vortag bis 18:30 | 21:00 Vortag bis 18:00 |
| Typische Nutzung | Inlandszahlungen, US-Regierung | Int. Korrespondenzbankzahlungen |
| Liquiditätsbedarf | Hoch (brutto) | Niedrig (bis 95% Einsparung) |

### CHIPS-Mechanismus

CHIPS ist ein Hybrid: kein klassisches DNS, kein reines RTGS. Der proprietäre Algorithmus sucht kontinuierlich nach bi- und multilateralen Netting-Möglichkeiten und setzt sofort final ab (irrevocable). Verbleibende Positionen am Tagesende werden über Fedwire abgewickelt.

### Warum müssen USD-Zahlungen durch die USA?

USD-Settlement erfordert letztlich ein Konto bei der Federal Reserve — es gibt kein offshore-USD-Settlement mit echter Finalität. Wenn Deutsche Bank Frankfurt 10 Mio. USD an BNP Paribas Paris sendet, laufen die Transaktionen über deren US-Niederlassungen und CHIPS/Fedwire.

**Geopolitische Konsequenz:** US-Sanktionen (OFAC) können USD-Zahlungen blockieren, auch ohne US-Parteien — weil die Zahlung über US-Systeme geht.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant DE as Deutsche Bank Frankfurt
    participant DEUSA as Deutsche Bank USA (New York)
    participant CHIPS as CHIPS
    participant BNPUSA as BNP Paribas USA (New York)
    participant BNP as BNP Paribas Paris

    DE->>DEUSA: USD-Zahlungsauftrag 10 Mio USD<br/>(pacs.009)
    DEUSA->>CHIPS: CHIPS Payment Message<br/>10 Mio USD → BNP USA
    Note over CHIPS: Netting-Algorithmus prüft<br/>Aufhebungsmöglichkeiten
    CHIPS->>BNPUSA: Settlement final (irrevocable)
    BNPUSA->>BNP: camt.054 Gutschriftsanzeige
    Note over DE,BNP: Beide EU-Banken ohne<br/>Fed-Konto → US-Intermediäre nötig
```

## Häufige Missverständnisse

**„CHIPS ist eine Behörde wie die Fed."** CHIPS wird von The Clearing House betrieben — einem privaten Bankenkonsortium. Die Fed betreibt Fedwire.

**„Europäische Banken können CHIPS direkt nutzen."** Nur Banken mit US-Präsenz und Fed-Konto nehmen direkt teil. Europäische Banken ohne US-Tochter brauchen eine US-Korrespondenzbank.

## Querverweise

- Voraussetzung: [RTGS-Grundlagen](../stufe-1-fundamentals/rtgs-grundlagen.md)
- Vertiefung: [Korrespondenzbanken vertieft](korrespondenzbanken-vertieft.md), [Internationale Zahlungssysteme](internationale-zahlungssysteme-ueberblick.md)
- Verwandte Themen: [SWIFT MT-Nachrichten](swift-mt-nachrichten.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [Federal Reserve: Fedwire](https://www.federalreserve.gov/paymentsystems/fedwire_funds_service.htm) | Offizielle Fed-Dokumentation | ⭐⭐⭐⭐⭐ |
| [The Clearing House: CHIPS](https://www.theclearinghouse.org/payment-systems/chips) | CHIPS-Betreiber | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Warum kann eine europäische Bank ohne US-Präsenz USD-Zahlungen nicht direkt über Fedwire abwickeln?
2. Wie erzielt CHIPS bis zu 95% Liquiditätseinsparung und gleichzeitig Echtzeit-Finalität?
3. Welche geopolitische Konsequenz hat die Notwendigkeit, USD-Zahlungen über US-Systeme zu routen?
