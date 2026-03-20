---
title: "BIC und IBAN — Aufbau und Standards"
stufe: 1
kategorie: "Grundlagen Geldwesen"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "ISO 13616:2020 — IBAN Standard"
  - "ISO 9362:2022 — BIC Standard"
  - "SWIFT: BIC Registry Documentation"
verwandte_themen:
  - "sepa-geschichte-ziele.md"
  - "ueberweisung-dauerauftrag.md"
  - "clearing-vs-settlement.md"
---

# BIC und IBAN — Aufbau und Standards

## Lernziel

> - Den Aufbau einer IBAN (ISO 13616) und einer BIC (ISO 9362) vollständig erläutern können.
> - Den Modulo-97-Algorithmus zur IBAN-Prüfziffer-Berechnung Schritt für Schritt anwenden können.
> - BIC8 und BIC11 unterscheiden und die Bedeutung des XXX-Suffix erklären.
> - Die Kontonummer-zu-IBAN-Konvertierung für Deutschland beschreiben können.

## Einordnung

IBAN und BIC sind die universellen Identifikatoren im SEPA-Zahlungsverkehr und zunehmend auch international. Ohne ihre korrekte Verwendung schlägt jede Zahlung fehl. Das Verständnis ihres Aufbaus ist Grundvoraussetzung für jede Tätigkeit im Zahlungsverkehr.

## Inhalt

### IBAN — International Bank Account Number

**Standard:** ISO 13616:2020
**Entwickelt:** von IBAN Registrar (SWIFT) und Regulatoren
**Pflichtfeld:** für alle SEPA-Zahlungen seit SEPA-Enddate 2014 (EU 260/2012)

**Aufbau einer IBAN:**
```
[2 Buchstaben Ländercode] [2 Ziffern Prüfziffer] [BBAN (Basic Bank Account Number)]
```

**Beispiel Deutschland:**
```
DE 89 37040044 0532013000

DE     = Länderkennzeichen (ISO 3166)
89     = Prüfziffern (mod 97)
37040044   = Bankleitzahl (BLZ, 8 Stellen)
0532013000 = Kontonummer (10 Stellen, ggf. mit führenden Nullen aufgefüllt)
```

**BBAN Deutschland:**
Die BBAN (Basic Bank Account Number) ist der nationale Teil der IBAN nach Ländercode und Prüfziffer:
- 8 Stellen Bankleitzahl (BLZ)
- 10 Stellen Kontonummer (rechtsbündig, mit führenden Nullen auf 10 Stellen aufgefüllt)
- Gesamt: 18 Stellen BBAN → 22 Stellen IBAN (DE + 2 + 18)

**IBAN-Längen weltweit (Auswahl):**
| Land | Länge | Struktur |
|---|---|---|
| Deutschland | 22 | DE + 2 + 8 BLZ + 10 Kto |
| Frankreich | 27 | FR + 2 + 5 Bankcode + 5 Filiale + 11 Kto + 2 Prüf |
| Großbritannien | 22 | GB + 2 + 4 Sort-Code-BIC + 6 Sort-Code + 8 Kto |
| Schweiz | 21 | CH + 2 + 5 Bank + 12 Kto |
| Niederlande | 18 | NL + 2 + 4 BIC + 10 Kto |

### IBAN-Prüfziffer-Berechnung (Modulo-97-Algorithmus)

Die IBAN-Prüfziffer verhindert Tippfehler. Berechnung:

**Schritt 1:** BBAN an den Anfang stellen, Länderkennzeichen + "00" ans Ende hängen:
```
BBAN + DE + 00
= 37040044 0532013000 + DE + 00
= 370400440532013000DE00
```

**Schritt 2:** Buchstaben durch Zahlen ersetzen (A=10, B=11, ..., Z=35):
```
D = 13, E = 14
370400440532013000 13 14 00
```

**Schritt 3:** Gesamtzahl durch 97 dividieren, Modulo (Rest) berechnen:
```
37040044053201300013 1400 mod 97 = X
98 - X = Prüfziffer
```

**Schritt 4:** Prüfziffer = 98 minus dem Ergebnis aus Schritt 3:
```
Wenn Rest = 9, dann Prüfziffer = 98 - 9 = 89
→ DE89 37040044 0532013000
```

**Validierung:** Prüfung, ob eine IBAN korrekt ist:
- Länderkennzeichen ans Ende, Prüfziffer beibehalten
- Buchstaben ersetzen
- Rest aus Division durch 97 berechnen
- Ergebnis muss = 1 sein

### BIC — Bank Identifier Code

**Standard:** ISO 9362:2022
**Entwickelt und verwaltet:** von SWIFT als einziger Registrierungsstelle weltweit
**Länge:** 8 oder 11 Zeichen

**Aufbau eines BIC:**
```
[4 Buchstaben Bankencode] [2 Buchstaben Ländercode] [2 Buchstaben/Ziffern Ortskennung] [3 Buchstaben Branch-Code (optional)]
```

**Beispiel:**
```
COBADEFFXXX

COBA = Commerzbank (Bankcode, 4 Buchstaben)
DE   = Deutschland (ISO 3166 Ländercode)
FF   = Frankfurt (Ortskennung, 2 Zeichen)
XXX  = Hauptstelle (Branch-Code, 3 Buchstaben)
```

**BIC8 vs. BIC11:**
- **BIC8:** Ohne Branch-Code (Kurzform). Adressiert die Hauptstelle/Primary Office einer Bank.
- **BIC11:** Mit 3-stelligem Branch-Code. XXX = Hauptstelle (synonym zu BIC8). Andere 3-stellige Codes adressieren spezifische Filialen oder Abteilungen.

