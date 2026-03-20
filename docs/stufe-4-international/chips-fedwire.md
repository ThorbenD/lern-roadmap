---
title: "CHIPS und Fedwire — USD-Großbetragszahlungssysteme"
stufe: 4
kategorie: "Internationaler Zahlungsverkehr"
status: "draft"
letzte_pruefung: "2026-03-20"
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

> - Fedwire Funds Service als RTGS der Federal Reserve Banks vollständig beschreiben.
> - CHIPS (Clearing House Interbank Payments System) als multilaterales Netting-System mit RTGS-artiger Finalität erklären.
> - Verstehen, warum USD-Zahlungen immer durch das US-Bankensystem geroutet werden müssen.
> - Die Rolle beider Systeme im internationalen USD-Zahlungsverkehr einordnen.

## Einordnung

Wer USD-Zahlungen verarbeitet, muss die US-amerikanischen Großbetragszahlungssysteme verstehen. Fedwire und CHIPS sind die beiden zentralen Systeme für USD-Großbetragszahlungen — und ihre Funktionsweise erklärt, warum USD-Zahlungen zwischen europäischen Banken dennoch über US-Systeme abgewickelt werden müssen.

## Inhalt

### Fedwire Funds Service

**Betreiber:** Federal Reserve Banks (12 District Banks, operationell koordiniert durch die Federal Reserve Bank of New York — FRBNY)

**Rechtsgrundlage:** Fedwire Funds Service wird unter der Aufsicht des Federal Reserve System betrieben. Rechtliche Grundlage: Federal Reserve Act, Regulation J (12 CFR Part 210).

**Systemtyp:** RTGS — Real-Time Gross Settlement

**Währung:** USD ausschließlich

#### Öffnungszeiten Fedwire

| Tag | Öffnungszeiten (Eastern Time) |
|---|---|
| Montag–Freitag | 21:00 Uhr (Vortag) bis 18:30 Uhr |
| Samstag/Sonntag/US-Feiertage | Geschlossen |

Fedwire öffnet um 21:00 Uhr des Vortages (ET) — also faktisch bereits am frühen Morgen europäischer Zeit. Das Ende um 18:30 Uhr ET (Mitternacht MEZ) begrenzt die Verarbeitungsfenster für europäische Institutionen.

**Abwicklungsvolumen:** Täglich ca. 4–5 Billionen USD (ca. 800.000–900.000 Transaktionen täglich, Stand 2023)

#### Fedwire-Teilnehmer

Nur Institutionen mit einem Konto bei einer Federal Reserve Bank können direkt an Fedwire teilnehmen:
- US-Depositenbanken (nationale und staatlich zugelassene Banken)
- US-Niederlassungen und Agenturen ausländischer Banken (mit Fed-Konto)
- Spar- und Darlehensvereinigungen, Kreditgenossenschaften
- US-Regierungsstellen

**Schlüsselpunkt:** Eine europäische Bank ohne US-Präsenz kann nicht direkt an Fedwire teilnehmen. Sie benötigt eine US-Korrespondenzbank als Intermediär.

#### Fedwire-Nachrichtenformat

Fedwire verwendet eigene Nachrichtenformate (nicht SWIFT MT). Seit 2023 laufende Migration auf ISO 20022-basierte Formate (Fedwire ISO 20022 Modernization Program). Abrechnungsnachrichten enthalten: ABA-Routing-Nummer (Sender/Empfänger), Betrag, Imad (Input Message Accountability Data), Omad (Output Message Accountability Data).

### CHIPS (Clearing House Interbank Payments System)

**Betreiber:** The Clearing House (TCH) — ein privates Konsortium großer US-Banken (darunter JPMorgan Chase, Bank of America, Citigroup, Wells Fargo, Deutsche Bank, HSBC, BNP Paribas)

**Systemtyp:** Multilaterales Netting mit Echtzeit-Finalität — ein Hybrid aus DNS und RTGS

**Währung:** USD ausschließlich

#### CHIPS-Mechanismus: Proprietary Multilateral Netting

CHIPS ist kein klassisches RTGS (jede Zahlung sofort einzeln abgewickelt) und kein klassisches DNS (Aufrechnung am Ende des Tages). Stattdessen verwendet CHIPS einen proprietären Algorithmus, der kontinuierlich nach Netting-Möglichkeiten sucht:

1. Zahlungsaufträge werden in eine CHIPS-Warteschlange gestellt
2. CHIPS-Algorithmus sucht kontinuierlich nach bilateralen und multilateralen Aufhebungsmengen
3. Bei Auffindung eines Netting-Sets: Sofortige finales Settlement (irrevocable)
4. Verbleibende Positionen am Tagesende: Settlement über Fedwire

