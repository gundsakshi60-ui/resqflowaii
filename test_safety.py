"""Automated safety, fairness, and emergency-routing verification tests for ResQFlow AI."""
from fastapi.testclient import TestClient
from backend.main import app

client = TestClient(app)


def test_health_and_metrics() -> None:
    res = client.get("/api/health")
    assert res.status_code == 200
    assert res.json()["status"] == "ok"

    m = client.get("/metrics")
    assert m.status_code == 200
    assert "resqflow_simulation_steps_total" in m.text


def test_emergency_dispatch_and_blockage_reroute() -> None:
    d = client.post(
        "/api/emergency/dispatch",
        json={"vehicle_id": "AMB-99", "vehicle_type": "ambulance", "severity": 5, "origin": "I11", "destination": "I33"},
    )
    assert d.status_code == 200
    route = d.json()["route"]
    assert route[0] == "I11" and route[-1] == "I33"

    blk = client.post("/api/blockage/toggle", json={"u": "I11", "v": "I12", "blocked": True})
    assert blk.status_code == 200
    rerouted = blk.json()["rerouted_emergencies"]["AMB-99"]
    assert not (rerouted[0] == "I11" and rerouted[1] == "I12")


def test_step_xai_and_acoustic_fusion() -> None:
    client.post("/api/acoustic/siren", json={"detected": True, "confidence": 0.92, "peak_hz": 980})
    step = client.post("/api/step?sensor_reliability=0.40")
    assert step.status_code == 200
    body = step.json()
    assert body["effective_reliability"] >= 0.90
    assert "xai" in body["decisions"][0]
