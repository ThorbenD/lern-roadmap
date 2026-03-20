---
title: "Valuta und Wertstellung"
stufe: 1
kategorie: "Grundlagen Geldwesen"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "PSD2 Art. 83 (EU 2015/2366): Wertstellung und Verfügbarkeit"
  - "ZAG § 67: Ausführungsfrist"
  - "Deutsche Bundesbank: Zahlungsverkehrsregeln"
verwandte_themen:
  - "konten-buchungslogik.md"
  - "ueberweisung-dauerauftrag.md"
  - "sepa-instant-credit-transfer.md"
---

# Valuta und Wertstellung

## Lernziel

> - Buchungstag, Wertstellung (Valuta) und Verfügbarkeit als drei unterschiedliche Konzepte definieren.
> - Die PSD2-Anforderungen zur Wertstellung von Zahlungsgutschriften erläutern.
> - Die historische Praxis des Float-Missbrauchs durch Banken beschreiben und die Regulierungsreaktion einordnen.
> - Die SEPA-Ausführungsfristen kennen und anwenden können.

## Einordnung

Die Begriffe Buchungstag, Wertstellung und Valuta werden im Alltag — auch von Bankern — oft undifferenziert verwendet. Dabei sind sie drei unterschiedliche Konzepte mit je eigenen rechtlichen Anforderungen. PSD2 hat die Bankenpraxis beim Float-Management weitgehend beendet.

## Inhalt

### Buchungstag (Posting Date / Booking Date)

Der **Buchungstag** ist das Datum, an dem eine Zahlung in den Büchern der Bank **erfasst** wird. Er erscheint im Kontoauszug als Buchungsdatum.

**Charakteristika:**
- Rein buchhalterisches Datum
- Sagt noch nichts über Zinswirkung oder Verfügbarkeit
- Wird vom Kontoauszug angezeigt
- Kann von Verfügbarkeit und Wertstellung abweichen (historisch; heute stark eingeschränkt)

**Praxisbeispiel:**
Eine Überweisung geht um 23:45 Uhr am Montag bei der Bank ein. Die Bank kann diese erst am Dienstagmorgen buchen → **Buchungstag = Dienstag**, obwohl die Zahlung technisch Montag ankam.

### Wertstellung (Value Date / Valuta)

Die **Wertstellung** ist das Datum, ab dem:
- **Gutschriften verzinst** werden (bei verzinslichen Konten/Sparkonten)
- Der Saldo für **Zinsberechnungen** verwendet wird
- Historisch: Zeitpunkt der Verfügbarkeit wurde damit gesteuert

**Unterschied Buchungstag vs. Wertstellung:**
Ein Betrag kann am Montag gebucht, aber erst ab Mittwoch wertgestellt sein → zwei Tage "Float" für die Bank.

**Historische Bankpraxis (vor PSD2):**
Banken nutzten die Differenz zwischen Buchungs- und Wertstellungsdatum strategisch:
- Eingehende Überweisung: Buchung am Dienstag, Wertstellung erst Donnerstag → Bank verdient 2 Tage Zinsen
- Ausgehende Überweisung: Wertstellung bereits Montag, obwohl Buchung erst Dienstag → Doppelte Belastung des Kunden

Diese Praxis war rechtlich zulässig, ökonomisch aber eine versteckte Gebühr.

### Verfügbarkeit (Availability)

Die **Verfügbarkeit** ist der Zeitpunkt, ab dem ein gutgeschriebener Betrag tatsächlich **für neue Zahlungen verfügbar** ist (Überweisungen, Abhebungen, Kartenzahlungen).

**Drei mögliche Szenarien:**
1. **Buchungstag = Wertstellung = Verfügbarkeit** (der heutige Normalfall nach PSD2)
2. **Buchungstag ≠ Wertstellung** (Float, historisch; heute regulatorisch eingeschränkt)
3. **Buchungstag = Wertstellung, aber Verfügbarkeit später** (z.B. bei Scheck-Clearing oder Fremdwährungseinzahlungen)

### PSD2-Anforderungen zur Wertstellung

**Artikel 83 PSD2 (EU 2015/2366):**

"Der Wertstellungstag einer dem Zahlungskonto des Zahlungsempfängers gutgeschriebenen Zahlung **ist spätestens der Geschäftstag**, an dem der Betrag dem Konto des Zahlungsdienstleisters des Zahlungsempfängers gutgeschrieben wurde."

**Konsequenz:**
- Banken dürfen Gutschriften **nicht mehr auf Folgetage zurückdatieren** in Bezug auf Wertstellung
- Wenn die Commerzbank Geld erhält, muss das Konto des Empfängers **noch am gleichen Tag** wertgestellt werden

**Ausnahmen:**
- Fremdwährungszahlungen außerhalb des SEPA-Raums (PSD2 gilt nicht für alle Währungen)
- Schecks (separate Regelung)
- Technische Ausnahmen für T+0-Gutschriften nach Buchungsschluss

**Für Belastungen (Ausgangsüberweisungen):**
PSD2 schreibt vor, dass die Wertstellung einer Belastung nicht früher sein darf als der tatsächliche Buchungstag.

### SEPA-Ausführungsfristen

**Definition Ausführungsfrist:** Die Zeit zwischen Auftragsannahme durch die Auftraggeber-Bank und Verfügbarkeit des Betrags beim Zahlungsempfänger.

