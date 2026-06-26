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


_DOCS_ROOT_REAL = DOCS_ROOT.resolve()


def _safe_local_path(remote_path: str) -> Path:
    """Resolve remote_path inside DOCS_ROOT; raise on any traversal attempt."""
    segments = remote_path.replace("\\", "/").split("/")
    for seg in segments:
        if not seg or seg in (".", "..") or "\x00" in seg or seg.startswith("/"):
            raise RuntimeError(f"Refusing unsafe path segment {seg!r} in {remote_path!r}")
    resolved = (_DOCS_ROOT_REAL / remote_path).resolve()
    if not str(resolved).startswith(str(_DOCS_ROOT_REAL) + os.sep):
        raise RuntimeError(f"Refusing to write outside docs/: {remote_path!r}")
    return resolved


def sync_file(token: str, drive_id: str, item: dict) -> bool:
    """Download item and write to docs/ if content differs. Returns True if changed."""
    remote_path = item["remote_path"]   # e.g. stufe-1-fundamentals/clearing-vs-settlement.md
    local_path  = _safe_local_path(remote_path)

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
