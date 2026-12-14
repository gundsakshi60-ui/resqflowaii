"""Real-time Telegram & Webhook alert dispatcher for ResQFlow AI (Python 3.14, stdlib only)."""
from __future__ import annotations

import json
import os
import urllib.request
from typing import Dict


def send_telegram_alert(message: str) -> Dict[str, str]:
    """Send an emergency dispatch or road-blockage alert to Telegram if configured."""
    token = os.getenv("RESQFLOW_TELEGRAM_TOKEN", "").strip()
    chat_id = os.getenv("RESQFLOW_TELEGRAM_CHAT_ID", "").strip()
    if not token or not chat_id:
        return {"status": "skipped", "reason": "Set RESQFLOW_TELEGRAM_TOKEN and RESQFLOW_TELEGRAM_CHAT_ID to enable live push"}

    url = f"https://api.telegram.org/bot{token}/sendMessage"
    payload = json.dumps({"chat_id": chat_id, "text": message, "parse_mode": "HTML"}).encode("utf-8")
    req = urllib.request.Request(url, data=payload, headers={"Content-Type": "application/json"}, method="POST")
    try:
        with urllib.request.urlopen(req, timeout=4.0) as resp:
            return {"status": "sent"} if resp.status == 200 else {"status": "error", "reason": f"HTTP {resp.status}"}
    except Exception as exc:
        return {"status": "error", "reason": str(exc)}