**Liquiditätseinsparung:** Bis zu 95% gegenüber einem reinen RTGS-System. Beispiel: Ohne CHIPS müsste jede Bank für jede Zahlung vorab Liquidität vorhalten. Durch Netting reichen deutlich kleinere Positionen.

**Echtzeit-Finalität trotz Netting:**
Anders als bei klassischen DNS-Systemen (wo Settlement-Finalität erst am Tagesende eintritt) sind bei CHIPS alle genetteten Transaktionen sofort final und unwiderruflich. Kein Settlement-Risiko für bereits verarbeitete Transaktionen.

#### CHIPS-Öffnungszeiten

| Aktivität | Uhrzeit (Eastern Time) |
|---|---|
| Öffnung | 21:00 Uhr (Vortag) |
| Regular Payment Processing | 09:00–17:00 Uhr |
| End-of-Day Netting | 17:00 Uhr |
| Final Fedwire Settlement | bis 18:00 Uhr |

#### CHIPS-Teilnehmer

Ca. 50 globale Großbanken mit US-Präsenz. Darunter:
- Alle großen US-Banken (JPMorgan Chase, Bank of America, Citigroup, Wells Fargo)
- Internationale Großbanken mit US-Tochter oder -Niederlassung: Deutsche Bank, BNP Paribas, Barclays, HSBC, UBS, Credit Suisse (bis 2023), Société Générale, Standard Chartered

**CHIPS-UID:** Jeder Teilnehmer hat eine 6-stellige CHIPS Universal Identifier (UID) — vergleichbar mit der BIC in SEPA.

**Abwicklungsvolumen:** Täglich ca. 1,8 Billionen USD (ca. 500.000 Transaktionen täglich, Stand 2023)

### Warum müssen USD-Zahlungen immer durch die USA?

**Kernprinzip:** USD-Settlement erfordert letztlich ein Konto bei der Federal Reserve.

**Erklärung:** Jede USD-Zahlung ist letztlich eine Umbuchung zwischen Konten bei der Federal Reserve (Fedwire). Es gibt kein offshore-USD-Settlement-System mit echter Finalität außerhalb des US-Fedwire-Systems.

**Analogie:** So wie Euro-Settlement letztlich über Konten bei der EZB/nationalen Zentralbanken im T2-System stattfindet, findet USD-Settlement über Fed-Konten statt.

**Konsequenz für europäische Banken:**
Wenn Deutsche Bank Frankfurt eine USD-Zahlung von 10 Millionen USD an BNP Paribas Paris sendet:
- Transaktion läuft über die US-Niederlassungen beider Banken
- Deutsche Bank USA sendet über CHIPS/Fedwire an BNP Paribas USA
- Effektiv: Umbuchung zwischen Fed-Konten in New York
- Deutsche Bank Frankfurt und BNP Paribas Paris haben kein Fed-Konto → US-Intermediäre nötig

**USD-Dominanz als systemische Eigenschaft:**
Die Notwendigkeit, USD-Zahlungen über US-Systeme zu routen, gibt den USA erheblichen geopolitischen Einfluss. US-Sanktionen (OFAC) können USD-Zahlungen blockieren, da sie durch US-Systeme gehen oder US-Banken als Korrespondenten nutzen — unabhängig davon, ob die Transaktion einen US-Bezug hat.

### Fedwire vs. CHIPS: Wer nutzt was?

| Kriterium | Fedwire | CHIPS |
|---|---|---|
| Betreiber | Federal Reserve (öffentlich) | The Clearing House (privat) |
| Systemtyp | Reines RTGS | Multilaterales Netting + Finalität |
| Teilnehmer | ~9.000 (alle Fed-Kontoinhaber) | ~50 Großbanken |
| Tagesvolumen (USD) | ~4–5 Billionen | ~1,8 Billionen |
| Transaktionen/Tag | ~800.000–900.000 | ~500.000 |
| Typische Nutzer | Alle Banken, US-Regierung, Geldmarkt | Internationale Großbetragszahlungen |
| Liquiditätsbedarf | Hoch (brutto) | Niedrig (Netting) |
| Nutzungsgebühren | Günstig | Höher (aber Liquiditätsvorteil) |

**Wer nutzt was in der Praxis:**
- **Fedwire:** US-Inlandszahlungen, US-Staatsanleihen-Settlement (Fedwire Securities), Interbank-Liquiditätstransfers, US-Regierungszahlungen
- **CHIPS:** Internationale USD-Korrespondenzbankzahlungen, Devisenhandel-Settlement (USD-Leg), Eurodollar-Transaktionen, internationale Trade-Finance-Zahlungen

### CHIPS als globales USD-Clearinghaus

Obwohl CHIPS ein US-System ist, verarbeitet es den Großteil des internationalen USD-Handels. Der Eurodollar-Markt (USD-Bankgeschäfte außerhalb der USA) ist faktisch auf CHIPS angewiesen. Eurodollar-Einlagen bei europäischen Banken werden letztlich über CHIPS-Teilnehmer in New York abgewickelt.

