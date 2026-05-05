---
title: "Wallet vs. Konto — Strukturunterschiede und regulatorische Grenzen"
stufe: 6
kategorie: "Neue Zahlungswege"
status: "neu"
letzte_pruefung: "2026-05-05"
quellen:
  - "EBA — Opinion on E-money and Payment Accounts (2023)"
  - "Zahlungsdiensteaufsichtsgesetz (ZAG) — §§ 1, 2"
  - "DSGVO Art. 25 — Privacy by Design im Zahlungsverkehr"
verwandte_themen:
  - "./wallet-systeme.md"
  - "../stufe-5-compliance/zag-bafin-lizenztypen.md"
  - "./digitaler-euro-cbdc.md"
---

# Wallet vs. Konto — Strukturunterschiede und regulatorische Grenzen

## Lernziel

> - Die rechtlichen und technischen Unterschiede zwischen Zahlungskonto und Payment Wallet erklären.
> - Einlagensicherung, IBAN-Pflicht und Lizenzanforderungen korrekt zuordnen.
> - Neue Wallet-Typen (EUDI, CBDC Wallet) einordnen.

## Einordnung

Im Alltag werden „Wallet" und „Konto" oft synonym verwendet — dabei unterscheiden sie sich rechtlich, technisch und schutzmäßig erheblich. Die Abgrenzung ist relevant für **Verbraucherschutz**, **Regulierung** und **Produktentwicklung**.

## Inhalt

### Vergleichstabelle

| Merkmal | Bankkonto (Zahlungskonto) | E-Geld-Wallet | CBDC Wallet |
|---|---|---|---|
| **Rechtsbasis** | KWG § 1 (Einlagengeschäft) | ZAG (E-Geld-Institut) | EZB-Verordnung (geplant) |
| **IBAN** | Ja, IBAN-pflichtig (SEPA) | Nicht zwingend | Noch offen |
| **Einlagensicherung** | Bis 100 000 EUR (ESGS) | **Nein** — Safeguarding-Pflicht | Direkt bei Zentralbank |
| **Verzinsung** | Möglich | Nein (gesetzlich verboten) | Diskutiert (digital Euro) |
| **KYC** | Vollständig (CDD) | Je nach Betrag ggf. vereinfacht | Noch in Klärung |
| **Insolvenzschutz** | Einlagensicherung | Safeguarding (segregiertes Konto) | Staatlich |
| **Beispiele** | Girokonto, Sparkonto | PayPal, Revolut, Apple Pay Cash | Digitaler Euro (2027+) |

### Safeguarding statt Einlagensicherung

E-Geld-Institute dürfen keine Einlagen entgegennehmen. Stattdessen müssen sie Kundengelder **safeguarden**:
- Trennung auf separates Konto bei einer EU-Bank
- Oder Investition in sichere, liquide Assets (Staatsanleihen)
- Im Insolvenzfall haben Kunden Vorrang vor anderen Gläubigern

**Wichtig:** Kein staatlicher Einlagensicherungsfonds — das Risiko hängt am Safeguarding-Anbieter.

### IBAN-Lücke bei Wallets

PayPal, Apple Pay Cash und viele andere Wallets haben **keine eigene IBAN**. Eingehende Überweisungen werden über eine Partnerbank (z. B. Barclays für PayPal in Europa) weitergeleitet. Das bedeutet:
- SEPA-Direktlastschrift funktioniert oft nicht direkt
- Kontonummern-Portabilität fehlt
- Vendor Lock-in

Die EU arbeitet an einer **IBAN-Pflicht für Zahlungskonten** unabhängig vom Anbieter (PSR-Diskussion).

### Neue Wallet-Typen

| Typ | Beschreibung |
|---|---|
| **EUDI Wallet** | Identitäts-Wallet — kein Zahlungskonto, aber SCA-Mittel |
| **Digitaler Euro Wallet** | CBDC-Wallet bei Geschäftsbank oder EZB-Intermediär |
| **Crypto Wallet** | Non-custodial (Self-custody) oder custodial — kein reguliertes Konto |

## Häufige Missverständnisse

**„Mein PayPal-Guthaben ist genauso sicher wie mein Girokonto."** PayPal-Guthaben ist E-Geld — kein Bankeinlagen-Schutz bis 100 000 EUR. Im Ernstfall schützt nur das Safeguarding-Modell.

**„Jede Wallet hat eine IBAN."** Viele Consumer-Wallets leiten SEPA-Zahlungen über Partnerbanken um. Eine eigene IBAN ist erst bei einem vollwertigen Zahlungskonto garantiert.

## Querverweise

- Voraussetzung: [Wallet-Systeme](./wallet-systeme.md)
- Regulierung: [ZAG & BaFin-Lizenztypen](../stufe-5-compliance/zag-bafin-lizenztypen.md)
- Zukunft: [Digitaler Euro (CBDC)](./digitaler-euro-cbdc.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EBA Opinion on e-money](https://www.eba.europa.eu/regulation-and-policy/payment-services-and-electronic-money) | Aufsicht | ⭐⭐⭐⭐⭐ |
| [ZAG — Zahlungsdiensteaufsichtsgesetz](https://www.gesetze-im-internet.de/zag_2018/) | Gesetz | ⭐⭐⭐⭐⭐ |
| [Bundesbank — Digitaler Euro](https://www.bundesbank.de/de/aufgaben/unbarer-zahlungsverkehr/digitaler-euro) | Zentralbank | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Warum sind E-Geld-Guthaben nicht durch den Einlagensicherungsfonds geschützt, und was schützt sie stattdessen?
2. Was bedeutet „Safeguarding" und wie funktioniert es bei einem E-Geld-Institut?
3. Welche Konsequenzen hat die fehlende IBAN bei vielen Consumer-Wallets für Nutzer und PSPs?
