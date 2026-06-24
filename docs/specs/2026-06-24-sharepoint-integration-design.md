# Design Spec: SharePoint Content Integration (Pull-Sync)

**Datum:** 2026-06-24  
**Status:** Approved (rev. 2 — Architektur: Pull-Sync statt Live-Graph)

## Kontext

Markdown-Inhalte der Roadmap sollen durch Redakteure über Microsoft SharePoint pflegbar sein, ohne Git-Kenntnisse zu erfordern. Nach Security-Review (Token-Exfil-Risiko durch Client-side MSAL + XSS-Vektor) wird der ursprüngliche Live-Graph-Ansatz verworfen. Stattdessen: **Pull-Sync** — ein automatisierter Job (GitHub Action) zieht Markdown-Dateien aus SharePoint und committet sie ins Repo. Die Frontend-App bleibt unverändert.

**Angenommene Anforderung:** Content-Latenz ≤ 15 Minuten ist akzeptabel (Lern-Roadmap, keine Echtzeit-Anforderung). Sollte sich das ändern, ist der Sync per Webhook-Trigger auf Sekunden reduzierbar.

---

## ADR: Pull-Sync vs. Live-Graph

| Kriterium | Live-Graph (verworfen) | Pull-Sync (gewählt) |
|---|---|---|
| Token im Browser | ja → XSS-Exfil-Vektor | keiner |
| Quelle der Wahrheit | zwei (divergieren) | eine (Repo) |
| Content versioniert | nein | ja (Git-History) |
| Verhalten anon/auth | unterschiedlich | identisch |
| Frontend-Komplexität | MSAL, Token-Lifecycle | keine Änderung |
| Compliance | schwierig (Token, CSP-Ausnahmen) | Git-Audit-Trail |

---

## Architektur

### Einmalige IT-Voraussetzungen

1. **Azure App Registration** im Cofinpro-Tenant:
   - Typ: **App-Permission** (Client-Credentials-Flow, kein delegierter User nötig)
   - Permission: `Sites.Selected` (kein `Sites.Read.All` — granular pro Site freigegeben)
   - Admin Consent für die spezifische SharePoint-Site erteilen
   - Client ID, Tenant ID und Client Secret → GitHub Secrets
2. **SharePoint Document Library** `lern-roadmap-content` anlegen:
   - Ordnerstruktur spiegelt `docs/` 1:1: `stufe-1-fundamentals/`, `stufe-2-inland/`, …
   - Dateien: `.md`-Dateien mit identischen Namen (z.B. `clearing-vs-settlement.md`)
   - Redakteure bearbeiten Dateien direkt in SharePoint oder per OneDrive-Sync

### GitHub Action: `.github/workflows/sync-sharepoint.yml`

**Trigger:**
- `schedule: cron: '*/15 * * * *'` (alle 15 Minuten)
- Optional: `workflow_dispatch` (manueller Trigger)
- Optional: Repository Dispatch via SharePoint-Webhook für event-basiertes Sync

**Job-Logik:**
1. Python-Script `scripts/sync_sharepoint.py` (oder Node.js) läuft in der Action
2. Auth: Client-Credentials-Flow gegen Cofinpro-Tenant mit `AZURE_CLIENT_ID`, `AZURE_TENANT_ID`, `AZURE_CLIENT_SECRET` aus GitHub Secrets
3. Graph API: `GET /sites/{siteId}/drives/{driveId}/root:/{folder}:/children` → Dateiliste
4. Für jede `.md`-Datei: `GET /sites/{siteId}/drives/{driveId}/root:/{path}:/content` → Text
5. Text mit lokalem `docs/`-Datei vergleichen (Hash oder diff)
6. Bei Änderungen: Datei in `docs/` schreiben, `git commit` + `git push`
7. Commit-Message: `"chore: sync content from SharePoint [automated]"`
8. **Policy:** SharePoint ist **read-only Input** → `docs/` wird vom Job überschrieben. Direkte Edits im Repo unter `docs/` sollten in SharePoint gespiegelt werden (manuelle Konvention), sonst werden sie beim nächsten Sync überschrieben.

### Frontend: keine Änderungen

Die App lädt weiterhin `fetch('./docs/…')`. Kein MSAL, kein CDN-Import, kein Auth-Flow im Browser. CSP bleibt strikt.

---

## Fehlerfälle im Sync-Job

| Fehler | Verhalten |
|--------|-----------|
| Graph-API 429 (Throttling) | Exponential Backoff, Retry max. 3× |
| Auth-Fehler (abgelaufener Secret) | Job schlägt fehl, GitHub sendet E-Mail an Repo-Owner |
| SharePoint-Datei nicht parsbar | Warnung im Job-Log, Datei wird nicht überschrieben |
| Netzwerk-Timeout | Job schlägt fehl, nächster Cron-Lauf übernimmt |

---

## Neue Dateien

| Datei | Beschreibung |
|-------|-------------|
| `.github/workflows/sync-sharepoint.yml` | GitHub Action (Cron + optional Webhook) |
| `scripts/sync_sharepoint.py` | Sync-Logik: Graph API → `docs/` |

Keine Frontend-Änderungen.

---

## Verifikation

1. **Job manuell triggern** (`workflow_dispatch`) nach IT-Setup → Job-Log zeigt `graph.microsoft.com`-Requests
2. **Datei in SharePoint ändern** → nach ≤ 15 Min: Commit im Repo, neue Version in `docs/`
3. **Ohne Credentials** (Platzhalter-Secrets): Job schlägt mit Auth-Fehler fehl, bestehende `docs/`-Dateien unverändert
4. **Doppelter Lauf** (kein Diff): Job committed nichts (Idempotenz)
5. **App ohne Auth** (Normalzustand): `fetch('./docs/…')` funktioniert wie bisher, kein sichtbarer Unterschied für Nutzer

---

## Nicht im Scope

- Content-Migration (bestehende `docs/`-Dateien nach SharePoint hochladen) — separater Task
- SharePoint-Webhook-Einrichtung (optionale Echtzeit-Erweiterung) — separater Task
- Rück-Sync Repo → SharePoint — bewusst ausgeschlossen (eine Richtung)
