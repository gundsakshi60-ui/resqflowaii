"""Real PBKDF2-SHA256 authentication & Role-Based Access Control (RBAC) for ResQFlow AI."""
from __future__ import annotations

import hashlib
import hmac
import os
import secrets
import sqlite3
from typing import Any, Dict, List

DB_PATH = "resqflow.db"
SECRET_KEY = os.getenv("RESQFLOW_SECRET", "resqflow-smart-city-hmac-2026").encode("utf-8")

ROLE_PERMISSIONS: Dict[str, List[str]] = {
    "Chief Traffic Controller": ["view", "dispatch", "blockage", "override", "settings"],
    "Emergency Dispatch Officer": ["view", "dispatch", "blockage"],
    "AI & SUMO Researcher": ["view", "sumo", "ablation"],
    "City Mobility Observer": ["view"],
}


def _hash_password(password: str, salt: str) -> str:
    return hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt.encode("utf-8"), 100_000).hex()


def init_auth_db() -> None:
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS operators (
                username TEXT PRIMARY KEY,
                password_hash TEXT NOT NULL,
                salt TEXT NOT NULL,
                role TEXT NOT NULL
            )
            """
        )
        defaults = [
            ("operator@resqflow.ai", "resqflow2026", "Chief Traffic Controller"),
            ("admin@resqflow.ai", "admin2026", "Chief Traffic Controller"),
            ("dispatch@resqflow.ai", "dispatch2026", "Emergency Dispatch Officer"),
            ("researcher@resqflow.ai", "sumo2026", "AI & SUMO Researcher"),
            ("observer@resqflow.ai", "observer2026", "City Mobility Observer"),
        ]
        for user, pwd, role in defaults:
            if not conn.execute("SELECT 1 FROM operators WHERE username = ?", (user,)).fetchone():
                salt = secrets.token_hex(8)
                conn.execute(
                    "INSERT INTO operators (username, password_hash, salt, role) VALUES (?, ?, ?, ?)",
                    (user, _hash_password(pwd, salt), salt, role),
                )


def authenticate_operator(username: str, password: str, otp_code: str = "") -> Dict[str, Any]:
    init_auth_db()
    uid = username.strip().lower()
    with sqlite3.connect(DB_PATH) as conn:
        row = conn.execute("SELECT password_hash, salt, role FROM operators WHERE username = ?", (uid,)).fetchone()
    if not row:
        return {"ok": False, "error": "Unauthorized Access: Unknown Operator ID."}
    stored_hash, salt, role = row
    if not hmac.compare_digest(stored_hash, _hash_password(password, salt)):
        return {"ok": False, "error": "Unauthorized Access: Invalid Passkey."}
    if role == "Chief Traffic Controller" and otp_code and otp_code.strip() != "202600":
        return {"ok": False, "error": "Unauthorized Access: Invalid 2FA Code."}
    token_sig = hmac.new(SECRET_KEY, f"{uid}:{role}".encode("utf-8"), hashlib.sha256).hexdigest()[:24]
    return {"ok": True, "username": uid, "role": role, "permissions": ROLE_PERMISSIONS.get(role, ["view"]), "token": f"rq_{token_sig}"}

def list_operators() -> List[Dict[str, str]]:
    init_auth_db()
    with sqlite3.connect(DB_PATH) as conn:
        rows = conn.execute("SELECT username, role FROM operators ORDER BY username").fetchall()
    return [{"username": r[0], "role": r[1]} for r in rows]


def register_operator(username: str, password: str, role: str, admin_code: str) -> Dict[str, Any]:
    if admin_code.strip() != "202600":
        return {"ok": False, "error": "Invalid Admin Authorization Code (202600)."}
    uid = username.strip().lower()
    if not uid or len(password) < 6:
        return {"ok": False, "error": "Operator ID and a passkey of at least 6 characters are required."}
    if role not in ROLE_PERMISSIONS:
        role = "City Mobility Observer"
    init_auth_db()
    salt = secrets.token_hex(8)
    with sqlite3.connect(DB_PATH) as conn:
        exists = conn.execute("SELECT 1 FROM operators WHERE username = ?", (uid,)).fetchone()
        if exists:
            return {"ok": False, "error": "Operator ID already exists."}
        conn.execute(
            "INSERT INTO operators (username, password_hash, salt, role) VALUES (?, ?, ?, ?)",
            (uid, _hash_password(password, salt), salt, role),
        )
    return {"ok": True, "username": uid, "role": role}


def reset_operator_password(username: str, new_password: str, admin_code: str) -> Dict[str, Any]:
    if admin_code.strip() != "202600":
        return {"ok": False, "error": "Invalid Admin Security Code (202600)."}
    uid = username.strip().lower()
    if not uid or len(new_password) < 6:
        return {"ok": False, "error": "Valid Operator ID and new passkey (6+ chars) required."}
    init_auth_db()
    salt = secrets.token_hex(8)
    with sqlite3.connect(DB_PATH) as conn:
        row = conn.execute("SELECT 1 FROM operators WHERE username = ?", (uid,)).fetchone()
        if not row:
            return {"ok": False, "error": "Operator ID not found."}
        conn.execute(
            "UPDATE operators SET password_hash = ?, salt = ? WHERE username = ?",
            (_hash_password(new_password, salt), salt, uid),
        )
    return {"ok": True, "username": uid}