**Kritische Infrastruktur:**
CHIPS ist als SIFMI (Systemically Important Financial Market Infrastructure) anerkannt und unterliegt der Aufsicht durch die Federal Reserve und das New York State Department of Financial Services.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant DE as Deutsche Bank Frankfurt
    participant DEUSA as Deutsche Bank USA (New York)
    participant CHIPS as CHIPS
    participant BNPUSA as BNP Paribas USA (New York)
    participant BNP as BNP Paribas Paris

    DE->>DEUSA: USD-Zahlungsauftrag 10 Mio USD<br/>(SWIFT MT202 oder pacs.009)
    Note over DEUSA: Deutsche Bank USA<br/>hat CHIPS-Teilnahme

    DEUSA->>CHIPS: CHIPS Payment Message<br/>10 Mio USD → BNP USA
    Note over CHIPS: Netting-Algorithmus prüft<br/>Aufhebungsmöglichkeiten

    CHIPS->>BNPUSA: Settlement final (irrevocable)<br/>10 Mio USD gutgeschrieben
    Note over CHIPS,BNPUSA: Alternatively: Fedwire<br/>wenn kein CHIPS-Netting möglich

    BNPUSA->>BNP: USD-Zahlungsbestätigung<br/>(SWIFT MT910 oder camt.054)
    Note over DE,BNP: Beide EU-Banken ohne<br/>Fed-Konto → US-Intermediäre nötig
```

## Häufige Missverständnisse

**1. "CHIPS ist eine Behörde wie die Fed"**
CHIPS wird von The Clearing House betrieben — einem privatem Konsortium großer Banken. Die Federal Reserve betreibt Fedwire. Beide sind reguliert, aber CHIPS ist privatrechtlich.

**2. "Fedwire verarbeitet mehr Wert als CHIPS"**
Fedwire hat höheres Gesamtvolumen (4–5 Billionen vs. 1,8 Billionen USD täglich), aber CHIPS verarbeitet den überwiegenden Teil der internationalen USD-Großbetragszahlungen. Fedwire verarbeitet viele kleinere Transaktionen und US-Regierungszahlungen.

**3. "Europäische Banken können CHIPS direkt nutzen"**
Nur Banken mit US-Präsenz und Fed-Konto können direkt teilnehmen. Europäische Banken ohne US-Tochter/Niederlassung brauchen eine US-Korrespondenzbank.

**4. "CHIPS hat kein Settlement-Risiko weil es DNS ist"**
CHIPS' Innovation ist, dass genettete Transaktionen sofort final sind — anders als bei klassischem DNS (where risk persists until end-of-day settlement). Verbleibende Positionen werden über Fedwire endgültig abgewickelt.

## Querverweise

- Voraussetzung: [RTGS-Grundlagen](../stufe-1-fundamentals/rtgs-grundlagen.md), [Korrespondenzbanken](../stufe-1-fundamentals/korrespondenzbanken-nostro-vostro.md)
- Vertiefung: [Korrespondenzbanken vertieft](korrespondenzbanken-vertieft.md), [Internationale Zahlungssysteme](internationale-zahlungssysteme-ueberblick.md)
- Verwandte Themen: [Herstatt-Risiko](../stufe-7-experten/herstatt-risiko.md), [SWIFT MT-Nachrichten](swift-mt-nachrichten.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [Federal Reserve: Fedwire Funds Service](https://www.federalreserve.gov/paymentsystems/fedwire_funds_service.htm) | Offizielle Fed-Dokumentation | ⭐⭐⭐⭐⭐ |
| [The Clearing House: CHIPS](https://www.theclearinghouse.org/payment-systems/chips) | CHIPS-Betreiber | ⭐⭐⭐⭐⭐ |
| [BIS CPMI: Red Book US](https://www.bis.org/cpmi/publ/d97.htm) | BIS-Überblick | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Warum kann eine europäische Bank ohne US-Präsenz keine USD-Zahlung direkt über Fedwire abwickeln?
2. Erklären Sie den CHIPS-Mechanismus: Wie erzielt CHIPS bis zu 95% Liquiditätseinsparung und gleichzeitig Echtzeit-Finalität?
3. Was ist der wesentliche Unterschied zwischen Fedwire und CHIPS hinsichtlich Betreiber, Teilnehmerkreis und typischer Nutzung?
4. Warum geben die USA durch das USD-Settlement-System geopolitischen Einfluss auf internationale Zahlungen — auch wenn keine US-Parteien beteiligt sind?
5. Was passiert mit CHIPS-Positionen, die am Ende des Tages nicht durch multilaterales Netting aufgelöst wurden?
