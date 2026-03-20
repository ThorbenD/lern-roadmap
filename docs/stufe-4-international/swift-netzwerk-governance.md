---
title: "SWIFT — Netzwerk und Governance"
stufe: 4
kategorie: "Internationaler Zahlungsverkehr"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "SWIFT Annual Review 2023"
  - "National Bank of Belgium: SWIFT Oversight"
  - "SWIFT: History and Governance"
verwandte_themen:
  - "../stufe-1-fundamentals/korrespondenzbanken-nostro-vostro.md"
  - "swift-mt-nachrichten.md"
  - "swift-gpi.md"
---

# SWIFT — Netzwerk und Governance

## Lernziel

> - SWIFT als genossenschaftliche Organisation, ihre Governance und Oversight-Struktur erklären können.
> - Die technischen Dienste von SWIFT (SWIFTNet, FIN, InterAct, FileAct) unterscheiden.
> - Die Bedeutung von SWIFT als geopolitisches Instrument anhand von Sanktionsbeispielen einordnen.
> - Den CBPR+-Migrationsprogramm und den aktuellen Status von SWIFT gpi kennen.

## Einordnung

SWIFT ist eine der kritischsten Finanzinfrastrukturen der Welt. Als faktisches Monopol für internationalen Interbank-Nachrichtenaustausch ist es sowohl technisches Fundament als auch geopolitisches Instrument. Das Verständnis von SWIFT ist Grundvoraussetzung für das Verständnis des internationalen Zahlungsverkehrs.

## Inhalt

### Was ist SWIFT?

**SWIFT (Society for Worldwide Interbank Financial Telecommunication)** ist:
- Eine belgische Genossenschaft (cooperative society)
- Sitz: La Hulpe, Belgien (Vorort von Brüssel)
- Gegründet: 1973
- Betrieb seit: 1977
- Mitglieder: Über 11.000 Finanzinstitute in über 200 Ländern

**Was SWIFT tut:**
SWIFT ist ein **sicheres Nachrichtennetzwerk** für Finanzinstitute. Es überträgt Zahlungsanweisungen, Wertpapiergeschäfte, Devisenhandel und andere Finanznachrichten. SWIFT bewegt kein Geld — es überträgt nur Informationen.

### Governance und Eigentümerstruktur

**Genossenschaftliche Struktur:**
SWIFT gehört seinen Mitgliedsbanken. Die Aktionärsstruktur basiert auf dem Nachrichten-Volumen der Mitglieder — größere Nutzer haben mehr Stimmrechte.

**SWIFT Board:**
- Gewählt von den Mitgliedsbanken nach Regionen und Größe
- CEO (aktuell): Javier Pérez-Tasso (2021–)

**Governance-Regeln:**
SWIFT hat klare Regeln für Aufnahme und Ausschluss von Mitgliedern, die politisch neutral sein sollen — was in der Praxis zu Spannungen führte (Sanktionen, s.u.).

### Oversight

**Lead Overseer:** National Bank of Belgium (NBB)
**Cooperative Oversight:** G10-Zentralbanken (Fed, Bundesbank, EZB, Banque de France, etc.)

Das NBB als Lead Overseer stellt sicher, dass SWIFT die BIS PFMIs und andere Sicherheitsstandards einhält. Die G10-Zentralbanken koordinieren die Aufsicht.

**SWIFT als SIFMI:**
SWIFT wurde von der BIS als "Systemically Important Financial Market Infrastructure" (SIFMI) klassifiziert — was die Aufsicht durch mehrere Zentralbanken begründet.

### SWIFTNet — Das Netzwerk

**SWIFTNet** ist das sichere IP-basierte Netzwerk (seit 2001, löste das ältere X.25-basierte Netz ab).

**Dienste auf SWIFTNet:**

**FIN (Financial Industry Network):**
- Traditioneller Store-and-Forward-Nachrichtendienst
- MT-Nachrichten (MT103, MT202 etc.) — standardisiertes Format
- Nicht in Echtzeit; Nachrichten werden zwischengespeichert
- Zuverlässigkeit: "guaranteed delivery within 20 minutes"

**InterAct:**
- Echtzeit-Request-Response-Protokoll
- Für ISO 20022 MX-Nachrichten und gpi-Tracker-Abfragen
- Verbindungsart: Store-and-Forward oder Real-Time
- Zukunft: Ersatz für FIN

**FileAct:**
- Bulk-Dateiübertragung (z.B. große Zahlungsbatches, Kontoauszüge)
- Für ISO 20022 pain.001, camt.053 etc.

**Browse:**
- Web-basierter Zugang zu SWIFT-Diensten (z.B. gpi Tracker, KYC Registry)

### MT-Nachrichtenkategorien

SWIFT MT-Nachrichten sind in Kategorien organisiert:

| Kategorie | Bereich | Wichtige Nachrichten |
|---|---|---|
| Category 0 | Systemnachrichten | Bestätigungen, Fehler |
| Category 1 | Kundenzahlungen & Schecks | MT103, MT110 |
| Category 2 | Bank-zu-Bank-Zahlungen | MT202, MT202 COV |
| Category 3 | Devisenhandel | MT300 (FX Confirmation) |
| Category 4 | Inkasso | MT400 |
| Category 5 | Wertpapiere | MT540–599 |
| Category 7 | Dokumenten-Akkreditive | MT700 |
| Category 9 | Kontoauszüge | MT900, MT910, MT940, MT950 |

### SWIFT als geopolitisches Instrument

