---
title: "ZAG und BaFin-Lizenztypen im Zahlungsverkehr"
stufe: 5
kategorie: "Compliance & Regulierung"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "Zahlungsdiensteaufsichtsgesetz (ZAG), BGBl. 2017 I S. 2446, zuletzt geändert"
  - "BaFin Merkblatt — Hinweise zum Zahlungsinstitut, Stand 2023"
  - "Richtlinie (EU) 2015/2366 — PSD2 (Payment Services Directive 2)"
verwandte_themen:
  - "./kyc-cdd-edd.md"
  - "./mica-crypto-schnittstelle.md"
  - "./dora-dsgvo-zahlungsverkehr.md"
---

# ZAG und BaFin-Lizenztypen im Zahlungsverkehr

## Lernziel

> - Den Anwendungsbereich des ZAG abgrenzen und die neun Zahlungsdienste nach § 1 Abs. 1 S. 2 ZAG
>   mit eigenen Worten beschreiben.
> - Die Lizenztypen Kreditinstitut (KWG), Zahlungsinstitut (ZI, ZAG) und E-Geld-Institut (ZAG)
>   anhand ihrer regulatorischen Unterschiede vergleichen.
> - Das EU-Passporting-Konzept für Zahlungsinstitute erläutern und den Unterschied zwischen
>   Niederlassungsfreiheit und Dienstleistungsfreiheit darstellen.
> - Die Mindestkapitalanforderungen für ZI und E-Geld-Institute benennen und deren Berechnungslogik
>   beschreiben.

## Einordnung

Das Zahlungsdiensteaufsichtsgesetz (ZAG) setzt die europäische Zahlungsdiensterichtlinie PSD2
(Richtlinie 2015/2366/EU) in deutsches Recht um und bildet den zentralen aufsichtsrechtlichen Rahmen
für Anbieter von Zahlungsdiensten, die keine vollständige Banklizenz nach KWG besitzen. Es schafft ein
abgestuftes Lizenzsystem, das einerseits den Marktzugang für Fintechs erleichtert und andererseits
durch BaFin-Aufsicht den Verbraucherschutz und die Systemstabilität sichert. Für alle Akteure im
Zahlungsverkehr — ob Banken, Zahlungsinstitute oder Technologieanbieter — ist das Verständnis der
ZAG-Lizenztypen grundlegend.

## Inhalt

### Zahlungsdiensteaufsichtsgesetz (ZAG) — Anwendungsbereich

Das ZAG gilt für alle Unternehmen, die **gewerbsmäßig oder in einem Umfang, der einen in kaufmännischer
Weise eingerichteten Geschäftsbetrieb erfordert**, Zahlungsdienste in Deutschland erbringen
(§ 10 Abs. 1 ZAG — Erlaubnispflicht).

**Zahlungsdienste nach § 1 Abs. 1 S. 2 ZAG** (Nummern 1–8 + E-Geld):

| Nr. | Zahlungsdienst | Beispiel |
|---|---|---|
| 1 | Ein- und Auszahlungsgeschäft | Bargeldeinzahlung am Automaten |
| 2 | Zahlungsgeschäft (ohne Kreditlinie) | SEPA-Überweisung ohne Kredit |
| 3 | Zahlungsgeschäft (mit Kreditlinie) | Kreditkarte, Kontokorrent |
| 4 | Zahlungskartengeschäft | Debit-/Kreditkartenausgabe |
| 5 | Überweisungsgeschäft | Klassische Banküberweisung |
| 6 | Finanztransfergeschäft | Western Union, MoneyGram |
| 7 | Zahlungsauslösedienst | Klarna, SOFORT |
| 8 | Kontoinformationsdienst | Finanzübersichts-Apps (z.B. Outbank) |

**Ausnahmen vom ZAG** (§ 2 ZAG): Bargeld, Handelssysteme für begrenzte Netze (z. B. Kundenkarten),
technische Dienstleister ohne Verfügungsgewalt über Gelder.

