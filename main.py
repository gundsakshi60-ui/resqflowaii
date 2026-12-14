"""FastAPI Digital Twin backend with WebSocket, C-V2X Green Wave, XAI, Live Weather, Prometheus, Reports & Telegram Alerts (Python 3.14)."""
from __future__ import annotations

import asyncio
import csv
import html
import io
import json
import sqlite3
import time
import urllib.request
from typing import Any, Dict, List, Optional
from fastapi import FastAPI, HTTPException, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, HTMLResponse, PlainTextResponse, StreamingResponse
from pydantic import BaseModel

from backend.cv_perception import UncertaintyAwareCVDetector
from backend.congestion_predictor import PredictiveCongestionEngine
from backend.emergency_coordinator import EmergencyCoordinator, EmergencyRequest
from backend.drl_controller import SafetyShieldedDRLController
from backend.alerts import send_telegram_alert
from backend.auth import authenticate_operator
from backend.sumo_bridge import SumoTraCIBridge
sumo_bridge = SumoTraCIBridge()

DB_PATH = "resqflow.db"

app = FastAPI(title="ResQFlow AI Digital Twin API (Python 3.14)", version="2.4.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

cv_detector = UncertaintyAwareCVDetector()
predictor = PredictiveCongestionEngine()
coordinator = EmergencyCoordinator()
drl_controller = SafetyShieldedDRLController()

SIM_STATE: Dict[str, Any] = {
    "mode": "RESQFLOW",
    "step": 0,
    "co2_saved_kg": 0.0,
    "fuel_saved_l": 0.0,
    "siren_confidence": 0.0,
    "green_wave_nodes": [],
    "weather": {"condition": "Clear", "rain_mm": 0.0, "temp_c": 29.0, "reliability_factor": 1.0, "updated_at": 0.0},
    "safety_fallbacks_total": 0,
    "fairness_overrides_total": 0,
    "intersections": {
        f"I{r}{c}": {"phase": "NS_GREEN", "elapsed": 0.0, "queues": {"N": 2, "S": 1, "E": 3, "W": 2}}
        for r in range(1, 4)
        for c in range(1, 4)
    },
}


def init_db() -> None:
    with sqlite3.connect(DB_PATH) as conn:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS emergency_logs (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                vehicle_id TEXT NOT NULL,
                vehicle_type TEXT NOT NULL,
                severity INTEGER,
                priority_score REAL,
                route TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
            CREATE TABLE IF NOT EXISTS ai_decisions (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                step INTEGER,
                intersection_id TEXT,
                target_phase TEXT,
                bottleneck_risk REAL,
                fairness_override INTEGER DEFAULT 0,
                safety_fallback INTEGER DEFAULT 0,
                reason TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
            """
        )


init_db()


class DispatchPayload(BaseModel):
    vehicle_id: str
    vehicle_type: str = "ambulance"
    severity: int = 4
    origin: str = "I11"
    destination: str = "I33"
    eta_seconds: float = 45.0


class BlockagePayload(BaseModel):
    u: str
    v: str
    blocked: bool


class SirenPayload(BaseModel):
    detected: bool
    confidence: float
    peak_hz: float = 0.0


def fetch_live_weather(lat: float = 19.0771, lon: float = 72.9986) -> Dict[str, Any]:
    """Fetch live weather from Open-Meteo (free, no key) and compute sensor reliability factor."""
    now = time.time()
    cached = SIM_STATE["weather"]
    if now - float(cached.get("updated_at", 0.0)) < 300.0:
        return cached
    try:
        url = (
            f"https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}"
            "&current=temperature_2m,rain,weather_code"
        )
        with urllib.request.urlopen(url, timeout=3.0) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        cur = data.get("current", {})
        rain_mm = float(cur.get("rain", 0.0))
        temp_c = float(cur.get("temperature_2m", 29.0))
        wcode = int(cur.get("weather_code", 0))
        factor = 0.72 if rain_mm > 1.0 or wcode >= 61 else (0.85 if wcode >= 45 else 1.0)
        cond = "Heavy Rain" if rain_mm > 1.0 else ("Fog/Mist" if wcode >= 45 else "Clear")
        SIM_STATE["weather"] = {
            "condition": cond,
            "rain_mm": rain_mm,
            "temp_c": temp_c,
            "reliability_factor": factor,
            "updated_at": now,
        }
    except Exception:
        SIM_STATE["weather"]["updated_at"] = now
    return SIM_STATE["weather"]


def compute_xai_factors(
    ev_axis: Optional[str],
    queues: Dict[str, int],
    bottleneck_risk: float,
    fairness_override: bool,
    sensor_reliability: float,
) -> Dict[str, float]:
    """Compute normalized XAI feature attributions (%) for the current signal decision."""
    ns_q = queues.get("N", 0) + queues.get("S", 0)
    ew_q = queues.get("E", 0) + queues.get("W", 0)
    ev_weight = 42.0 if ev_axis else 5.0
    queue_weight = min(38.0, abs(ns_q - ew_q) * 6.5 + bottleneck_risk * 18.0)
    fairness_weight = -18.0 if fairness_override else 8.0
    trust_weight = round(sensor_reliability * 15.0, 1)
    return {
        "ev_tta_urgency": round(ev_weight, 1),
        "queue_spillover_risk": round(queue_weight, 1),
        "fairness_guardrail": round(fairness_weight, 1),
        "sensor_fusion_trust": trust_weight,
    }


@app.get("/")
def home() -> FileResponse:
    return FileResponse("frontend/resqflow_dashboard.html")


@app.get("/advanced_tech.js")
def advanced_tech_js() -> FileResponse:
    return FileResponse("frontend/resqflow_advanced_tech.js", media_type="application/javascript")


@app.get("/api/health")
def health() -> Dict[str, Any]:
    return {
        "status": "ok",
        "system": "ResQFlow AI v2.4",
        "weather": fetch_live_weather(),
        "features": ["websocket", "xai", "cv2x_green_wave", "acoustic_fusion", "open_meteo_weather", "prometheus_metrics", "report_export", "telegram_alerts"],
    }


@app.get("/api/weather")
def get_weather(lat: float = 19.0771, lon: float = 72.9986) -> Dict[str, Any]:
    return fetch_live_weather(lat, lon)


@app.get("/metrics", response_class=PlainTextResponse)
def prometheus_metrics() -> str:
    """Prometheus text exposition endpoint for Grafana Smart-City NOC dashboards."""
    lines = [
        "# HELP resqflow_simulation_steps_total Total AI simulation steps executed",
        "# TYPE resqflow_simulation_steps_total counter",
        f"resqflow_simulation_steps_total {SIM_STATE['step']}",
        "# HELP resqflow_co2_saved_kg_total Cumulative CO2 emissions saved in kg",
        "# TYPE resqflow_co2_saved_kg_total counter",
        f"resqflow_co2_saved_kg_total {SIM_STATE['co2_saved_kg']}",
        "# HELP resqflow_safety_fallbacks_total Total safety fallback overrides",
        "# TYPE resqflow_safety_fallbacks_total counter",
        f"resqflow_safety_fallbacks_total {SIM_STATE['safety_fallbacks_total']}",
        "# HELP resqflow_fairness_overrides_total Total cross-street fairness overrides",
        "# TYPE resqflow_fairness_overrides_total counter",
        f"resqflow_fairness_overrides_total {SIM_STATE['fairness_overrides_total']}",
        "# HELP resqflow_active_emergencies Current active emergency vehicles",
        "# TYPE resqflow_active_emergencies gauge",
        f"resqflow_active_emergencies {len(coordinator.active_requests)}",
    ]
    return "\n".join(lines) + "\n"


@app.get("/api/logs")
def get_audit_logs(limit: int = 20) -> Dict[str, Any]:
    with sqlite3.connect(DB_PATH) as conn:
        conn.row_factory = sqlite3.Row
        emergencies = [
            dict(r)
            for r in conn.execute(
                "SELECT vehicle_id, vehicle_type, severity, priority_score, route, created_at FROM emergency_logs ORDER BY id DESC LIMIT ?",
                (limit,),
            ).fetchall()
        ]
        decisions = [
            dict(r)
            for r in conn.execute(
                "SELECT step, intersection_id, target_phase, bottleneck_risk, fairness_override, safety_fallback, reason, created_at FROM ai_decisions ORDER BY id DESC LIMIT ?",
                (limit,),
            ).fetchall()
        ]
    return {"emergencies": emergencies, "decisions": decisions}


@app.get("/api/report/csv")
def export_csv_report() -> StreamingResponse:
    """Download SQLite emergency & AI decision audit trail as CSV."""
    logs = get_audit_logs(limit=200)
    buf = io.StringIO()
    writer = csv.writer(buf)
    writer.writerow(["RecordType", "Step/VehicleID", "Intersection/Type", "Phase/Severity", "Risk/Score", "Reason/Route", "Timestamp"])
    for e in logs["emergencies"]:
        writer.writerow(["EMERGENCY", e["vehicle_id"], e["vehicle_type"], e["severity"], e["priority_score"], e["route"], e["created_at"]])
    for d in logs["decisions"]:
        writer.writerow(["AI_DECISION", d["step"], d["intersection_id"], d["target_phase"], d["bottleneck_risk"], d["reason"], d["created_at"]])
    buf.seek(0)
    return StreamingResponse(
        iter([buf.getvalue()]),
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=resqflow_incident_report.csv"},
    )


@app.get("/api/report/html", response_class=HTMLResponse)
def export_printable_report() -> str:
    """Render a clean printable Smart-City Shift & Audit Report (Save as PDF via browser print)."""
    logs = get_audit_logs(limit=30)
    weather = fetch_live_weather()
    em_rows = "".join(
        f"<tr><td>{html.escape(str(e['vehicle_id']))}</td><td>{html.escape(str(e['vehicle_type']))}</td>"
        f"<td>{e['severity']}</td><td>{e['priority_score']}</td><td>{html.escape(str(e['route']))}</td>"
        f"<td>{html.escape(str(e['created_at']))}</td></tr>"
        for e in logs["emergencies"]
    ) or "<tr><td colspan='6'>No emergencies logged yet.</td></tr>"
    dec_rows = "".join(
        f"<tr><td>{d['step']}</td><td>{html.escape(str(d['intersection_id']))}</td>"
        f"<td>{html.escape(str(d['target_phase']))}</td><td>{d['bottleneck_risk']}</td>"
        f"<td>{html.escape(str(d['reason']))}</td></tr>"
        for d in logs["decisions"][:15]
    ) or "<tr><td colspan='5'>No AI decisions logged yet.</td></tr>"

    return f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><title>ResQFlow AI Shift Report</title>
<style>
  body {{ font-family: Arial, sans-serif; color: #0f172a; margin: 32px; }}
  h1 {{ margin: 0 0 4px; color: #0f172a; }}
  .meta {{ color: #475569; font-size: 13px; margin-bottom: 18px; }}
  .kpis {{ display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 20px; }}
  .kpi {{ border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px; background: #f8fafc; }}
  .kpi b {{ display: block; font-size: 20px; margin-top: 4px; }}
  table {{ width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 12px; }}
  th, td {{ border: 1px solid #cbd5e1; padding: 6px 8px; text-align: left; }}
  th {{ background: #e2e8f0; }}
  @media print {{ .no-print {{ display: none; }} }}
</style></head><body>
  <button class="no-print" onclick="window.print()" style="padding:8px 14px;background:#2563eb;color:#fff;border:none;border-radius:6px;cursor:pointer;float:right;">Print / Save PDF</button>
  <h1>ResQFlow AI — Smart-City Shift &amp; Audit Report</h1>
  <div class="meta">Weather: {html.escape(str(weather['condition']))} ({weather['temp_c']}°C) | Sensor Factor: {weather['reliability_factor']}</div>
  <div class="kpis">
    <div class="kpi">Simulation Steps<b>{SIM_STATE['step']}</b></div>
    <div class="kpi">CO₂ Saved<b>{SIM_STATE['co2_saved_kg']:.3f} kg</b></div>
    <div class="kpi">Idle Fuel Saved<b>{SIM_STATE['fuel_saved_l']:.3f} L</b></div>
    <div class="kpi">Safety / Fairness Overrides<b>{SIM_STATE['safety_fallbacks_total']} / {SIM_STATE['fairness_overrides_total']}</b></div>
  </div>
  <h3>Emergency Dispatch Log</h3>
  <table><thead><tr><th>Vehicle</th><th>Type</th><th>Severity</th><th>Priority</th><th>Route</th><th>Time</th></tr></thead><tbody>{em_rows}</tbody></table>
  <h3>Recent AI Signal Decisions</h3>
  <table><thead><tr><th>Step</th><th>Node</th><th>Phase</th><th>Risk</th><th>Reason</th></tr></thead><tbody>{dec_rows}</tbody></table>
</body></html>"""


@app.post("/api/acoustic/siren")
def report_siren(payload: SirenPayload) -> Dict[str, Any]:
    """Fuse browser Web Audio FFT siren confidence into SIM_STATE."""
    SIM_STATE["siren_confidence"] = round(payload.confidence if payload.detected else 0.0, 3)
    return {
        "siren_active": payload.detected,
        "fused_confidence": SIM_STATE["siren_confidence"],
        "peak_hz": payload.peak_hz,
    }


@app.post("/api/emergency/dispatch")
def dispatch_emergency(payload: DispatchPayload) -> Dict[str, Any]:
    req = EmergencyRequest(
        vehicle_id=payload.vehicle_id,
        vehicle_type=payload.vehicle_type,
        severity=payload.severity,
        origin=payload.origin,
        destination=payload.destination,
        current_node=payload.origin,
        eta_seconds=payload.eta_seconds,
    )
    registered = coordinator.register_emergency(req)
    SIM_STATE["green_wave_nodes"] = registered.route[:3]
    route_str = " -> ".join(registered.route)
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute(
            "INSERT INTO emergency_logs (vehicle_id, vehicle_type, severity, priority_score, route) VALUES (?, ?, ?, ?, ?)",
            (registered.vehicle_id, registered.vehicle_type, registered.severity, registered.priority_score, "->".join(registered.route)),
        )
    alert_res = send_telegram_alert(f"<b>{registered.vehicle_id}</b> ({registered.vehicle_type}) | Route: {route_str}")
    return {
        "vehicle_id": registered.vehicle_id,
        "route": registered.route,
        "priority_score": registered.priority_score,
        "green_wave_nodes": SIM_STATE["green_wave_nodes"],
        "alert": alert_res,
    }


@app.post("/api/blockage/toggle")
def toggle_blockage(payload: BlockagePayload) -> Dict[str, Any]:
    coordinator.toggle_blockage(payload.u, payload.v, payload.blocked)
    return {
        "blocked_edges": [list(edge) for edge in coordinator.blocked_edges],
        "rerouted_emergencies": {vid: r.route for vid, r in coordinator.active_requests.items()},
    }


@app.post("/api/step")
def step_simulation(sensor_reliability: float = 0.94) -> Dict[str, Any]:
    step_num = int(SIM_STATE["step"]) + 1
    SIM_STATE["step"] = step_num
    decisions: List[Dict[str, Any]] = []
    intersections: Dict[str, Dict[str, Any]] = SIM_STATE["intersections"]

    weather = fetch_live_weather()
    weather_adjusted = sensor_reliability * float(weather.get("reliability_factor", 1.0))
    effective_reliability = min(1.0, max(weather_adjusted, float(SIM_STATE["siren_confidence"])))

    total_queues = 0
    green_wave = set(SIM_STATE.get("green_wave_nodes", []))

    with sqlite3.connect(DB_PATH) as conn:
        for iid, data in intersections.items():
            pred = predictor.update_and_predict(iid, data["queues"])
            winner = coordinator.get_winning_corridor_for_node(iid)
            ev_axis: Optional[str] = "NS" if (winner and len(winner.route) > 1) or iid in green_wave else None

            decision = drl_controller.decide_phase(
                intersection_id=iid,
                current_phase=str(data["phase"]),
                phase_elapsed=float(data["elapsed"]),
                queues=data["queues"],
                cross_wait_max=18.0,
                predicted_bottleneck=pred["bottleneck_risk"],
                ev_axis=ev_axis,
                sensor_reliability=effective_reliability,
            )
            if decision.safety_fallback:
                SIM_STATE["safety_fallbacks_total"] += 1
            if decision.fairness_override:
                SIM_STATE["fairness_overrides_total"] += 1

            changed = decision.target_phase != data["phase"]
            data["phase"] = decision.target_phase
            data["elapsed"] = 0.0 if changed else float(data["elapsed"]) + 1.0
            total_queues += sum(data["queues"].values())

            xai = compute_xai_factors(
                ev_axis=ev_axis,
                queues=data["queues"],
                bottleneck_risk=pred["bottleneck_risk"],
                fairness_override=decision.fairness_override,
                sensor_reliability=effective_reliability,
            )

            conn.execute(
                "INSERT INTO ai_decisions (step, intersection_id, target_phase, bottleneck_risk, fairness_override, safety_fallback, reason) VALUES (?, ?, ?, ?, ?, ?, ?)",
                (step_num, iid, decision.target_phase, pred["bottleneck_risk"], int(decision.fairness_override), int(decision.safety_fallback), decision.reason),
            )
            decisions.append({
                "intersection": iid,
                "phase": decision.target_phase,
                "reason": decision.reason,
                "bottleneck_risk": pred["bottleneck_risk"],
                "green_wave": iid in green_wave,
                "xai": xai,
            })

    SIM_STATE["co2_saved_kg"] = round(float(SIM_STATE["co2_saved_kg"]) + total_queues * 0.00065, 3)
    SIM_STATE["fuel_saved_l"] = round(float(SIM_STATE["fuel_saved_l"]) + total_queues * 0.00028, 3)

    return {
        "step": step_num,
        "weather": weather,
        "effective_reliability": round(effective_reliability, 3),
        "siren_confidence": SIM_STATE["siren_confidence"],
        "co2_saved_kg": SIM_STATE["co2_saved_kg"],
        "fuel_saved_l": SIM_STATE["fuel_saved_l"],
        "green_wave_nodes": list(green_wave),
        "decisions": decisions,
    }


@app.websocket("/ws/twin")
async def websocket_twin(websocket: WebSocket) -> None:
    """Real-time bi-directional Digital Twin telemetry stream."""
    await websocket.accept()
    try:
        while True:
            payload = step_simulation()
            await websocket.send_text(json.dumps(payload))
            await asyncio.sleep(1.5)
    except WebSocketDisconnect:
        return

@app.post("/api/sumo/start")
def sumo_start() -> Dict[str, Any]:
    return sumo_bridge.start()


@app.get("/api/sumo/step")
def sumo_step() -> Dict[str, Any]:
    return sumo_bridge.step_and_read()


class LoginPayload(BaseModel):
    username: str
    password: str
    otp_code: str = ""


@app.post("/api/auth/login")
def api_login(payload: LoginPayload) -> Dict[str, Any]:
    res = authenticate_operator(payload.username, payload.password, payload.otp_code)
    if not res.get("ok"):
        raise HTTPException(status_code=401, detail=res.get("error", "Unauthorized"))
    return res

from fastapi import Request as _RqReq
from fastapi.responses import JSONResponse as _RqJson
from backend.auth import list_operators as _rq_list_ops, register_operator as _rq_reg_op, reset_operator_password as _rq_reset_pw

@app.get("/api/auth/operators")
def api_list_operators():
    return {"operators": _rq_list_ops()}

@app.post("/api/auth/register")
async def api_register_operator(req: _RqReq):
    b = await req.json()
    res = _rq_reg_op(b.get("username", ""), b.get("password", ""), b.get("role", ""), b.get("admin_code", ""))
    return _RqJson(res, status_code=200 if res.get("ok") else 400)

@app.post("/api/auth/reset-password")
async def api_reset_password(req: _RqReq):
    b = await req.json()
    res = _rq_reset_pw(b.get("username", ""), b.get("new_password", ""), b.get("admin_code", ""))
    return _RqJson(res, status_code=200 if res.get("ok") else 400)
