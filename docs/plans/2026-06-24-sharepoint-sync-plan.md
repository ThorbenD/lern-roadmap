# SharePoint Pull-Sync — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Automate syncing of Markdown content from a SharePoint Document Library into `docs/` via a GitHub Action — no frontend changes, no browser tokens, one authoritative source of truth.

**Architecture:** A Python script authenticates against Microsoft Graph API using a Service Principal (client-credentials flow). It lists files in the `lern-roadmap-content` SharePoint Document Library, downloads any that differ from `docs/`, writes them to `docs/`, and commits + pushes if anything changed. A GitHub Action runs this on a 15-minute cron and can also be triggered manually.

**Tech Stack:** Python 3.11, `msal` library (Microsoft Authentication Library for Python), `requests`, GitHub Actions, Azure App Registration with `Sites.Selected` permission.

## Global Constraints

- The Python script lives at `scripts/sync_sharepoint.py`.
- The GitHub Action lives at `.github/workflows/sync-sharepoint.yml`.
- Secrets required in GitHub repo settings: `AZURE_TENANT_ID`, `AZURE_CLIENT_ID`, `AZURE_CLIENT_SECRET`, `SHAREPOINT_SITE_URL`.
- SharePoint library name: `lern-roadmap-content`.
- SharePoint folder structure mirrors `docs/` exactly: `stufe-1-fundamentals/`, `stufe-2-inland/`, etc.
- The sync is **one-directional**: SharePoint → `docs/`. Direct edits to `docs/` in the repo will be overwritten by the next sync. Document this policy in a comment at the top of the script.
- On Graph API 429 (throttling): retry up to 3 times with exponential backoff (2s, 4s, 8s).
- Never commit credentials. All secrets come from environment variables.

---

### IT Prerequisites (not code — coordinate with IT before testing)

Before running the GitHub Action for the first time:

1. **Azure App Registration** in the Cofinpro tenant:
   - Type: service principal (app-only, not delegated)
   - Permission: `Sites.Selected` (Application) — requires admin consent
   - Note `clientId` and `tenantId`; create a client secret → note secret value

2. **Grant access to the specific SharePoint site** via Graph API (admin does this once):
   ```
   POST https://graph.microsoft.com/v1.0/sites/{siteId}/permissions
   {
     "roles": ["read"],
     "grantedToIdentities": [{ "application": { "id": "<clientId>", "displayName": "lern-roadmap-sync" } }]
   }
   ```

3. **Create SharePoint Document Library** `lern-roadmap-content` on the target site.

4. **Upload existing `docs/` content** to SharePoint (one-time migration, manual or scripted).

5. **Add GitHub Secrets** (`AZURE_TENANT_ID`, `AZURE_CLIENT_ID`, `AZURE_CLIENT_SECRET`, `SHAREPOINT_SITE_URL`).
   - `SHAREPOINT_SITE_URL` format: `https://cofinpro.sharepoint.com/sites/zahlungsverkehr`

---

### Task 1: Python Sync Script

**Files:**
- Create: `scripts/sync_sharepoint.py`
- Create: `scripts/requirements.txt`

**Interfaces:**
- Produces: executable script, exit code 0 on success / 1 on fatal error.
- Produces: writes `.md` files to `docs/` tree if content differs from SharePoint.

- [ ] **Step 1: Create `scripts/requirements.txt`**

```
msal==1.29.0
requests==2.32.3
```

- [ ] **Step 2: Create `scripts/sync_sharepoint.py`**