**SCT (SEPA Credit Transfer):**
- Auftragsannahme bis Wertstellung beim Empfänger: **max. 1 Bankarbeitstag (D+1)**
- "D" = Tag der Auftragsannahme (i.d.R. bis Buchungsschluss)
- Samstag, Sonntag und Feiertage sind keine Bankarbeitstage

**SCT Inst. (SEPA Instant Credit Transfer):**
- Auftragsannahme bis Wertstellung beim Empfänger: **max. 10 Sekunden**
- 24 Stunden, 7 Tage, 365 Tage

**SDD (SEPA Direct Debit) — Einreichefristen:**
- SDD Core (first/one-off): **D-5** (5 Bankarbeitstage vor Fälligkeit)
- SDD Core (recurrent): **D-2** (2 Bankarbeitstage vor Fälligkeit)
- SDD B2B: **D-1** (1 Bankarbeitstag vor Fälligkeit)

**Praxisbeispiel Ausführungsfrist:**
Kunde gibt Überweisung am Montag, 12:00 Uhr, ab. Buchungsschluss der Bank ist 14:00 Uhr.
- Auftragsannahme: Montag
- D+1 = Dienstag
- Empfänger muss Dienstag wertgestellt sein

Kunde gibt Überweisung am Montag, 17:00 Uhr, ab (nach Buchungsschluss 14:00 Uhr).
- Auftragsannahme: Dienstag (nächster Bankarbeitstag)
- D+1 = Mittwoch
- Empfänger muss Mittwoch wertgestellt sein

### Zinswertigkeit und Float in der Geschichte

**Float:** Die zeitliche Differenz zwischen Kontobelastung (Wertstellung beim Sender) und Kontogutschtrift (Wertstellung beim Empfänger). Historisch mehrere Tage.

**Wert des Float:**
Bei einem täglichen Überweisungsvolumen von z.B. 1 Milliarde EUR und 2 Tagen Float bedeutet das, dass die Bankensystem permanent 2 Milliarden EUR "in der Luft" hält — und darauf Zinsen verdient (oder vermeidet).

**Regulatorische Entwicklung:**
- 1997: EU-Überweisungsrichtlinie 97/5/EG schränkte Float erstmals ein
- 2002: E-Commerce-Richtlinie
- 2007: PSD1 (erste Zahlungsdiensterichtlinie)
- 2009/2018: PSD2-Umsetzung in deutsches Recht (ZAG)

Mit PSD2 ist der legale Float für Verbraucher weitgehend eliminiert.

## Häufige Missverständnisse

**1. "Buchungstag, Wertstellung und Verfügbarkeit sind immer identisch"**
Nach PSD2 sollte für Gutschriften Buchungstag = Wertstellung gelten. Aber Verfügbarkeit kann technisch davon abweichen (z.B. bei Kartentransaktionen, die zunächst autorisiert und später gecleart werden).

**2. "D+1 bedeutet, die Zahlung ist morgen da"**
D+1 bedeutet ein Bankarbeitstag nach Auftragsannahme — nicht nach Auftragseingabe. Wer nach dem Buchungsschluss überweist, hat Auftragsannahme erst am nächsten Tag.

**3. "Float ist bei SEPA völlig abgeschafft"**
Für regulierte Zahlungen innerhalb des SEPA-Raums ist der Float für Privatkunden stark eingeschränkt. Für grenzüberschreitende Zahlungen außerhalb des SEPA-Raums und bei bestimmten Instrumenten (z.B. Schecks in einigen Ländern) besteht Float weiterhin.

**4. "Wertstellung und Zinsgutschrift sind identisch"**
Wertstellung ist der Ausgangspunkt für Zinsgutschriften, aber auf Girokonten ohne Verzinsung hat die Wertstellung keine Zinswirkung. Die praktische Bedeutung der Wertstellung für Zinsen liegt hauptsächlich bei Sparkonten und Tagesgeldkonten.

## Querverweise

- Voraussetzung: [Konten und Buchungslogik](konten-buchungslogik.md)
- Vertiefung: [SEPA-Überweisung und Dauerauftrag](../stufe-2-inland/ueberweisung-dauerauftrag.md), [SEPA Instant Credit Transfer](../stufe-2-inland/sepa-instant-credit-transfer.md)
- Verwandte Themen: [PSD2 und PSD3](../stufe-3-europa/psd2-psd3.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [PSD2 Art. 83 (EU 2015/2366)](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32015L2366) | EU-Richtlinie | ⭐⭐⭐⭐⭐ |
| [ZAG § 67 — Ausführungsfristen](https://www.gesetze-im-internet.de/zag_2018/__67.html) | Deutsches Recht | ⭐⭐⭐⭐⭐ |
| [EPC: SEPA Credit Transfer Rulebook](https://www.europeanpaymentscouncil.eu/document-library/rulebooks/sepa-credit-transfer-rulebook) | EPC-Regelwerk | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was ist der Unterschied zwischen Buchungstag, Wertstellung und Verfügbarkeit?
2. Welche PSD2-Anforderung gilt für die Wertstellung von Gutschriften, und warum ist sie für Kunden vorteilhaft?
3. Was versteht man unter "Float" und wie nutzten Banken ihn historisch?
4. Bis wann muss eine SEPA-Überweisung, die am Montag um 12:00 Uhr beauftragt wird, beim Empfänger wertgestellt sein?
5. Warum haben SCT Inst. (Instant Payments) aus Kundensicht bei der Wertstellung keine Mehrwert gegenüber regulären SCT?