### Lizenztypen im Überblick

#### Kreditinstitut (KWG-Erlaubnis)

- **Rechtsgrundlage:** § 32 KWG i.V.m. § 1 Abs. 1 KWG.
- **Besonderheit:** Darf Einlagen entgegennehmen und Kredite vergeben — das Kernmerkmal der Bank.
- **ZAG-Bezug:** Kreditinstitute dürfen Zahlungsdienste ohne zusätzliche ZAG-Erlaubnis erbringen
  (§ 10 Abs. 1 S. 2 ZAG — Ausnahme für Institute nach KWG).
- **Aufsicht:** BaFin + Deutsche Bundesbank; bei systemrelevanten Instituten auch EZB (SSM).
- **Kapitalanforderung:** Mindest-Eigenkapital 5 Mio. EUR (§ 33 Abs. 1 S. 1 Nr. 1 KWG) plus
  risikogewichtete Anforderungen nach CRR.

#### Zahlungsinstitut (ZI — ZAG-Erlaubnis)

- **Rechtsgrundlage:** § 10 ZAG.
- **Erlaubtes Geschäft:** Zahlungsdienste gemäß § 1 Abs. 1 S. 2 Nr. 1–8 ZAG, **kein** Einlagengeschäft,
  **kein** Kreditgeschäft (außer akzessorische Kredite, § 12 Abs. 1 ZAG, max. 12 Monate).
- **Eigenkapital:** Zwischen **20.000 EUR und 125.000 EUR** je nach Zahlungsdienst (§ 11 ZAG):
  - Nr. 6 (Finanztransfer): 20.000 EUR
  - Nr. 1–5 (klassische Zahlungsdienste): 125.000 EUR
  - Nr. 7/8 (AIS/PIS): 50.000 EUR / keine Kapitalanforderung für reine AIS
- **Kundengeldabsicherung:** Segregationspflicht — Kundengelder müssen auf Treuhandkonto oder durch
  Versicherung / Bankgarantie gesichert werden (§ 17 ZAG).
- **MaSI:** Mindestanforderungen an die Sicherheit für Internetzahlungen (BaFin-Rundschreiben
  4/2015 (BA) — PSD2-Umsetzung SCA, Monitoring).

#### E-Geld-Institut (ZAG-Erlaubnis)

- **Rechtsgrundlage:** § 11a ZAG.
- **E-Geld-Definition:** Elektronisch gespeicherter monetärer Wert, der gegen Zahlung eines
  Geldbetrags ausgestellt wird, von anderen als dem Emittenten angenommen wird und kein Sichtguthaben
  im Sinne des KWG darstellt (§ 1 Abs. 2 ZAG).
- **Erlaubtes Geschäft:** Ausgabe von E-Geld + Zahlungsdienste.
- **Eigenkapital:** Mindest-Anfangskapital **350.000 EUR** (§ 11a Abs. 1 Nr. 3 ZAG), laufend
  2 % des durchschnittlichen E-Geld-Umlaufs (§ 12a ZAG).
- **Rückerstattungspflicht:** E-Geld muss jederzeit zum Nennwert zurückgetauscht werden können
  (§ 33 ZAG).
- **Beispiele:** Prepaid-Karten, digitale Wallets (sofern kein Kryptowährungsbezug).

### Unterschied ZI vs. E-Geld-Institut vs. Bank

| Merkmal | Bank (KWG) | Zahlungsinstitut (ZAG) | E-Geld-Institut (ZAG) |
|---|---|---|---|
| Einlagengeschäft | Ja | Nein | Nein |
| Kreditvergabe | Ja | Akzessorisch, begrenzt | Nein |
| E-Geld ausgeben | Ja (§ 1 Abs. 1 S. 2 Nr. 11 KWG) | Nein | Ja |
| Zahlungsdienste | Ja | Ja | Ja |
| Einlagensicherung | Ja (§ 2 EinSiG) | Nein | Nein |
| Mindestkapital | 5 Mio. EUR | 20.000–125.000 EUR | 350.000 EUR |
| Aufsichtsbehörde | BaFin + BBk (/ EZB) | BaFin | BaFin |

