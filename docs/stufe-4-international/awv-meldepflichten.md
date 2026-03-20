---
title: "AWV-Meldepflichten im Zahlungsverkehr"
stufe: 4
kategorie: "Internationaler Zahlungsverkehr"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "Außenwirtschaftsverordnung (AWV) — insbes. §§ 67–75"
  - "Bundesbank: AWV-Meldepflichten für den Zahlungsverkehr"
  - "Bundesbank: Zahlungsbilanz und Außenwirtschaft"
verwandte_themen:
  - "sanktionspruefung-azv.md"
  - "../stufe-5-compliance/aml-grundlagen.md"
  - "swift-mt-nachrichten.md"
---

# AWV-Meldepflichten im Zahlungsverkehr

## Lernziel

> - Die Meldepflichten nach §§ 67–75 AWV für eingehende und ausgehende Zahlungen vollständig beschreiben.
> - Die Schwellenwerte (12.500 EUR/100.000 EUR) und ihre Konsequenzen kennen.
> - Die Z-Meldungsarten (Z1, Z4, Z5, Z8, Z10) und ihren Verwendungskontext kennen.
> - Die Rolle der Deutschen Bundesbank als Meldestelle für AWV-Zahlungen verstehen.
> - Banken vs. Kunden: Wer meldet was?

## Einordnung

Die AWV-Meldepflichten sind ein spezifisch deutsches Thema, das für jeden im deutschen Zahlungsverkehr tätigen Bankpraktiker praxisrelevant ist. Zahlungen ab 12.500 EUR ins Ausland oder aus dem Ausland lösen Meldepflichten aus — mit spezifischen Formularen und Fristen.

## Inhalt

### Rechtliche Grundlage

**AWV (Außenwirtschaftsverordnung):**
Die AWV ist die Durchführungsverordnung zum Außenwirtschaftsgesetz (AWG). §§ 67–75 AWV regeln die Meldepflichten für grenzüberschreitende Zahlungsströme.

**Zweck der Meldepflichten:**
Die Bundesbank sammelt AWV-Meldungen, um die **Zahlungsbilanz Deutschlands** zu erstellen — die statistische Aufzeichnung aller wirtschaftlichen Transaktionen Deutschlands mit dem Ausland. Diese Daten sind Grundlage für EZB-Statistiken, BIP-Berechnungen und wirtschaftspolitische Entscheidungen.

**Keine AML-Funktion:**
AWV-Meldungen dienen statistischen Zwecken — nicht der Geldwäschebekämpfung. Das ist ein häufiges Missverständnis. AWV und AML/GwG sind getrennte Regime.

### Meldepflichtige Personen

**§ 67 AWV:** Meldepflichtig sind:
- **Gebietsansässige** (in Deutschland ansässige natürliche und juristische Personen)
- Die meldepflichtige **Zahlung muss getätigt oder empfangen** werden
- Schwellenwert: **12.500 EUR** (oder Gegenwert) pro Zahlung oder pro zusammengehörender Gruppe von Zahlungen

**Banken als Stellvertreter:**
Für Überweisungen zwischen Gebietsansässigen und Gebietsfremden (Auslandsüberweisungen) sind die **Banken** verpflichtet, die Z-Meldungen einzuholen und weiterzuleiten.

**Direkte Meldepflicht für Unternehmen:**
Für bestimmte Kontobeziehungen (z.B. Unternehmen halten ausländische Konten) müssen Unternehmen **selbst direkt** an die Bundesbank melden.

### Schwellenwerte

| Schwellenwert | Anwendung |
|---|---|
| Unter 12.500 EUR | Keine Meldepflicht |
| Ab 12.500 EUR | Meldepflicht mit Z-Formular |
| Ab 100.000 EUR | Ausführlichere statistische Erfassung (Z4) |

**Zusammenrechnung:**
Mehrere Zahlungen desselben Tages, die wirtschaftlich zusammengehören (z.B. Teilzahlungen einer Rechnung), werden zusammengerechnet. Splitting zur Unterschreitung des Schwellenwerts ist meldepflichtwidrig.

### Z-Meldungsarten

**Z1 — Eingehende Zahlungen (Inlandskonto, Zahlung aus Ausland)**

Wenn ein Gebietsfremder (Ausländer) einem Gebietsansässigen (Deutschen) eine Zahlung von ≥ 12.500 EUR auf ein deutsches Konto überweist:
- Die empfangende **deutsche Bank** ist meldepflichtig
- Sie fordert den deutschen Kontoinhaber auf, den Verwendungszweck (AWV-Code) mitzuteilen
- Meldung: Innerhalb 7 Arbeitstage nach Gutschrift