**Beispiel:**
- `COBADEFF` = BIC8, adressiert Commerzbank Frankfurt
- `COBADEFFXXX` = BIC11, identisch mit BIC8 (XXX = Hauptstelle)
- `COBADEFFGMU` = BIC11, adressiert spezifische Commerzbank-Filiale

**BIC-Arten:**
- **Live BIC:** Für Echtzeit-Nachrichtenverkehr
- **Test BIC:** Erkennbar an 0 als 8. Zeichen (z.B. `COBADEFF0XX`)
- **Passive BIC:** Registriert, aber keine aktive SWIFT-Anbindung

### BIC-Registrierung durch SWIFT

SWIFT ist die **einzige globale Registrierungsstelle** für BICs (als ISO Registration Authority nach ISO 9362). Banken beantragen ihren BIC bei SWIFT:
1. Mitgliedschaft oder Limited Member Status bei SWIFT beantragen
2. BIC-Vergabeanfrage mit Nachweis Bankstatus
3. Jährliche Registrierungsgebühr

Das **SWIFT BIC Register** ist öffentlich abrufbar und enthält alle registrierten BICs.

### BIC-Pflicht bei SEPA

Seit dem SEPA-Enddate 2014 (EU 260/2012) ist für Inlands-SEPA-Zahlungen innerhalb der EU **kein BIC mehr erforderlich** — die IBAN reicht. Banken müssen den BIC selbst ermitteln (BIC-to-IBAN-Mapping). Für grenzüberschreitende Zahlungen außerhalb des SEPA-Raums (z.B. USD-Zahlungen) bleibt der BIC weiterhin notwendig.

### Kontonummer-zu-IBAN-Konvertierung in Deutschland

Die Konvertierung erfordert die Bankleitzahl (BLZ) und die Kontonummer:

1. Kontonummer auf 10 Stellen mit führenden Nullen auffüllen
2. BLZ (8 Stellen) + aufgefüllte Kontonummer (10 Stellen) = 18 Stellen BBAN
3. Prüfziffer nach Modulo-97-Algorithmus berechnen
4. IBAN = "DE" + Prüfziffer + BBAN

**Besonderheit:** Einige Banken haben eigene Konvertierungsregeln, die von der Standardmethode abweichen (z.B. Bayerische Hypo- und Vereinsbank, Postbank). Diese sind in der Bankleitzahldatei der Bundesbank dokumentiert (Feld "IBAN-Regel-Nummer").

## Häufige Missverständnisse

**1. "BIC und SWIFT-Code sind verschiedene Dinge"**
BIC und SWIFT-Code sind identisch. BIC ist die offizielle ISO-Bezeichnung; SWIFT-Code ist der Branchenname. In SWIFT-Nachrichten heißt es BIC; in der Bankpraxis oft "SWIFT-Code".

**2. "Die IBAN ersetzt die Kontonummer vollständig"**
Die IBAN enthält die Kontonummer und die BLZ als Teil des BBAN. Sie ergänzt diese Identifikatoren, ersetzt sie aber nicht vollständig im nationalen Kontext (z.B. für interne Bankbuchungen).

**3. "BIC8 und BIC11 mit XXX sind verschieden"**
Sie sind funktional identisch. COBADEFF und COBADEFFXXX adressieren dieselbe Institution (Hauptstelle). Einige Systeme akzeptieren nur BIC11 — dann muss XXX angehängt werden.

**4. "Der BIC ist für alle SEPA-Zahlungen noch Pflicht"**
Seit 2014 (für Privatkunden) bzw. 2016 (endgültig) ist der BIC für Inlands-SEPA-Zahlungen nicht mehr vom Kunden anzugeben. Die Bank ermittelt ihn selbst aus der IBAN. Für Non-SEPA-Auslandszahlungen bleibt der BIC jedoch erforderlich.

## Querverweise

- Voraussetzung: [Giralgeld vs. Zentralbankgeld](giralgeld-vs-zentralbankgeld.md)
- Vertiefung: [SEPA Geschichte und Ziele](../stufe-3-europa/sepa-geschichte-ziele.md), [SEPA-Überweisung](../stufe-2-inland/ueberweisung-dauerauftrag.md)
- Verwandte Themen: [SWIFT Netzwerk und Governance](../stufe-4-international/swift-netzwerk-governance.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [SWIFT BIC Registry](https://www.swift.com/standards/data-standards/bic) | Offizielle Datenbank | ⭐⭐⭐⭐⭐ |
| [ISO 13616 IBAN Standard](https://www.iso.org/standard/81090.html) | ISO-Standard | ⭐⭐⭐⭐⭐ |
| [ISO 9362 BIC Standard](https://www.iso.org/standard/84288.html) | ISO-Standard | ⭐⭐⭐⭐⭐ |
| [Bundesbank: Bankleitzahldatei](https://www.bundesbank.de/de/aufgaben/unbarer-zahlungsverkehr/serviceangebot/bankleitzahlen/download-bankleitzahlen-602592) | Offizielle Datei | ⭐⭐⭐⭐⭐ |
| [IBAN Registry (SWIFT)](https://www.swift.com/standards/data-standards/iban/iban-format-registration-service) | IBAN-Länderformate | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was bedeuten die einzelnen Elemente der deutschen IBAN DE89370400440532013000? Benennen Sie Länderkennzeichen, Prüfziffer, BLZ und Kontonummer.
2. Beschreiben Sie den Modulo-97-Algorithmus zur IBAN-Prüfziffer-Berechnung in vier Schritten.
3. Was ist der Unterschied zwischen einem BIC8 und einem BIC11 mit dem Branch-Code "XXX"?
4. Wer registriert BICs und warum ist SWIFT als einzige Registrierungsstelle sinnvoll?
5. Seit wann ist der BIC für SEPA-Überweisungen innerhalb der EU nicht mehr vom Kunden anzugeben?