### EU-Passporting (Europäischer Pass)

Nach § 38 ZAG (Umsetzung Art. 28 PSD2) können ZI und E-Geld-Institute, die in einem EU-Mitgliedstaat
zugelassen sind, ihre Dienste in anderen EU/EWR-Staaten erbringen, ohne dort eine eigene Lizenz zu
beantragen. Dies geschieht durch:

**Niederlassungsfreiheit (Art. 49 AEUV):** Eröffnung einer Zweigniederlassung im Aufnahmemitgliedstaat.
Die Heimatbehörde informiert die Gastlandbehörde. Notifikationsfrist: 3 Monate.

**Dienstleistungsfreiheit (Art. 56 AEUV):** Grenzüberschreitende Erbringung ohne physische Präsenz im
Aufnahmestaat. Einfachere Notifikation an die Heimatbehörde.

**Ablauf:** ZI meldet Passporting-Absicht an BaFin → BaFin notifiziert Gastlandbehörde → nach Ablauf
der Frist darf das ZI die Dienste im Gastland anbieten. Die Aufsicht bleibt grundsätzlich bei der
Heimatbehörde (Home-Country-Control-Prinzip).

**Brexit-Implikation:** UK-lizenzierte ZI verloren 2021 den EU-Pass und müssen seitdem für EU-Tätigkeiten
eine EU-Lizenz (z. B. in Irland, Luxemburg, Deutschland) vorhalten.

## Ablauf / Prozess

```mermaid
flowchart TD
    A([Unternehmen plant\nZahlungsdienstleistung]) --> B{Einlagengeschäft\noder Kreditvergabe?}
    B -->|Ja| C[KWG-Erlaubnis\nbei BaFin beantragen\n§ 32 KWG\nMin. 5 Mio. EUR EK]
    B -->|Nein| D{E-Geld ausgeben?}
    D -->|Ja| E[E-Geld-Institut\n§ 11a ZAG\nMin. 350.000 EUR EK]
    D -->|Nein| F{Welcher Zahlungsdienst?}
    F -->|Nr. 1-5\nklassisch| G[Zahlungsinstitut\n§ 10 ZAG\nMin. 125.000 EUR EK]
    F -->|Nr. 6\nFinanztransfer| H[Zahlungsinstitut\n§ 10 ZAG\nMin. 20.000 EUR EK]
    F -->|Nr. 7 PIS| I[Zahlungsinstitut\n§ 10 ZAG\nMin. 50.000 EUR EK]
    F -->|Nr. 8 AIS| J[Registrierung\nbei BaFin\n§ 34 ZAG]
    C --> K[Vollbanklizenz\nEinlagen + Kredite\n+ Zahlungsdienste]
    E --> L[E-Geld + Zahlungsdienste\nKeine Einlagen]
    G --> M[Zahlungsdienste\nKeine Einlagen\nKein E-Geld]
    H --> M
    I --> M
    K --> N{EU-Passporting?}
    L --> N
    M --> N
    N -->|Ja| O[Notifikation\nan BaFin\n§ 38 ZAG]
    O --> P([Tätigkeitsaufnahme\nim EU-Ausland])
```

## Häufige Missverständnisse

**1. „Ein Zahlungsinstitut darf keine Kredite vergeben."**
Nicht ganz korrekt. § 12 Abs. 1 ZAG erlaubt ZI die Gewährung von Krediten, die in unmittelbarem
Zusammenhang mit einem Zahlungsdienst stehen (akzessorische Kredite), sofern diese nicht aus
entgegengenommenen Kundengeldern refinanziert werden und eine Laufzeit von 12 Monaten nicht überschreiten.
Buy-Now-Pay-Later-Modelle können hierunter fallen — allerdings sind die Grenzen fließend und werden
von der BaFin restriktiv ausgelegt.