**Z4 — Ausgehende Zahlungen (Inlandskonto, Zahlung ins Ausland)**

Wenn ein Gebietsansässiger (Deutscher) einem Gebietsfremden eine Zahlung von ≥ 12.500 EUR überweist:
- Die sendende **deutsche Bank** ist meldepflichtig
- Bank fordert Zahlungsgrund vom Auftraggeber
- Meldung: Innerhalb 7 Arbeitstage nach Ausführung

**Z5 — Wertpapiergeschäfte mit dem Ausland**

Kauf oder Verkauf von Wertpapieren durch Gebietsansässige gegenüber Gebietsfremden ab 12.500 EUR.

**Z8 — Meldung von Forderungen und Verbindlichkeiten gegenüber Ausländern**

Monatliche Meldung bestimmter Forderungen und Verbindlichkeiten; für Unternehmen ab bestimmten Volumenschwellen.

**Z10 — Direktinvestitionen**

Direkte Kapitalbeteiligungen und Direktinvestitionen ab bestimmten Schwellen.

### Meldeformat und -kanal

**Meldung über:**
- **ExtraWeb:** Bundesbank-Portal für elektronische AWV-Meldungen
- Datei-Upload (XML-Format) für Massenverarbeitung
- Historisch: Papierformulare (heute kaum noch)

**Inhalt einer Z-Meldung:**
- Name und Sitz des Meldepflichtigen
- BIC und Kontonummer
- Betrag und Währung
- Wertstellungsdatum
- Land des ausländischen Kontrahenten
- **AWV-Grundgeschäftscode** (dreistellig): Kategorie des wirtschaftlichen Grundgeschäfts

### AWV-Grundgeschäftscodes

Die Grundgeschäftscodes klassifizieren das wirtschaftliche Grundgeschäft:

| Codebereich | Kategorie | Beispiel-Codes |
|---|---|---|
| 1xx | Waren-Exporte/-Importe | 101 Warenexport, 111 Warenimport |
| 2xx | Dienstleistungen | 211 Transport, 221 Touristik |
| 3xx | Einkünfte aus unselbständiger Arbeit | 311 Löhne und Gehälter |
| 4xx | Kapitalerträge | 411 Zinsen, 421 Dividenden |
| 5xx | Laufende Übertragungen | 511 Überweisungen Privatpersonen |
| 6xx | Direktinvestitionen | 611 Erwerb Unternehmensbeteiligung |
| 7xx | Wertpapiertransaktionen | 711 Kauf Aktien |
| 8xx | Finanzderivate | 811 Optionsprämien |
| 9xx | Sonstige Kapitalverkehr | 911 Kredite und Darlehen |

**Praktische Relevanz für Banken:**
Banken fordern vom Kunden den AWV-Code an. Viele Banken haben Pflichtfeld im Online-Banking für Auslandsüberweisungen ab 12.500 EUR: "Verwendungszweck / AWV-Meldung".

### Konsequenzen bei Nichtmeldung

**§ 81 AWG (Außenwirtschaftsgesetz):** Verstöße gegen AWV-Meldepflichten sind Ordnungswidrigkeiten:
- Bußgeld bis zu **30.000 EUR** pro Verstoß
- Bei wiederholten Verstößen: Höhere Bußgelder möglich

**Praktisch:** Die Bundesbank verfolgt Verstöße aktiv, insbesondere bei Muster-Verstößen (systematisches Unterlassen der Meldung).

### Abgrenzung: AWV vs. FATF/GwG vs. Sanktionen

| Regime | Zweck | Schwellenwert | Meldestelle |
|---|---|---|---|
| AWV | Statistik (Zahlungsbilanz) | 12.500 EUR | Bundesbank |
| GwG (AML) | Geldwäschebekämpfung | 15.000 EUR (Barzahlung) | FIU |
| Sanktionsrecht | Terrorismusfinanzierung/Sanktionen | Kein Schwellenwert | BaFin/BMF/BAFA |

**Wichtiger Unterschied:**
AWV-Meldungen gehen an die Bundesbank für statistische Zwecke. GwG-Verdachtsmeldungen gehen an die FIU (Financial Intelligence Unit). AWV-Meldungen lösen keine AML-Prüfung aus.

### Praktische Bankpraxis