```python
#!/usr/bin/env python3
"""
sync_sharepoint.py — Pull Markdown from SharePoint into docs/

Policy: SharePoint is the authoritative source for all content under docs/.
Direct edits to docs/ in the git repository will be overwritten on the next
sync run. Edit content exclusively in the SharePoint Document Library
'lern-roadmap-content'.
"""

import hashlib
import os
import sys
import time
from pathlib import Path

import msal
import requests

# ---------------------------------------------------------------------------
# Configuration (all from environment variables — never hardcode)
# ---------------------------------------------------------------------------

TENANT_ID        = os.environ["AZURE_TENANT_ID"]
CLIENT_ID        = os.environ["AZURE_CLIENT_ID"]
CLIENT_SECRET    = os.environ["AZURE_CLIENT_SECRET"]
SITE_URL         = os.environ["SHAREPOINT_SITE_URL"]   # e.g. https://cofinpro.sharepoint.com/sites/zahlungsverkehr
LIBRARY_NAME     = "lern-roadmap-content"
DOCS_ROOT        = Path(__file__).parent.parent / "docs"
GRAPH_SCOPE      = ["https://graph.microsoft.com/.default"]
GRAPH_BASE       = "https://graph.microsoft.com/v1.0"
MAX_RETRIES      = 3
RETRY_BASE_SECS  = 2


# ---------------------------------------------------------------------------
# Auth
# ---------------------------------------------------------------------------

def get_access_token() -> str:
    app = msal.ConfidentialClientApplication(
        CLIENT_ID,
        authority=f"https://login.microsoftonline.com/{TENANT_ID}",
        client_credential=CLIENT_SECRET,
    )
    result = app.acquire_token_for_client(scopes=GRAPH_SCOPE)
    if "access_token" not in result:
        raise RuntimeError(f"Auth failed: {result.get('error_description', result)}")
    return result["access_token"]


# ---------------------------------------------------------------------------
# Graph API helpers
# ---------------------------------------------------------------------------

def graph_get(token: str, path: str, *, stream: bool = False):
    """GET from Graph API with exponential-backoff retry on 429."""
    headers = {"Authorization": f"Bearer {token}"}
    url = f"{GRAPH_BASE}{path}"
    for attempt in range(MAX_RETRIES + 1):
        resp = requests.get(url, headers=headers, stream=stream, timeout=30)
        if resp.status_code == 429:
            wait = RETRY_BASE_SECS ** (attempt + 1)
            print(f"  [throttle] 429 — waiting {wait}s (attempt {attempt + 1}/{MAX_RETRIES})")
            time.sleep(wait)
            continue
        resp.raise_for_status()
        return resp
    raise RuntimeError(f"Exceeded retry limit for {path}")


def get_site_id(token: str) -> str:
    hostname = SITE_URL.split("/")[2]          # e.g. cofinpro.sharepoint.com
    site_path = "/".join(SITE_URL.split("/")[3:])  # e.g. sites/zahlungsverkehr
    resp = graph_get(token, f"/sites/{hostname}:/{site_path}")
    return resp.json()["id"]


def get_drive_id(token: str, site_id: str) -> str:
    resp = graph_get(token, f"/sites/{site_id}/drives")
    for drive in resp.json()["value"]:
        if drive["name"] == LIBRARY_NAME:
            return drive["id"]
    raise RuntimeError(f"Drive '{LIBRARY_NAME}' not found in site {site_id}")


def list_md_files(token: str, drive_id: str, folder_path: str = "") -> list[dict]:
    """Recursively list all .md files under folder_path."""
    path_segment = f":/{folder_path}:" if folder_path else ""
    resp = graph_get(token, f"/drives/{drive_id}/root{path_segment}/children")
    items = resp.json().get("value", [])
    results = []
    for item in items:
        if item.get("folder"):
            sub = folder_path + "/" + item["name"] if folder_path else item["name"]
            results.extend(list_md_files(token, drive_id, sub))
        elif item["name"].endswith(".md"):
            results.append({
                "remote_path": (folder_path + "/" + item["name"]) if folder_path else item["name"],
                "drive_item_id": item["id"],
            })
    return results


def download_file(token: str, drive_id: str, item_id: str) -> bytes:
    resp = graph_get(token, f"/drives/{drive_id}/items/{item_id}/content", stream=True)
    return resp.content


# ---------------------------------------------------------------------------
# Sync logic
# ---------------------------------------------------------------------------

def sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def sync_file(token: str, drive_id: str, item: dict) -> bool:
    """Download item and write to docs/ if content differs. Returns True if changed."""
    remote_path = item["remote_path"]   # e.g. stufe-1-fundamentals/clearing-vs-settlement.md
    local_path  = DOCS_ROOT / remote_path

    remote_content = download_file(token, drive_id, item["drive_item_id"])

    if local_path.exists() and sha256(local_path.read_bytes()) == sha256(remote_content):
        return False  # unchanged

    local_path.parent.mkdir(parents=True, exist_ok=True)
    local_path.write_bytes(remote_content)
    print(f"  updated: docs/{remote_path}")
    return True


def main() -> int:
    print("=== SharePoint → docs/ sync ===")
    try:
        print("Authenticating…")
        token = get_access_token()

        print("Resolving site and drive…")
        site_id  = get_site_id(token)
        drive_id = get_drive_id(token, site_id)

        print("Listing remote files…")
        remote_files = list_md_files(token, drive_id)
        print(f"  found {len(remote_files)} .md files")

        changed = sum(sync_file(token, drive_id, f) for f in remote_files)
        print(f"Sync complete — {changed} file(s) updated.")
        return 0

    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
```