**2. „Mit einer deutschen ZAG-Lizenz kann ich sofort in allen EU-Ländern tätig werden."**
Nicht ohne weiteres. Das Passporting-Verfahren erfordert eine formale Notifikation bei der BaFin,
die das Gastland informiert. Erst nach Ablauf einer Frist oder Bestätigung durch das Gastland darf
die Tätigkeit aufgenommen werden. Zudem können Gastländer nationale Verbraucherschutzvorschriften
(z. B. Informationspflichten, Vertragsrecht) zusätzlich anwenden.

**3. „E-Geld-Institute und Zahlungsinstitute unterliegen denselben Kapitalanforderungen."**
Falsch. E-Geld-Institute benötigen mit 350.000 EUR deutlich mehr Anfangskapital als ein ZI für
Standardzahlungsdienste (125.000 EUR). Zudem gibt es beim E-Geld-Institut eine laufende
eigenkapitalbezogene Anforderung von 2 % des E-Geld-Umlaufs, die dynamisch steigt.

## Querverweise

- Voraussetzung: [ZAG-Grundlagen und PSD2](../stufe-3-regulierung/psd2-grundlagen.md)
- Vertiefung: [MiCA und Schnittstelle zum Zahlungsverkehr](./mica-crypto-schnittstelle.md)
- Verwandte Themen: [DORA und DSGVO im Zahlungsverkehr](./dora-dsgvo-zahlungsverkehr.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [Zahlungsdiensteaufsichtsgesetz (ZAG) — Volltext](https://www.gesetze-im-internet.de/zag_2018/) | Gesetz | ⭐⭐⭐⭐⭐ |
| [BaFin Merkblatt — Hinweise zum Zahlungsinstitut](https://www.bafin.de/SharedDocs/Veroeffentlichungen/DE/Merkblatt/mb_zahlungsinstitut.html) | Behördenmerkblatt | ⭐⭐⭐⭐⭐ |
| [Richtlinie (EU) 2015/2366 — PSD2](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32015L2366) | EU-Richtlinie | ⭐⭐⭐⭐⭐ |
| [BaFin Rundschreiben 4/2015 (BA) — MaSI](https://www.bafin.de/SharedDocs/Veroeffentlichungen/DE/Rundschreiben/2015/rs_1504_ba_MaSI.html) | Aufsichtsrundschreiben | ⭐⭐⭐⭐⭐ |
| [EBA Opinion on Licensing of FinTechs](https://www.eba.europa.eu/regulation-and-policy/licensing-and-authorization) | EBA-Stellungnahme | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Ein Fintech möchte eine App anbieten, die Konten verschiedener Banken aggregiert und dem Nutzer
   eine Gesamtübersicht gibt, ohne Zahlungen auszulösen. Welcher Lizenztyp ist erforderlich?
   Begründen Sie anhand des ZAG.

2. Erläutern Sie den Unterschied zwischen Einlagengeschäft und E-Geld. Warum ist E-Geld kein Einlagengeld
   im Sinne des KWG, und welche Konsequenzen hat das für den Einlagenschutz?

3. Ein britisches Zahlungsinstitut mit FCA-Lizenz möchte nach dem Brexit wieder EU-Kunden bedienen.
   Welche regulatorischen Schritte sind notwendig, und welche Optionen hat das Institut?

4. Welche Pflichten hat ein deutsches ZI, das eine Niederlassung in Frankreich eröffnen möchte?
   Beschreiben Sie den Passporting-Prozess und die zuständigen Behörden.

5. Was sind akzessorische Kredite nach § 12 ZAG, und welche drei Voraussetzungen müssen kumulativ
   erfüllt sein, damit ein ZI diese vergeben darf?