**Bank-Workflow bei Auslandsüberweisung ≥ 12.500 EUR:**
1. Kunde erteilt Überweisungsauftrag
2. Bank erkennt: Betrag ≥ 12.500 EUR, Empfänger im Ausland
3. Bank prüft oder fordert **AWV-Grundgeschäftscode** vom Kunden
4. Korrekte Meldung über ExtraWeb an Bundesbank
5. Zahlung wird ausgeführt (AWV-Meldepflicht gilt parallel zur Zahlungsabwicklung)

**Systemtechnische Integration:**
In modernen Kernbankensystemen (Temenos, Finastra, SAP Banking) wird AWV-Meldepflicht automatisch geprüft. Das System blockiert die Auslandsüberweisung bis AWV-Informationen eingegeben wurden (oder Ausnahme-Grund dokumentiert).

## Ablauf / Prozess

```mermaid
graph TD
    A[Auslandsüberweisung > 12.500 EUR] --> B{Gebietsansässiger<br/>als Auftraggeber?}
    B -- Ja --> C[Z4-Meldung erforderlich]
    B -- Nein --> D[Keine AWV-Pflicht für diese Bank]

    C --> E[Bank fordert AWV-Code vom Kunden]
    E --> F{AWV-Code erhalten?}
    F -- Ja --> G[Meldung über ExtraWeb<br/>innerhalb 7 Arbeitstage]
    F -- Nein --> H[Zahlung kann auf Kundenwunsch<br/>trotzdem ausgeführt werden;<br/>Meldepflicht bleibt bestehen]

    G --> I[Bundesbank verarbeitet<br/>für Zahlungsbilanzstatistik]

    J[Eingehende Zahlung > 12.500 EUR] --> K{Von Gebietsfremdem?}
    K -- Ja --> L[Z1-Meldung erforderlich]
    K -- Nein --> D
    L --> G
```

## Häufige Missverständnisse

**1. "AWV-Meldungen dienen der Geldwäschebekämpfung"**
Nein. AWV-Meldungen sind reine Zahlungsbilanz-Statistik für die Bundesbank. Sie haben keinen direkten Zusammenhang mit AML/GwG-Meldungen.

**2. "Alle Auslandsüberweisungen sind meldepflichtig"**
Nur Zahlungen ab dem Schwellenwert von 12.500 EUR (oder Gegenwert in Fremdwährung). Kleinbetragsüberweisungen (z.B. Online-Käufe im Ausland) sind nicht meldepflichtig.

**3. "Der Kunde muss die AWV-Meldung selbst bei der Bundesbank einreichen"**
Für Bankkonten-basierte Zahlungen meldet die Bank stellvertretend. Der Kunde muss der Bank den AWV-Code mitteilen. Nur für bestimmte Direktinvestitionen und ausländische Konten müssen Unternehmen selbst direkt melden.

## Querverweise

- Voraussetzung: [Korrespondenzbanken vertieft](korrespondenzbanken-vertieft.md)
- Vertiefung: [Sanktionsprüfung AZV](sanktionspruefung-azv.md)
- Verwandte Themen: [AML-Grundlagen](../stufe-5-compliance/aml-grundlagen.md), [SWIFT MT-Nachrichten](swift-mt-nachrichten.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [Bundesbank: AWV-Meldepflichten](https://www.bundesbank.de/de/aufgaben/statistiken/aussenwirtschaft/meldewesen-aussenwirtschaft/zahlungsmeldungen) | Offizielle Bundesbank-Anleitung | ⭐⭐⭐⭐⭐ |
| [AWV — Außenwirtschaftsverordnung](https://www.gesetze-im-internet.de/awv_2013/) | Gesetzestext | ⭐⭐⭐⭐⭐ |
| [Bundesbank: Zahlungsbilanz](https://www.bundesbank.de/de/aufgaben/statistiken/aussenwirtschaft/zahlungsbilanz) | Statistik-Kontext | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Was ist der Zweck von AWV-Meldungen, und an welche Behörde werden sie gemeldet?
2. Ab welchem Betrag gilt die AWV-Meldepflicht für Auslandsüberweisungen?
3. Was ist ein AWV-Grundgeschäftscode, und welche Hauptkategorien gibt es?
4. Erklären Sie den Unterschied zwischen AWV-Meldepflichten und GwG-Verdachtsmeldungen.
5. Was sind die Konsequenzen bei Verstößen gegen die AWV-Meldepflichten?