- [ ] **Step 3: Smoke-test locally (requires IT prerequisites done)**

```bash
pip install -r scripts/requirements.txt

export AZURE_TENANT_ID="<from IT>"
export AZURE_CLIENT_ID="<from IT>"
export AZURE_CLIENT_SECRET="<from IT>"
export SHAREPOINT_SITE_URL="https://cofinpro.sharepoint.com/sites/zahlungsverkehr"

python3 scripts/sync_sharepoint.py
```

Expected output:
```
=== SharePoint → docs/ sync ===
Authenticating…
Resolving site and drive…
Listing remote files…
  found N .md files
Sync complete — N file(s) updated.
```

- [ ] **Step 4: Commit**

```bash
git add scripts/sync_sharepoint.py scripts/requirements.txt
git commit -m "feat: SharePoint pull-sync script (Graph API, client-credentials)"
```

---

### Task 2: GitHub Actions Workflow

**Files:**
- Create: `.github/workflows/sync-sharepoint.yml`

**Interfaces:**
- Consumes: `scripts/sync_sharepoint.py` (Task 1), GitHub Secrets.
- Produces: automated commits to main when SharePoint content differs.

- [ ] **Step 1: Create `.github/workflows/sync-sharepoint.yml`**

```yaml
name: Sync SharePoint Content

on:
  schedule:
    - cron: '*/15 * * * *'   # every 15 minutes
  workflow_dispatch:           # manual trigger via GitHub UI

permissions:
  contents: write              # needed for git push

jobs:
  sync:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
        with:
          token: ${{ secrets.GITHUB_TOKEN }}

      - name: Set up Python
        uses: actions/setup-python@v5
        with:
          python-version: '3.11'
          cache: pip
          cache-dependency-path: scripts/requirements.txt

      - name: Install dependencies
        run: pip install -r scripts/requirements.txt

      - name: Run sync
        env:
          AZURE_TENANT_ID:     ${{ secrets.AZURE_TENANT_ID }}
          AZURE_CLIENT_ID:     ${{ secrets.AZURE_CLIENT_ID }}
          AZURE_CLIENT_SECRET: ${{ secrets.AZURE_CLIENT_SECRET }}
          SHAREPOINT_SITE_URL: ${{ secrets.SHAREPOINT_SITE_URL }}
        run: python3 scripts/sync_sharepoint.py

      - name: Commit and push changes
        run: |
          git config user.name  "sharepoint-sync[bot]"
          git config user.email "sharepoint-sync[bot]@users.noreply.github.com"
          git add docs/
          if git diff --cached --quiet; then
            echo "No changes — nothing to commit."
          else
            git commit -m "chore: sync content from SharePoint [automated]"
            git push
          fi
```

- [ ] **Step 2: Add GitHub Secrets**

In GitHub → repo → Settings → Secrets and variables → Actions → New repository secret:
- `AZURE_TENANT_ID`
- `AZURE_CLIENT_ID`  
- `AZURE_CLIENT_SECRET`
- `SHAREPOINT_SITE_URL`

- [ ] **Step 3: Trigger manually and verify**

Go to GitHub → Actions → "Sync SharePoint Content" → Run workflow.

Expected: job completes green. If SharePoint has files that differ from `docs/`, a new commit appears: `"chore: sync content from SharePoint [automated]"`.

- [ ] **Step 4: Commit the workflow file**

```bash
git add .github/workflows/sync-sharepoint.yml
git commit -m "ci: GitHub Action to sync SharePoint content every 15 minutes"
```

---

## Self-Review

**Spec coverage check:**

| Spec requirement | Task |
|---|---|
| Client-credentials flow (no browser token) | Task 1 |
| `Sites.Selected` permission documented | IT Prerequisites |
| SharePoint → docs/ one-directional sync | Task 1 (policy comment + logic) |
| Exponential backoff on 429 | Task 1 (`graph_get`) |
| Idempotent (hash comparison, no spurious commits) | Task 1 (`sha256` check), Task 2 (`git diff --cached --quiet`) |
| 15-minute cron | Task 2 |
| Manual trigger (`workflow_dispatch`) | Task 2 |
| Commit message format | Task 2 |
| No credentials in code | Task 1 (`os.environ`) |
| Frontend unchanged | ✓ no frontend files modified |

**No placeholders:** All code is complete. IT prerequisites are listed explicitly as a pre-task, not as vague "TBD" items.