**Iran-Sanktionen 2012:**
Die EU und USA drängten SWIFT, iranische Banken vom Netzwerk auszuschließen. SWIFT widerstand zunächst (Neutralitätsprinzip), trat aber schließlich aufgrund des regulatorischen Drucks bei. Ergebnis: Iranische Banken vom internationalen Zahlungsverkehr weitgehend ausgeschlossen → erhebliche wirtschaftliche Wirkung.

**Russland-Sanktionen Februar 2022:**
Nach dem russischen Angriff auf die Ukraine schloss SWIFT auf EU-Druck mehrere russische Banken aus (u.a. Sberbank, VTB). Andere russische Banken blieben verbunden (z.B. für Energiezahlungen).

**Implikationen:**
- SWIFT-Ausschluss hat erhebliche wirtschaftliche Wirkung → als "finanzielle Nuklearoption" bezeichnet
- Russland entwickelte SPFS als Alternative
- China investiert in CIPS als eigenständiges Zahlungssystem
- Debatte über Dollarisierung des internationalen Zahlungsverkehrs

### CBPR+ und ISO 20022 Migration

**CBPR+ (Cross-Border Payments and Reporting Plus):**
SWIFT-Programm zur Migration des grenzüberschreitenden Zahlungsverkehrs auf ISO 20022:
- **November 2022:** Start der Coexistenz-Phase (MT und MX parallel)
- **November 2025:** Ende der Coexistenz-Phase (nur noch MX)
- **Stand 2026:** Vollständig auf MX migriert

**SWIFT gpi (Global Payments Innovation):**
Seit 2017: Schnellere, transparentere grenzüberschreitende Zahlungen mit End-to-End-Tracking via UETR.

**SWIFT Go:**
Vereinfachte gpi-Variante für kleinere Beträge (< 10.000 USD), mit festen Gebühren und garantierten Ausführungszeiten — zielt auf Remittance-Markt ab.

## Ablauf / Prozess

```mermaid
graph TD
    subgraph SWIFT Governance
        NBB[National Bank of Belgium<br/>Lead Overseer]
        G10[G10 Zentralbanken<br/>Cooperative Oversight]
        Board[SWIFT Board<br/>gewählt von Mitgliedsbanken]
        CEO[SWIFT CEO]
    end

    subgraph SWIFT Netzwerk
        SWIFTNet[SWIFTNet IP-Netzwerk]
        FIN[FIN Service<br/>MT-Nachrichten Store-and-Forward]
        IA[InterAct<br/>Echtzeit MX-Nachrichten]
        FA[FileAct<br/>Bulk-Daten]
    end

    NBB --> Board
    G10 --> Board
    Board --> CEO
    CEO --> SWIFTNet
    SWIFTNet --> FIN
    SWIFTNet --> IA
    SWIFTNet --> FA

    FIN --> MT103[MT103 Kundenzahlung]
    FIN --> MT202[MT202 Bankzahlung]
    IA --> pacs008[pacs.008 ISO 20022]
```

## Häufige Missverständnisse

**1. "SWIFT überweist Geld"**
SWIFT ist ein Nachrichtenübermittlungssystem — es transferiert Informationen (Zahlungsanweisungen), kein Geld. Das eigentliche Geld bewegt sich über Korrespondenzbanken-Konten (Nostro/Vostro) und wird letztlich in lokalen RTGS-Systemen gebuhrt.

**2. "SWIFT ist Teil der EU oder einer Regierung"**
SWIFT ist eine private belgische Genossenschaft im Eigentum der Mitgliedsbanken. Es ist keine Regierungsbehörde, auch wenn es aus geopolitischen Gründen unter erheblichem Einfluss von Regierungen steht.

**3. "SWIFT-Ausschluss ist vollständig reversibel"**
SWIFT-Ausschlüsse können rückgängig gemacht werden (Iran nach JCPOA 2015), aber die wirtschaftliche Wirkung und der Vertrauensverlust bleiben. Außerdem entwickeln ausgeschlossene Länder Alternativen.

## Querverweise

- Voraussetzung: [Korrespondenzbanken](../stufe-1-fundamentals/korrespondenzbanken-nostro-vostro.md)
- Vertiefung: [SWIFT MT-Nachrichten](swift-mt-nachrichten.md), [SWIFT gpi](swift-gpi.md)
- Verwandte Themen: [ISO 20022 Vollmigration](../stufe-6-modern/iso20022-vollmigration.md), [Internationale Zahlungssysteme](internationale-zahlungssysteme-ueberblick.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [SWIFT Annual Review](https://www.swift.com/about-us/annual-review) | Offizielle Publikation | ⭐⭐⭐⭐⭐ |
| [SWIFT: History and Governance](https://www.swift.com/about-us/swift-history) | Offizielle Website | ⭐⭐⭐⭐⭐ |
| [BIS CPMI: SWIFT Oversight Report](https://www.bis.org/cpmi/) | BIS-Aufsichtsbericht | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was ist SWIFT rechtlich (Genossenschaft, Behörde, Privatunternehmen), und wer besitzt SWIFT?
2. Erkläre den Unterschied zwischen FIN und InterAct als SWIFT-Dienste.
3. Warum war der SWIFT-Ausschluss iranischer Banken 2012 so wirksam?
4. Was ist der Unterschied zwischen SWIFT gpi und regulären SWIFT-Zahlungen?
5. Beschreiben Sie den CBPR+-Zeitplan und was das Ende der Coexistenz-Phase bedeutet.
